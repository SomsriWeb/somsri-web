import type { Ref } from 'vue';
import { loadGsap, type GsapModules } from '~/lib/loadGsap';

type GsapContext = ReturnType<GsapModules['gsap']['context']>;

export interface ScrollTriggerRefContext extends GsapModules {
    el: HTMLElement;
}

/**
 * สร้างแอนิเมชันที่ผูกกับ ScrollTrigger ตาม element จาก ref (client-only)
 * GSAP ถูกโหลดเมื่อ element ใกล้เข้าจอเท่านั้น (ดู `~/lib/loadGsap`)
 */
export function useScrollTriggerRef(
    target: Ref<HTMLElement | null>,
    build: (ctx: ScrollTriggerRefContext) => void,
): void {
    if (import.meta.server) return;

    let context: GsapContext | null = null;
    let stopWaiting: (() => void) | null = null;

    const clear = () => {
        stopWaiting?.();
        stopWaiting = null;
        context?.revert();
        context = null;
    };

    const run = () => {
        clear();
        const el = target.value;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        stopWaiting = whenNearViewport(el, async () => {
            const { gsap, ScrollTrigger } = await loadGsap();
            if (target.value !== el || !el.isConnected) return;
            // ผู้ใช้เห็นส่วนนี้ไปแล้วระหว่างโหลด GSAP — ไม่ซ่อนแล้วเล่นใหม่ให้กระพริบ
            const { top, bottom } = el.getBoundingClientRect();
            if (top < window.innerHeight * 0.9 && bottom > 0) return;

            context = gsap.context(() => {
                build({ gsap, ScrollTrigger, el });
            }, el);
        });
    };

    watch(
        () => target.value,
        (el) => {
            if (el) nextTick(run);
            else clear();
        },
        { flush: 'post', immediate: true },
    );

    onBeforeUnmount(clear);
}
