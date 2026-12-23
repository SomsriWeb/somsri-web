<script setup lang="ts">
import smallImages from '#build/small-images.mjs';

/**
 * <img> สำหรับรูปใน public/ ที่ขนาดบนจอกำหนดด้วย CSS (w-full, h-full ฯลฯ)
 * รูปใหญ่มีหลายขนาดให้ browser เลือก รูปเล็ก (< 828px) แปลงเป็น webp อย่างเดียว
 * รูปจากเว็บอื่น, svg และ gif แสดงตามเดิม
 */
interface Props {
    src?: string | null;
    alt?: string;
    loading?: 'lazy' | 'eager';
    /** ขนาดที่ใช้แทน WIDTHS สำหรับรูปที่แสดงเล็ก (เช่น thumbnail ในกริด) ใช้คู่กับ sizes */
    widths?: number[];
    /** ความกว้างบนจอจริง (ค่าเดียวกับ attribute sizes) ไม่ระบุ = เต็มจอ */
    sizes?: string;
}
const props = withDefaults(defineProps<Props>(), { src: '', alt: '', loading: 'lazy', widths: undefined, sizes: '100vw' });

// ไม่เพิ่มขนาดมากกว่านี้ เพราะแต่ละขนาดนับเป็นโควตา Cloudflare transformation ต่างหาก
const WIDTHS = [828, 1280, 1920];
const img = useImage();

function isSmall(path: string) {
    try {
        path = decodeURI(path);
    } catch {
        // มี % ในชื่อไฟล์จริง
    }
    return smallImages.has(path.normalize('NFC'));
}

const sources = computed(() => {
    // เนื้อหาบางหน้าเขียน path โดยไม่มี / นำหน้า
    const path = props.src ?? ''; // บทความที่ไม่มีรูปส่ง null มา
    const src = /^(\/|[a-z][a-z\d+.-]*:|$)/i.test(path) ? path : `/${path}`;
    if (!src.startsWith('/') || src.startsWith('//') || /\.(svg|gif)$/i.test(src)) return { src: src || undefined };
    if (!props.widths && isSmall(src)) {
        const url = img(src, { format: 'webp' });
        // 2x ทำให้จอ retina แสดงรูปเล็กครึ่งขนาดในกล่องที่กว้างตามรูป (พฤติกรรมเดียวกับ NuxtImg)
        return { srcset: `${url} 1x, ${url} 2x`, src: url };
    }
    const widths = props.widths ?? WIDTHS;
    const urls = widths.map((width) => img(src, { format: 'webp', width }));
    return {
        sizes: props.sizes,
        srcset: urls.map((url, i) => `${url} ${widths[i]}w`).join(', '),
        src: urls.at(-1),
    };
});
</script>

<template>
    <!-- loading ต้องมาก่อน src ไม่งั้น browser เริ่มโหลดก่อนรู้ว่าเป็น lazy -->
    <img :loading="loading" decoding="async" :alt="alt" v-bind="sources" >
</template>
