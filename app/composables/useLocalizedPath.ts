/**
 * แปลง URL ภาษาไทย (เช่น /tshirt) เป็น URL ของภาษาปัจจุบัน
 * โหมดอังกฤษ: เติม /en เฉพาะหน้าหรือบทความที่มีฉบับอังกฤษ ถ้าไม่มีจะคืน URL ภาษาไทยตามเดิม
 * รองรับ /custom-polo-shirt#fabric, /price?type=x และ /custom-polo-shirt/ (ตัด / ท้ายออก)
 */
export async function useLocalizedPath() {
    // global scope: component ที่มีบล็อก <i18n> เรียก useI18n({ useScope: 'local' }) อยู่แล้ว
    // ถ้าเรียก useI18n() เปล่าๆ ซ้ำ vue-i18n จะนับเป็น local scope ครั้งที่สองและเตือน
    const { locale } = useI18n({ useScope: 'global' });
    const { data } = await useAsyncData('content-en-paths', async () => {
        const [pages, posts] = await Promise.all([
            queryCollection('contentEn').select('path').all(),
            queryCollection('blogEn').select('path').all(),
        ]);
        return [...pages.map(({ path }) => path === '/' ? '/en' : `/en${path}`), ...posts.map(({ path }) => path)];
    });
    const enPaths = computed(() => new Set(data.value));

    return <T extends string | undefined | null>(url: T): T | string => {
        if (!url || locale.value !== 'en' || !url.startsWith('/') || url.startsWith('//')) {
            return url;
        }

        const [, rawPath = '', suffix = ''] = url.match(/^([^?#]*)(.*)$/) || [];
        const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;

        const englishPath = path === '/' ? '/en' : `/en${path}`;
        return enPaths.value.has(englishPath) ? englishPath + suffix : url;
    };
}
