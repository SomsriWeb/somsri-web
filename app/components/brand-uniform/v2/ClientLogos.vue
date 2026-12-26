<script setup lang="ts">
import logos from './logos.json';
const track = ref<HTMLUListElement>();
let frame = 0;
onMounted(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const items = Array.from(track.value!.children) as HTMLElement[];
    let distance = 0;
    let previous = 0;
    function step(now: number) {
        frame = requestAnimationFrame(step);
        const elapsed = previous ? Math.min(now - previous, 100) : 0;
        previous = now;
        if (motion.matches) {
            if (distance) items.forEach((item) => (item.style.transform = ''));
            distance = 0;
            return;
        }
        const width = items[0]!.offsetWidth;
        const total = width * items.length;
        if (!total) return;
        distance = (distance + elapsed * 0.06) % total;
        items.forEach((item, i) => {
            const offset = (i + 1) * width <= distance ? total : 0;
            item.style.transform = 'translateX(' + (offset - distance) + 'px)';
        });
    }
    frame = requestAnimationFrame(step);
});
onBeforeUnmount(() => cancelAnimationFrame(frame));
</script>

<template>
    <!-- ลูกค้าของเรา -->
    <section id="clients" style="max-width: 1200px; margin: 0 auto; padding: clamp(60px, 7vw, 92px) 24px; box-sizing: border-box">
        <div style="display: flex; flex-direction: column; gap: 36px">
            <h2 style="margin: 0; font-size: clamp(28px, 3.1vw, 38px); line-height: 1.3; font-weight: 700">ลูกค้าของเรา</h2>
            <p style="margin: -26px 0 0; font-size: 20px; color: #5c4f54"
                ><strong style="color: #a52241; font-weight: 700">500+ แบรนด์</strong> ไว้ใจผลิตกับสมศรี</p
            >
            <ul id="logos" ref="track" class="logos" tabindex="0" aria-label="โลโก้ลูกค้า 42 ราย" style="margin: 0; padding: 0; list-style: none">
                <li v-for="logo in logos" :key="logo.src" style="display: flex; align-items: center; justify-content: center"
                    ><img
                        :src="logo.src"
                        :alt="logo.alt"
                        loading="lazy"
                        :style="{ width: logo.width + 'px' }"
                        style="max-width: 100%; height: auto; display: block"
                ></li>
            </ul>
        </div>
    </section>
</template>
