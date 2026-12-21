<script setup lang="ts">
const { t, locale } = useI18n({ useScope: 'local' });
const localizePath = await useLocalizedPath();
const { data: polo } = useAsyncData('poloProduct', () => queryCollection('poloProduct').order('order', 'ASC').all());

/** แบ่งเป็นแถวละ 2 รูป — แถวสุดท้ายที่เหลือ 1 รูปให้อยู่กลาง */
const rows = computed(() => {
    const list = polo.value ?? [];
    const chunks: (typeof list)[] = [];
    for (let i = 0; i < list.length; i += 2) {
        chunks.push(list.slice(i, i + 2));
    }
    return chunks;
});
</script>

<i18n lang="json">
{
    "th": {
        "details": "ดูเพิ่มเติม",
        "design": "ออกแบบเสื้อโปโล"
    },
    "en": {
        "details": "View fabric details",
        "design": "Design a polo shirt",
        "dry-tceh": "DryTech polo fabric specifications",
        "micro-sport": "Micro Sport polo fabric specifications",
        "tc-lacost": "TC Lacoste polo fabric specifications"
    }
}
</i18n>

<template>
    <section class="space-y-5">
        <!-- 1 col: รูปเรียงลงมา -->
        <div class="mx-auto w-full max-w-4xl space-y-5">
            <template v-for="(row, rowIdx) in rows" :key="rowIdx">
                <div class="flex flex-col items-center justify-center gap-5">
                    <div
                        v-for="(item, idx) in row"
                        :key="idx"
                        class="polo-product__cell relative flex w-full max-w-md items-center justify-center overflow-hidden md:max-w-none md:w-[calc((100%-1.25rem)/2)]"
                    >
                        <ProseImg :src="item.image" :alt="locale === 'en' ? t(item.name) : item.alt || item.name" />
                    </div>
                </div>
            </template>
        </div>

        <div class="mt-10 flex flex-row flex-wrap justify-center items-center gap-4 px-5">
            <NuxtLink :to="localizePath('/fabric-specification')">
                <UButton size="xl" color="primary" variant="solid" icon="i-lucide-file-search" class="min-w-[9rem] px-4">{{ t('details') }}</UButton>
            </NuxtLink>

            <NuxtLink :to="locale === 'en' ? localizePath('/shop?type=polo') : '/shop'">
                <UButton size="xl" color="primary" variant="solid" icon="i-lucide-shirt" class="min-w-[12rem] px-4">{{ t('design') }}</UButton>
            </NuxtLink>
        </div>
    </section>
</template>

<style scoped>
.polo-product__cell :deep(img) {
    display: block;
    /* ให้ทุกภาพมี “กรอบ” เท่ากันเสมอ (ตามขนาด cell) แล้วค่อย contain ข้างใน */
    width: 100% !important;
    height: 100% !important;
    max-width: 100% !important;
    max-height: 100% !important;
    object-fit: contain;
    object-position: center;
}
</style>
