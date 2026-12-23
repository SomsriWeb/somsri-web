<script setup lang="ts">
import type { Component } from 'vue';

// Fabric uses the DOM at import time, so the editor loads in the browser only.
// The placeholder has the same layout as Design.vue: the page looks complete from the first paint
// and nothing moves when the real editor replaces it.
const editor = shallowRef<Component>();
const { locale } = useI18n();

// Same icons as DesignToolbar
const TOOL_ICONS = [
    'i-material-symbols-dry-cleaning-outline-rounded',
    'i-material-symbols-palette-outline',
    'i-material-symbols-insert-text-outline-rounded',
    'i-material-symbols-image-outline-rounded',
    'i-material-symbols-shapes-outline-rounded',
];

onMounted(async () => {
    editor.value = (await import('./Design.vue')).default;
});
</script>

<template>
    <component :is="editor" v-if="editor" />
    <!-- หน้าตาเดียวกับ Design.vue แต่ยังกดไม่ได้ แสดงรอระหว่างโหลดเครื่องมือ -->
    <div v-else class="relative h-[90vh]" aria-hidden="true" inert>
        <div class="absolute top-0 left-0 z-[1] flex h-[90vh] items-center">
            <div class="flex flex-col rounded-r-xl bg-white p-1 drop-shadow-xl">
                <UButton v-for="icon in TOOL_ICONS" :key="icon" size="sm" square color="primary" variant="ghost" :icon="icon" class="!min-w-fit" />
            </div>
        </div>

        <!-- มือถือภาษาอังกฤษวางปุ่มหมุนเสื้อต่างออกไป (.editor-views ใน Workspace.vue) จึงไม่แสดงปุ่ม -->
        <div class="flex h-[90vh] items-center justify-center gap-3" :class="{ 'max-[700px]:[&>button]:invisible': locale === 'en' }">
            <UButton class="!min-w-fit" icon="i-material-symbols-arrow-circle-left-outline-rounded" />
            <div class="relative">
                <img src="/image/mockup/tshirt/tshirt/cottoncomb/front/ffffff.png" alt="" class="max-h-[15rem] max-w-[15rem]" >
                <div class="absolute inset-0 rounded-sm border-[1px] border-dashed border-neutral-700" />
            </div>
            <UButton class="!min-w-fit" icon="i-material-symbols-arrow-circle-right-outline-rounded" />
        </div>

        <DesignFooterToolbar class="absolute bottom-0" />
    </div>
</template>
