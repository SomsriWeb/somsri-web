<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue';

const props = defineProps<{
    heading: string;
    rowId: 'samples' | 'techs';
    items: { image: string; title: string; detail: string; alt: string }[];
}>();

const arrows = [
    { direction: -1, label: 'ก่อนหน้า', path: 'm15 6-6 6 6 6' },
    { direction: 1, label: 'ถัดไป', path: 'm9 6 6 6-6 6' },
] as const;
const dialog = ref<HTMLDialogElement>();
const current = ref(-1);
const selected = computed(() => props.items[current.value]);

const track = ref<HTMLDivElement>();
const playing = ref(true);
const visible = ref(false);
const touching = ref(false);
const keyboardFocus = ref(false);
let motion: MediaQueryList;
let observer: IntersectionObserver;
let resumeAt = 0;
let first = 0;
let stride = 0;

function hold() {
    resumeAt = performance.now() + 2500;
}

function useMotionPreference() {
    playing.value = !motion.matches;
}

// Wrap by moving offscreen cards, preserving one button and one accessible name per photo.
function wrap() {
    const row = track.value;
    if (!row || !stride) return;
    const end = row.scrollWidth - row.clientWidth;
    const left = row.scrollLeft;
    const count = props.items.length;
    const buffer = Math.floor(count / 3);
    if (end < 2 * buffer * stride) return;
    const shift = left < stride ? -buffer : end - left < stride ? buffer : 0;
    if (!shift) return;
    first = (first + shift + count) % count;
    Array.from(row.children).forEach((child, index) => {
        (child as HTMLElement).style.order = index < first ? '1' : '0';
    });
    row.scrollLeft = left - shift * stride;
}

function measure() {
    const row = track.value;
    if (!row?.firstElementChild) return;
    const width = row.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap);
    if (stride && width !== stride) row.scrollLeft = (row.scrollLeft / stride) * width;
    stride = width;
    wrap();
}

function advance(direction: -1 | 1) {
    const row = track.value;
    if (!row || !stride) return;
    hold();
    wrap();
    const position = row.scrollLeft / stride;
    const target = direction > 0 ? Math.floor(position + 0.05) + 1 : Math.ceil(position - 0.05) - 1;
    row.scrollTo({ left: target * stride, behavior: motion.matches ? 'instant' : 'smooth' });
}

let resize: ResizeObserver;
onMounted(() => {
    motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    useMotionPreference();
    motion.addEventListener('change', useMotionPreference);
    observer = new IntersectionObserver(([entry]) => (visible.value = !!entry?.isIntersecting));
    observer.observe(track.value!);
    resize = new ResizeObserver(measure);
    resize.observe(track.value!);
    measure();
});

onBeforeUnmount(() => {
    observer?.disconnect();
    resize?.disconnect();
    motion?.removeEventListener('change', useMotionPreference);
});

watchEffect((cleanup) => {
    const row = track.value;
    if (!row || !visible.value || !playing.value || touching.value || keyboardFocus.value || selected.value) return;
    let last = 0;
    let remainder = 0;
    function tick(now: number) {
        const elapsed = last ? Math.min(80, now - last) : 0;
        last = now;
        if (now >= resumeAt) {
            // Accumulate fractions on displays where scrollLeft rounds to whole pixels.
            remainder += (28 * elapsed) / 1000;
            if (remainder >= 1) {
                const pixels = Math.floor(remainder);
                row!.scrollLeft += pixels;
                remainder -= pixels;
            }
        }
        frame = requestAnimationFrame(tick);
    }
    let frame = requestAnimationFrame(tick);
    cleanup(() => cancelAnimationFrame(frame));
});

function enlarge(index: number) {
    current.value = index;
    dialog.value?.showModal();
}

function changeImage(direction: -1 | 1) {
    current.value = (current.value + direction + props.items.length) % props.items.length;
}
</script>

<template>
    <section class="sample-gallery" :aria-labelledby="rowId + '-heading'">
        <div class="gallery-heading">
            <h2 :id="rowId + '-heading'">{{ heading }}</h2>
            <div class="gallery-controls">
                <button
                    v-for="arrow in arrows"
                    :key="arrow.direction"
                    type="button"
                    class="gallery-arrow"
                    :data-slide="arrow.direction"
                    :aria-controls="rowId"
                    :aria-label="(rowId === 'samples' ? 'ดูผลงาน' : 'ดูเทคนิค') + arrow.label"
                    @click="advance(arrow.direction)"
                >
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                        <path :d="arrow.path" />
                    </svg>
                </button>
            </div>
        </div>

        <div
            :id="rowId"
            ref="track"
            class="gallery-track"
            @scroll.passive="wrap"
            @touchstart.passive="touching = true"
            @touchend.passive="
                touching = false;
                hold();
            "
            @touchcancel.passive="
                touching = false;
                hold();
            "
            @wheel.passive="($event.deltaX || $event.shiftKey) && hold()"
            @focusin="keyboardFocus = ($event.target as HTMLElement).matches(':focus-visible')"
            @focusout="keyboardFocus = false"
        >
            <button v-for="(item, index) in items" :key="item.image" type="button" class="gallery-item" aria-haspopup="dialog" @click="enlarge(index)">
                <img :src="'/brand-uniform-v2/gallery/thumb/' + item.image + '.webp'" :alt="item.alt" width="560" height="560" loading="lazy" decoding="async" >
                <strong>{{ item.title }}</strong>
                <span>{{ item.detail }}</span>
            </button>
        </div>

        <dialog
            ref="dialog"
            class="gallery-dialog"
            :aria-label="heading"
            @click.self="dialog?.close()"
            @close="
                current = -1;
                hold();
            "
            @keydown.left.prevent="changeImage(-1)"
            @keydown.right.prevent="changeImage(1)"
        >
            <div class="gallery-viewer">
                <button type="button" class="gallery-arrow gallery-close" aria-label="ปิดรูปขยาย" @click="dialog?.close()">
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                        <path d="M6 6 18 18M6 18 18 6" />
                    </svg>
                </button>
                <img v-if="selected" :key="selected.image" class="gallery-full" :src="'/brand-uniform-v2/gallery/' + selected.image + '.webp'" :alt="selected.alt" >
                <div class="gallery-controls">
                    <button v-for="arrow in arrows" :key="arrow.direction" type="button" class="gallery-arrow" :aria-label="'รูป' + arrow.label" @click="changeImage(arrow.direction)">
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                            <path :d="arrow.path" />
                        </svg>
                    </button>
                    <div class="gallery-caption" aria-live="polite">
                        <template v-if="selected">
                            <strong>{{ selected.title }} · {{ current + 1 }}/{{ items.length }}</strong>
                            {{ selected.detail }}
                        </template>
                    </div>
                </div>
            </div>
        </dialog>
    </section>
