let registered: Promise<void> | null = null;

/** ลงทะเบียน <swiper-container> ครั้งแรกที่มีแคโรเซลใกล้เข้าจอ (หน้าที่ไม่มีแคโรเซลจะไม่โหลด Swiper) */
export function loadSwiper(): Promise<void> {
    registered ??= import('swiper/element/bundle').then(({ register }) => register());
    return registered;
}
