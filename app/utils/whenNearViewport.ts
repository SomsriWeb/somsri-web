/**
 * Resolve เมื่อ element เข้าใกล้ viewport — ใช้เลื่อนการโหลดไลบรารีหนัก (GSAP, Swiper) ของส่วนที่ยังมองไม่เห็น
 * คืนค่า stop() สำหรับยกเลิกตอน unmount
 */
export function whenNearViewport(el: Element, callback: () => void, margin = 400): () => void {
    if (typeof IntersectionObserver === 'undefined') {
        callback();
        return () => {};
    }
    const observer = new IntersectionObserver(
        (entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            observer.disconnect();
            callback();
        },
        { rootMargin: `${margin}px` },
    );
    observer.observe(el);
    return () => observer.disconnect();
}
