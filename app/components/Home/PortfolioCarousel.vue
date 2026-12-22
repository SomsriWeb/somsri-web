<script setup lang="ts">
/** สไลด์ผลงานบนหน้าแรก — แยกออกมาเพื่อ hydrate เมื่อเลื่อนถึงเท่านั้น (ข้อมูลส่งผ่าน props ทั้งหมด) */
interface Props {
    items: { index: number; name: string; url: string; image: string; alt: string }[];
    label: string;
}
defineProps<Props>();
const emit = defineEmits<{ select: [index: number] }>();
</script>

<template>
    <UCarousel
        v-slot="{ item }"
        :items="items"
        loop
        :start-index="2"
        align="center"
        :contain-scroll="false"
        arrows
        prev-icon="i-heroicons-chevron-left"
        next-icon="i-heroicons-chevron-right"
        class="w-full"
        :ui="{
            root: 'relative w-full min-w-0 overflow-hidden',
            viewport: 'min-w-0 px-10 sm:px-12',
            container: 'flex gap-5',
            item: 'min-w-0 shrink-0 grow-0 basis-full sm:basis-1/2 md:basis-1/3 xl:basis-1/5',
            controls: 'absolute inset-0 z-10 pointer-events-none',
            arrows: 'absolute inset-0 flex items-center justify-between px-2 sm:px-3',
            prev: '!static !relative !inset-auto !translate-none sm:!start-auto sm:!end-auto pointer-events-auto z-20 rounded-full bg-primary text-white shadow-md',
            next: '!static !relative !inset-auto !translate-none sm:!start-auto sm:!end-auto pointer-events-auto z-20 rounded-full bg-primary text-white shadow-md',
        }"
        :prev="{
            color: 'neutral',
            variant: 'solid',
            disabled: false,
            class: 'min-w-fit! p-2! sm:p-2.5! rounded-full',
        }"
        :next="{
            color: 'neutral',
            variant: 'solid',
            disabled: false,
            class: 'min-w-fit! p-2! sm:p-2.5! rounded-full',
        }"
        :aria-label="label"
    >
        <div
            class="relative min-w-0 w-full cursor-pointer group"
            @click="emit('select', item.index)"
        >
            <HomePortfolioCard
                :name="item.name"
                :url="item.url"
                :image="item.image"
                :alt="item.alt"
           />
        </div>
    </UCarousel>
</template>
