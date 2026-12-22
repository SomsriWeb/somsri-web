<script setup lang="ts">
import { withTrailingSlash, withLeadingSlash, joinURL } from 'ufo';
import { useRuntimeConfig, computed } from '#imports';
import { NuxtImg } from '#components';

// PROPS
interface Props {
    src?: string;
    alt?: string;
    width?: string | number;
    height?: string | number;
    lazy?: boolean;
    sizes?: string;
    class?: string;
}
const props = withDefaults(defineProps<Props>(), {
    src: '',
    alt: '',
    width: undefined,
    height: undefined,
    lazy: true,
    sizes: undefined,
    class: '',
});

const refinedSrc = computed(() => {
    if (props.src?.startsWith('/') && !props.src.startsWith('//')) {
        const _base = withLeadingSlash(withTrailingSlash(useRuntimeConfig().app.baseURL));
        if (_base !== '/' && !props.src.startsWith(_base)) {
            return joinURL(_base, props.src);
        }
    }
    return props.src;
});

// ระบุขนาดมาเอง → ใช้ NuxtImg, ไม่ระบุ → AppImg เลือกขนาดให้
const hasExplicitSize = computed(() => !!(props.sizes || props.width || props.height));
</script>

<template>
    <component
        :is="NuxtImg"
        v-if="hasExplicitSize"
        class="w-full"
        :class="props.class"
        :loading="props.lazy ? 'lazy' : 'eager'"
        :src="refinedSrc"
        :alt="props.alt"
        :width="props.width"
        :height="props.height"
        format="webp"
        :sizes="props.sizes"
    />
    <AppImg v-else class="w-full" :class="props.class" :loading="props.lazy ? 'lazy' : 'eager'" :src="refinedSrc" :alt="props.alt" />
</template>
