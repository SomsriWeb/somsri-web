/**
 * Cloudflare Web Analytics โหลดหลังหน้าเว็บแสดงเสร็จ
 *
 * ถ้าให้ Cloudflare แทรกสคริปต์เอง มันจะโหลดพร้อม HTML และทำให้คะแนน FCP / Speed Index มือถือแย่ลงราว 0.7 วินาที
 * จึงต้องตั้งใน Cloudflare เป็น "JS Snippet installation" (ปิดการแทรกอัตโนมัติ)
 * ถ้ายังเปิดการแทรกอัตโนมัติอยู่ plugin นี้จะไม่โหลดซ้ำ
 */
const HOSTNAME = 'somsritshirt.com';
// ไม่ใช่ความลับ: token นี้อยู่ใน HTML ของทุกหน้าอยู่แล้ว
const TOKEN = 'be590e2c0b934135a0628821f74c991f';

export default defineNuxtPlugin((nuxtApp) => {
    // ไม่นับการเข้าชมจากเครื่อง dev และ UAT
    if (window.location.hostname !== HOSTNAME) return;

    nuxtApp.hook('app:mounted', () => {
        if (document.querySelector('script[data-cf-beacon]')) return;
        const script = document.createElement('script');
        script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
        script.defer = true;
        script.dataset.cfBeacon = JSON.stringify({ token: TOKEN });
        document.head.appendChild(script);
    });
});