</template>

<style scoped>
.brand-uniform-v2 .sample-gallery {
    box-sizing: border-box;
    max-width: 1200px;
    padding: clamp(36px, 4vw, 48px) 24px;
    margin: 0 auto;
    background: #fff;
}
.brand-uniform-v2 .sample-gallery + .sample-gallery {
    padding-top: 0;
}
.brand-uniform-v2 .gallery-heading,
.brand-uniform-v2 .gallery-controls {
    display: flex;
    align-items: center;
    gap: 10px;
}
.brand-uniform-v2 .gallery-heading {
    justify-content: space-between;
    margin-bottom: 20px;
}
.brand-uniform-v2 .gallery-heading h2 {
    margin: 0;
    font: inherit;
    font-size: clamp(32px, 3.4vw, 46px);
    font-weight: 700;
    line-height: 1.1;
}
.brand-uniform-v2 .gallery-arrow {
    flex: none;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    padding: 0;
    border: 2px solid #a52241;
    background: #fff;
    color: #a52241;
    cursor: pointer;
}
.brand-uniform-v2 .gallery-arrow:hover {
    background: #a52241;
    color: #fff;
}
.brand-uniform-v2 .gallery-track {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    overflow-x: auto;
    overflow-anchor: none;
    overscroll-behavior-inline: contain;
    scrollbar-width: none;
}
.brand-uniform-v2 .gallery-track::-webkit-scrollbar {
    display: none;
}
.brand-uniform-v2 .gallery-item {
    flex: 0 0 calc((100% - 60px) / 4);
    min-width: 0;
    text-align: start;
    font: inherit;
    color: inherit;
    padding: 0;
    background: none;
    border: 0;
    cursor: zoom-in;
}
.brand-uniform-v2 .gallery-item img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 14px;
    margin-bottom: 10px;
    background: #f6f3f2;
}
.brand-uniform-v2 .sample-gallery strong {
    display: block;
    font-size: 26px;
    line-height: 1.15;
    font-weight: 700;
}
.brand-uniform-v2 .gallery-item:hover strong {
    color: #a52241;
}
.brand-uniform-v2 .gallery-item:focus-visible {
    outline: 3px solid #a52241;
    outline-offset: -3px;
    border-radius: 14px;
}
.brand-uniform-v2 .gallery-dialog {
    padding: 0;
    border: none;
    width: min(94vw, 840px);
    max-width: none;
    max-height: 94dvh;
    background: #fff;
    color: inherit;
    border-radius: 16px;
}
.brand-uniform-v2 .gallery-dialog::backdrop {
    background: rgb(30 9 15 / 80%);
}
.brand-uniform-v2 .gallery-viewer {
    position: relative;
}
.brand-uniform-v2 .gallery-close {
    position: absolute;
    top: 12px;
    right: 12px;
}
.brand-uniform-v2 .gallery-full {
    display: block;
    object-fit: contain;
    width: 100%;
    height: min(74vh, 100vw);
    height: min(74dvh, 100vw);
    background: #20191b;
}
.brand-uniform-v2 .gallery-viewer .gallery-controls {
    padding: 14px;
}
.brand-uniform-v2 .gallery-caption {
    flex: 1;
    text-align: center;
}
.brand-uniform-v2 .gallery-viewer .gallery-arrow:last-of-type {
    order: 1;
}
@media (max-width: 920px) {
    .brand-uniform-v2 .gallery-item {
        flex-basis: calc((100% - 40px) / 3);
    }
}
@media (max-width: 640px) {
    .brand-uniform-v2 .sample-gallery {
        padding-inline: 16px;
        font-size: 21px;
    }
    .brand-uniform-v2 .sample-gallery strong {
        font-size: 23px;
    }
    .brand-uniform-v2 .gallery-heading {
        margin-bottom: 16px;
        gap: 6px;
    }
    .brand-uniform-v2 .gallery-heading .gallery-controls {
        gap: 5px;
    }
    .brand-uniform-v2 .gallery-heading h2 {
        font-size: clamp(26px, 7.4vw, 32px);
    }
    .brand-uniform-v2 .gallery-track {
        gap: 12px;
    }
    .brand-uniform-v2 .gallery-item {
        flex-basis: calc((100% - 12px) / 2);
    }
    .brand-uniform-v2 .gallery-arrow {
        width: 40px;
        height: 40px;
    }
}
</style>
