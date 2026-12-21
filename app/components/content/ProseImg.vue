<script setup lang="ts">
import { withTrailingSlash, withLeadingSlash, joinURL } from 'ufo';
import { useRuntimeConfig, computed } from '#imports';
import { isCampaignPath } from '~/lib/campaignPath';
import { BLOG_VIEW } from '~/lib/blogView';
import { NuxtImg } from '#components';

// PROPS
interface Props {
    src?: string;
    alt?: string;
    width?: string | number;
    height?: string | number;
    lazy?: boolean;
    placeholder?: boolean;
    sizes?: string;
    class?: string;
}
const props = withDefaults(defineProps<Props>(), {
    src: '',
    alt: '',
    width: undefined,
    height: undefined,
    lazy: true,
    placeholder: true,
    sizes: undefined,
    class: '',
});

// IPX does not support the blur modifier. Keep the original image on these routes.
const route = useRoute();
const blogView = inject(BLOG_VIEW, false);
const usePlaceholder = computed(() => {
    if (blogView) return false;
    const path = route.path.replace(/\/$/, '');
    if (['/headband', '/en/headband', '/en/boxy-tshirt', '/en/shop'].includes(path)) return false;
    return props.placeholder && !(path.startsWith('/en/') && isCampaignPath(path));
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
</script>

<template>
    <component
        :is="NuxtImg"
        class="w-full"
        :class="props.class"
        :src="refinedSrc"
        :alt="props.alt"
        :width="props.width"
        :height="props.height"
        format="webp"
        :sizes="props.sizes"
        :placeholder="usePlaceholder"
        :loading="props.lazy ? 'lazy' : 'eager'"
    />
</template>
