<script setup lang="ts">
import { LINE_LINK } from '~/lib/lineLink';

const lineLink = inject<string>(LINE_LINK, 'https://contact.somsritshirt.com/f8583');
</script>

<template>
    <a :href="lineLink"><slot /></a>
</template>
