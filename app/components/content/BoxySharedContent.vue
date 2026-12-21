<script setup lang="ts">
const { locale } = useI18n();
const collection = locale.value === 'en' ? 'contentEn' : 'content';
const { data: productContent } = await useAsyncData(
    `boxy-shared-product-${collection}`,
    () => queryCollection(collection).path('/boxy-tshirt').first(),
);

if (!productContent.value) {
    throw createError({
        statusCode: 404,
        statusMessage: 'Boxy product content not found',
    });
}
</script>

<template>
    <ContentRenderer
        v-if="productContent"
        :value="productContent"
    />
</template>