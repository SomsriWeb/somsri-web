import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';

export interface GsapModules {
    gsap: typeof Gsap;
    ScrollTrigger: typeof ScrollTriggerType;
}

let modules: Promise<GsapModules> | null = null;

/** โหลด GSAP + ScrollTrigger ครั้งแรกที่มีแอนิเมชันใกล้เข้าจอ (หน้าที่ไม่มีแอนิเมชันจะไม่โหลดเลย) */
export function loadGsap(): Promise<GsapModules> {
    modules ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);

        // เลย์เอาต์สูงขึ้น/ต่ำลง (รูปโหลด, เปลี่ยนหน้า) → คำนวณ start/end ใหม่ครั้งเดียวหลังหยุดเปลี่ยน
        let timer: ReturnType<typeof setTimeout> | undefined;
        let lastHeight = document.body.offsetHeight;
        new ResizeObserver(() => {
            const height = document.body.offsetHeight;
            if (height === lastHeight) return;
            lastHeight = height;
            clearTimeout(timer);
            timer = setTimeout(() => ScrollTrigger.refresh(), 200);
        }).observe(document.body);

        return { gsap, ScrollTrigger };
    });
    return modules;
}
