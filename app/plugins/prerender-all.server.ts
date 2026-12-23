/**
 * สร้าง HTML ทุกหน้าใน content/ ไว้ตั้งแต่ตอน build
 * ปกติ Nitro สร้างเฉพาะหน้าที่มีลิงก์ชี้ไปหา หน้า landing page และบทความส่วนใหญ่จึงต้อง render ใหม่ทุกครั้งที่เปิด
 */
export default defineNuxtPlugin(async () => {
    if (!import.meta.prerender || useRequestURL().pathname !== '/') return;

    const [pages, englishPages, posts, englishPosts] = await Promise.all([
        queryCollection('content').select('path').all(),
        queryCollection('contentEn').select('path').all(),
        queryCollection('blog').select('path').all(),
        queryCollection('blogEn').select('path').all(),
    ]);
    // path ของ contentEn ไม่มี /en นำหน้า
    const english = englishPages.map(({ path }) => (path === '/' ? '/en' : `/en${path}`));
    prerenderRoutes([...[...pages, ...posts, ...englishPosts].map(({ path }) => path), ...english]);
});
