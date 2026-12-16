<script setup lang="ts">
	// PROPS
	interface Props {
		href: string
		target?: "_blank" | "_parent" | "_self" | "_top" | (string & object) | null | undefined
	}
	const props = defineProps<Props>()

	// หน้าอังกฤษ: ลิงก์ภายใน เช่น /custom-polo-shirt → /en/custom-polo-shirt (ถ้ามีฉบับอังกฤษ)
	const localizePath = await useLocalizedPath()
</script>
<template>
	<NuxtLink :href="localizePath(props.href)" :target="props.target" class="underline text-primary-500">
		<slot />
	</NuxtLink>
</template>
