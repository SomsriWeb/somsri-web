<template>
    <!-- Fabric uses the DOM at import time. Keep the rest of the page server-rendered. -->
    <ClientOnly>
        <LazyDesign />
        <template #fallback>
            <div class="h-[90vh]" aria-hidden="true" />
        </template>
    </ClientOnly>
</template>
