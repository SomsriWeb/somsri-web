import type { Swiper } from 'swiper/types';
import type { Ref } from 'vue';
import { loadSwiper } from '~/lib/loadSwiper';

type SwiperContainerEl = HTMLElement & { initialize?: () => void; swiper?: Swiper };

/**
 * แทน useSwiper ของ nuxt-swiper — ต่างกันที่รอให้แคโรเซลใกล้เข้าจอก่อนค่อยโหลดและ initialize Swiper
 * รองรับ ref ที่อยู่ใน <ClientOnly> ซึ่งยังเป็น null ตอน onMounted
 */
export function useSwiper(containerRef: Ref<unknown>, options?: Record<string, unknown>) {
    const instance = shallowRef<Swiper | null>(null);
    let stopWaiting: (() => void) | null = null;

    onMounted(() => {
        watch(
            containerRef,
            (value) => {
                stopWaiting?.();
                instance.value = null;
                const el = value as SwiperContainerEl | null;
                if (el?.nodeName !== 'SWIPER-CONTAINER') return;

                stopWaiting = whenNearViewport(el, async () => {
                    await loadSwiper();
                    if (containerRef.value !== el || !el.isConnected) return;
                    if (options) Object.assign(el, options);
                    el.initialize?.();
                    instance.value = el.swiper ?? null;
                });
            },
            { immediate: true, flush: 'post' },
        );
    });

    onBeforeUnmount(() => stopWaiting?.());

    return {
        instance,
        next: () => instance.value?.slideNext(),
        prev: () => instance.value?.slidePrev(),
    };
}
