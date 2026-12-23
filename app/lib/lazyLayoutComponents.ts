import { hydrateOnMediaQuery } from 'vue';
import { hydrateNearScreen, lazyHydrate } from './lazyHydrate';

// Footer อยู่ล่างสุดของหน้า: hydrate เมื่อเลื่อนใกล้ถึง
export const LazyHydratedFooter = lazyHydrate(() => import('~/components/Footer.vue'), hydrateNearScreen);

// เมนูนี้แสดงเฉพาะจอกว้าง (xl) จอเล็กกว่านั้นไม่ต้อง hydrate โลโก้และไอคอนเป็นลิงก์ธรรมดาใช้ได้อยู่แล้ว
export const LazyHydratedNavbarDesktop = lazyHydrate(() => import('~/components/Navbar/Desktop.vue'), hydrateOnMediaQuery('(min-width: 1280px)'));
