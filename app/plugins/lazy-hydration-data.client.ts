/**
 * component ใน content hydrate ทีหลังตอนเลื่อนใกล้ถึง (app/lib/lazyContentComponents.ts)
 * ตอนนั้น Nuxt hydrate เสร็จแล้ว useAsyncData จะดึงข้อมูลใหม่ใน browser
 * จึงเก็บข้อมูลจาก server ของหน้านี้ไว้ให้ใช้ต่อ แบบเดียวกับที่ Nuxt ทำกับหน้าที่เปิดผ่าน client navigation
 */
export default defineNuxtPlugin({
    name: 'lazy-hydration-data',
    enforce: 'pre',
    setup(nuxtApp) {
        for (const key in nuxtApp.payload.data) {
            if (!(key in nuxtApp.static.data) && nuxtApp.payload.data[key] !== undefined) {
                nuxtApp.static.data[key] = nuxtApp.payload.data[key];
            }
        }
    },
});
