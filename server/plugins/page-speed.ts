import imageSizes from '#image-sizes';
import { LAZY_STYLESHEET } from '../utils/criticalCss';

/**
 * ปรับ HTML ของทุกหน้า (ทั้ง prerender และ SSR) ให้แสดงผลก่อน แล้วค่อยโหลด JavaScript ของ Nuxt
 *
 * 1. JS ของ Nuxt เริ่มโหลดหลัง window load + browser ว่าง หรือทันทีที่ผู้ใช้เริ่มใช้งาน (แล้วแต่อะไรมาก่อน)
 *    HTML ที่ server ส่งมาอ่านและกดลิงก์ได้อยู่แล้ว ส่วนปุ่มที่กดก่อน hydrate เสร็จจะถูกกดซ้ำให้ (ดู app/plugins/hydrated.client.ts)
 *    ไฟล์ CSS เต็มโหลดพร้อมกัน และต้องเสร็จก่อน JS เริ่มทำงาน (หน้าที่แสดงอยู่ใช้ critical CSS จาก critical-css.ts)
 * 2. ใส่ width/height จริงของรูป เพื่อจองพื้นที่ไว้ก่อนรูปโหลดเสร็จ
 * 3. รูปแรกใน <main> โหลดก่อน (มักเป็น LCP) รูปที่เหลือโหลดเมื่อเลื่อนใกล้ถึง
 */
const MODULE_PRELOAD = /<link rel="modulepreload"[^>]*href="([^"]+)"[^>]*>/g;
const PAYLOAD_PRELOAD = /<link rel="preload" as="fetch"[^>]*href="([^"]+)"[^>]*>/g;
const SCRIPT_PREFETCH = /<link rel="prefetch"[^>]*as="script"[^>]*>/g;
const ENTRY_SCRIPT = /<script type="module" src="([^"]+)"[^>]*><\/script>/;

/** เวลา (ms) หลัง window load ที่เผื่อให้รูปบนจอแสดงเสร็จ ก่อนเริ่มโหลด JS */
const PAINT_DELAY = 500;

function bootScript(entry: string, modules: string[], payloads: string[]) {
    const json = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
    return `<script>(function(){var started=false;function add(rel,href,as){var l=document.createElement('link');l.rel=rel;if(as)l.as=as;l.crossOrigin='anonymous';l.href=href;document.head.appendChild(l)}
function start(){if(started)return;started=true;${json(payloads)}.forEach(function(h){add('preload',h,'fetch')});${json(modules)}.forEach(function(h){add('modulepreload',h)});styles().then(function(){import(${json(entry)})})}
function styles(){return Promise.all([].map.call(document.querySelectorAll('link[rel="${LAZY_STYLESHEET}"]'),function(l){return new Promise(function(done){l.onload=l.onerror=done;l.rel='stylesheet'})}))}
function idle(){setTimeout(whenIdle,${PAINT_DELAY})}
function whenIdle(){window.requestIdleCallback?requestIdleCallback(start,{timeout:2000}):setTimeout(start,200)}
window.__onFirstInteraction(start);document.readyState==='complete'?idle():addEventListener('load',idle);
addEventListener('click',function(e){if(window.__hydrated)return;var b=e.target.closest&&e.target.closest('button,[role="button"],[aria-haspopup]');if(b&&!b.closest('a[href]'))window.__pendingClick=b},true)})()</script>`;
}

function deferEntry(head: string) {
    const entry = head.match(ENTRY_SCRIPT)?.[1];
    if (!entry) return head;
    const modules = [...head.matchAll(MODULE_PRELOAD)].map((m) => m[1]!);
    const payloads = [...head.matchAll(PAYLOAD_PRELOAD)].map((m) => m[1]!);
    return head
        .replace(MODULE_PRELOAD, '')
        .replace(PAYLOAD_PRELOAD, '')
        .replace(ENTRY_SCRIPT, () => bootScript(entry, modules, payloads));
}

/** ใส่เฉพาะรูปที่ CSS กำหนดความกว้างอยู่แล้ว attribute จึงมีผลแค่สัดส่วน ไม่เปลี่ยนขนาดที่แสดง */
function addDimensions(tag: string) {
    if (/ (width|height)=/.test(tag) || !/class="[^"]*(?<![\w:-])w-(full|screen|\d)|style="width:100%/.test(tag)) return tag;
    const src = tag.match(/ src="([^"]+)"/)?.[1]?.replace(/^\/cdn-cgi\/image\/[^/]+(?=\/)/, '');
    if (!src) return tag;
    let path = src.replaceAll('&amp;', '&');
    try {
        path = decodeURI(path);
    } catch {
        // มี % ในชื่อไฟล์จริง
    }
    const size = imageSizes[path.normalize('NFC')];
    return size ? tag.replace('<img', `<img width="${size[0]}" height="${size[1]}"`) : tag;
}

