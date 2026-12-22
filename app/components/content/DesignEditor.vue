<script setup lang="ts">
import type { Component } from 'vue';

// Fabric uses the DOM at import time, so the editor loads in the browser only.
// The placeholder stays until the editor is ready, otherwise the page below jumps up and down.
const editor = shallowRef<Component>();

onMounted(async () => {
    editor.value = (await import('./Design.vue')).default;
});
</script>

<template>
    <component :is="editor" v-if="editor" />
    <!-- ภาพเสื้อเริ่มต้นของ DesignWorkspace แสดงรอระหว่างโหลดเครื่องมือ -->
    <div v-else class="flex h-[90vh] items-center justify-center" aria-hidden="true">
        <img src="/image/mockup/tshirt/tshirt/cottoncomb/front/ffffff.png" alt="" class="max-h-[15rem] max-w-[15rem]" >
    </div>
</template>
