import { LAZY_STYLESHEET, pickCriticalCss } from '../utils/criticalCss';

/**
 * ใส่ CSS เท่าที่หน้านั้นใช้ (critical CSS) ไว้ใน HTML แล้วค่อยโหลดไฟล์ CSS เต็ม (300+ KB) พร้อม JavaScript (page-speed.ts)
 * หน้าเว็บจึงแสดงได้ทันทีที่ HTML มาถึง (First Contentful Paint และ Speed Index)
 *
 * ทำตอน build (prerender) และกับหน้าใน CACHED_PAGES ซึ่ง render ครั้งเดียวแล้วเก็บไว้ใน memory
 */

// หน้าที่ตั้ง prerender: false ไว้ใน nuxt.config.ts
const CACHED_PAGES = ['/custom-polo-shirt', '/en/custom-polo-shirt', '/tshirt'];

const STYLESHEET = /<link rel="stylesheet" href="(\/_nuxt\/([^"]+\.css))"[^>]*>/g;

interface PageResponse {
    body?: unknown;
    statusCode?: number;
    statusMessage?: string;
    headers?: Record<string, string>;
}

const stylesheets = new Map<string, Promise<string>>();

/** ไฟล์ CSS จาก build (serverAssets ใน nuxt.config.ts) */
function readStylesheet(file: string) {
    let css = stylesheets.get(file);
    if (!css) stylesheets.set(file, (css = load(file)));
    return css;
}

async function load(file: string) {
    const css = await useStorage('assets:client-css').getItemRaw(file);
    if (!css) throw new Error(`[critical-css] ${file} not found`);
    const text = typeof css === 'string' ? css : new TextDecoder().decode(css as Uint8Array);
    // path ในไฟล์อ้างอิงจาก /_nuxt/ แต่ใน HTML จะอ้างอิงจาก URL ของหน้า
    return text.replace(/url\((["']?)\.\.\//g, 'url($1/').replace(/url\((["']?)\.\//g, 'url($1/_nuxt/');
}

async function inlineCriticalCss(html: string) {
    const files = [...new Set([...html.matchAll(STYLESHEET)].map((match) => match[2]!))];
    const critical = new Map(await Promise.all(files.map(async (file) => [file, pickCriticalCss(await readStylesheet(file), html)] as const)));
    // อยู่ตำแหน่งเดียวกับไฟล์เดิม เพื่อให้ลำดับของ CSS ไม่เปลี่ยน
    return html.replace(
        STYLESHEET,
        (link, href, file) =>
            `<style>${critical.get(file)}</style><link rel="${LAZY_STYLESHEET}" href="${href}" crossorigin><noscript>${link}</noscript>`,
    );
}

export default defineNitroPlugin((nitroApp) => {
    if (import.meta.dev) return;
    const cache = new Map<string, PageResponse>();

    nitroApp.hooks.hook('render:before', (context) => {
        const cached = cache.get(getRequestURL(context.event).pathname);
        // สำเนา เพราะ hook อื่นแก้ response ได้
        if (cached) context.response = { ...cached, headers: { ...cached.headers } };
    });

    nitroApp.hooks.hook('render:response', async (response: PageResponse, { event }) => {
        const { pathname, search } = getRequestURL(event);
        const isCachedPage = CACHED_PAGES.includes(pathname);
        if (cache.has(pathname) || (!import.meta.prerender && !isCachedPage)) return;
        // เฉพาะหน้าที่มี script ของ page-speed.ts ซึ่งเป็นตัวโหลดไฟล์ CSS เต็ม
        if (typeof response.body !== 'string' || !response.body.includes(LAZY_STYLESHEET)) return;

        try {
            response.body = await inlineCriticalCss(response.body);
        } catch (error) {
            // หน้าเว็บยังใช้ไฟล์ CSS ตามปกติ
            console.error(error);
            return;
        }
        // ไม่เก็บหน้าที่มี query (เช่น ?fbclid=...) เพราะ query อยู่ในข้อมูลของหน้าด้วย
        if (isCachedPage && !search && (response.statusCode ?? 200) === 200) cache.set(pathname, { ...response, headers: { ...response.headers } });
    });

    // เตรียมไว้ตั้งแต่เปิด server ผู้ใช้คนแรกไม่ต้องรอ
    if (!import.meta.prerender) {
        setTimeout(() => CACHED_PAGES.forEach((page) => nitroApp.localFetch(page, {}).catch(() => {})));
    }
});