const VOID_TAGS = new Set(['area', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const BREAKPOINTS: Record<string, number> = { sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 };
const MAX_TOP_IMAGES = 2;

/** media query ที่ element แสดงผล เช่น `hidden md:block` → min-width: 768px (null = ซ่อนตลอด, '' = แสดงทุกขนาดจอ) */
function visibleMedia(attrs: string): string | null {
    const classes = attrs.match(/ class="([^"]*)"/)?.[1]?.split(/\s+/) ?? [];
    const hideFrom = classes.map((name) => name.match(/^(\w+):hidden$/)?.[1]).find((bp) => bp && bp in BREAKPOINTS);
    if (hideFrom) return `(max-width: ${BREAKPOINTS[hideFrom]! - 0.02}px)`;
    if (!classes.includes('hidden')) return '';
    const showFrom = classes.map((name) => name.match(/^(\w+):(?:block|flex|grid|inline)/)?.[1]).find((bp) => bp && bp in BREAKPOINTS);
    return showFrom ? `(min-width: ${BREAKPOINTS[showFrom]}px)` : null;
}

/**
 * รูปบนสุดของหน้าที่ควรโหลดก่อน: ไล่จากรูปแรกจนถึงรูปแรกที่แสดงทุกขนาดจอ (ไม่เกิน 2 รูป)
 * คืนค่า ลำดับของรูปในหน้า → media query ที่รูปนั้นแสดงผล
 */
function findTopImages(html: string) {
    const top = new Map<number, string>();
    const ancestors: (string | null)[] = [];
    let index = 0;
    for (const [, closing, name, attrs] of html.matchAll(/<(\/?)([a-z][a-z0-9-]*)\b((?:[^>"]|"[^"]*")*)>/g)) {
        if (closing) {
            ancestors.pop();
            continue;
        }
        const parent = ancestors.length ? ancestors.at(-1)! : '';
        const own = visibleMedia(attrs!);
        const media = parent === null || own === null ? null : own || parent;
        if (name === 'img') {
            if (media !== null) top.set(index, media);
            index++;
            if (media === '' || top.size === MAX_TOP_IMAGES) break;
        }
        if (!VOID_TAGS.has(name!) && !attrs!.endsWith('/')) ancestors.push(media);
    }
    return top;
}

/** preload ที่โหลดเฉพาะขนาดจอที่รูปแสดง (ตัว <img> เองคง lazy ไว้ ไม่งั้นจะโหลดทั้งที่ซ่อนอยู่) */
function preloadLink(tag: string, media: string) {
    const attr = (name: string) => tag.match(new RegExp(` ${name}="([^"]*)"`))?.[1];
    const [src, srcset, sizes] = [attr('src'), attr('srcset'), attr('sizes')];
    if (!src) return '';
    return `<link rel="preload" as="image" fetchpriority="high" media="${media}" href="${src}"${srcset ? ` imagesrcset="${srcset}"` : ''}${sizes ? ` imagesizes="${sizes}"` : ''}>`;
}

function prioritizeImages(html: string, preloads: string[]) {
    const main = html.indexOf('<main');
    if (main < 0) return html;

    const content = html.slice(main);
    const top = findTopImages(content);
    let index = 0;
    return (
        html.slice(0, main) +
        content.replace(/<img\b(?:[^>"]|"[^"]*")*>/g, (original) => {
            let tag = addDimensions(original);
            const media = top.get(index++);
            if (media !== undefined && !/ fetchpriority=/.test(tag)) tag = tag.replace('<img', '<img fetchpriority="high"');
            if (media === '') return tag.replace(' loading="lazy"', '');
            if (media) preloads.push(preloadLink(tag, media));
            return / loading=/.test(tag) ? tag : tag.replace('<img', '<img loading="lazy"');
        })
    );
}

export default defineNitroPlugin((nitroApp) => {
    nitroApp.hooks.hook('render:html', (html) => {
        const isServerRendered = html.body.some((chunk) => chunk.includes('<main'));
        html.head = html.head.map((chunk) => chunk.replace(SCRIPT_PREFETCH, ''));
        // หน้าที่ render ฝั่ง client อย่างเดียวไม่มีอะไรให้แสดงก่อน JS จึงต้องโหลดตามปกติ
        if (!isServerRendered) return;

        html.head = html.head.map(deferEntry);
        const preloads: string[] = [];
        html.body = html.body.map((chunk) => prioritizeImages(chunk, preloads));
        html.head.push(...preloads);
    });
});
