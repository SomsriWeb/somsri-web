<script setup lang="ts">
import type galleries from './galleries.json';
defineProps<{ gallery: (typeof galleries)[number] }>();
const photo = defineModel<number>({ required: true });
</script>

<template>
    <div class="gal" role="group" :aria-label="gallery.label"
        ><button
            v-for="(image, index) in gallery.images"
            :key="image.src"
            type="button"
            class="gp"
            :data-photo="index"
            :aria-pressed="photo === index"
            @click="photo = index"
            ><img :src="image.src" :alt="image.alt" loading="lazy" :style="image.style" ><span class="gx" aria-hidden="true"
                ><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#A52241" stroke-width="2.4" stroke-linecap="round">
                    <path d="M8 2v12M2 8h12"/></svg></span></button
    ></div>
</template>
