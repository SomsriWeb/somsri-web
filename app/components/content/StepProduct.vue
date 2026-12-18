<script setup lang="ts">
const { t, locale } = useI18n({ useScope: 'local' });
</script>

<i18n lang="json">
{
    "th": { "alt": "ขั้นตอนการผลิต" },
    "en": {
        "title": "Shirt Production Process",
        "alt": "Shirt production from sample approval and fabric cutting through printing or embroidery, sewing, packing and delivery"
    }
}
</i18n>

<template>
    <section class="bg-primary pt-36">
        <h1 v-if="locale === 'en'" class="sr-only">{{ t('title') }}</h1>
        <div class="flex justify-center items-center">
            <ProseImg src="/how-to-order/step_produce.png" :alt="t('alt')" />
        </div>
    </section>
</template>
