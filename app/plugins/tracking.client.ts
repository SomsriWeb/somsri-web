/** โหลด GTM, gtag, Meta Pixel และ Clarity เมื่อผู้ใช้เริ่มใช้งานหน้าเว็บ (trigger: 'manual' ใน nuxt.config.ts) */
export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.hook('app:mounted', () => {
        const load = () => {
            const scripts = (nuxtApp.$scripts ?? {}) as Record<string, { load: () => Promise<unknown> } | undefined>;
            // ผู้ใช้ที่บล็อกโฆษณาจะโหลดไม่สำเร็จ ไม่ใช่ error ของเว็บ
            Object.values(scripts).forEach((script) => script?.load().catch(() => {}));
        };
        if (window.__onFirstInteraction) window.__onFirstInteraction(load);
        else load();
    });
});
