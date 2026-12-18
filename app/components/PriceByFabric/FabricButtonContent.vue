<script setup lang="ts">
import type { FabricsCollectionItem } from '@nuxt/content';

// PROPS
interface Props {
    data: FabricsCollectionItem;
}
const props = defineProps<Props>();
const { data } = toRefs(props);
const { locale } = useI18n();
</script>

<template>
    <div class="flex items-center gap-2">
        <ProseImg :src="data.imageUrl" :alt="locale === 'en' ? (data['imageAlt-en'] ?? data.nameEn) : data.imageAlt" class="max-w-[1.5rem] rounded-[5px]" width="50" />
        <p class="font-stretch-condensed font-medium text-sm uppercase leading-none">
            {{ data.nameEn }}
        </p>
    </div>
</template>
