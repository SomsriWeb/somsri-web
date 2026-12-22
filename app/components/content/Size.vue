<script setup lang="ts">
const { t, locale } = useI18n({ useScope: 'local' });
</script>

<i18n lang="json">
{
    "th": { "title": "ขนาดเสื้อ" },
    "en": {
        "title": "Shirt Sizes",
        "standard": "Standard T-shirt size chart with chest and length measurements in inches",
        "women": "Women's T-shirt size chart with chest and length measurements in inches"
    }
}
</i18n>

<template>
    <div class="grid grid-rows-1 grid-cols-[minmax(0,var(--container-md))] gap-2 justify-center">
        <ProseH1 class="text-center bg-primary text-white rounded-2xl p-3">{{ t('title') }}</ProseH1>
        <ProseImg src="/size/male.png" :alt="locale === 'en' ? t('standard') : ''" class="max-w-md object-contain rounded-2xl" />
        <ProseImg src="/size/female.png" :alt="locale === 'en' ? t('women') : ''" class="max-w-md object-contain rounded-2xl shadow-md" />
    </div>
</template>
