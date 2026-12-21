<script setup lang="ts">
	const { locale } = useI18n()
	const { data } = useAsyncData("hat-styles", () =>
		queryCollection("hatStyles").order("order", "ASC").all()
	)
</script>
<template>
	<div>
		<slot name="title">
			<ProseH2>{{ locale === 'en' ? 'Hat Styles and Prices' : 'ชนิดหมวกและราคา' }}</ProseH2>
		</slot>

		<div class="grid grid-cols-2 md:grid-cols-3 gap-5">
			<div v-for="item in data" :key="item.label">
				<ProseImg :src="item.image" :alt="locale === 'en' ? item['label-en'] : ''" class="mb-1" />
				<p class="text-center text-primary text-xl">{{ locale === 'en' ? item['label-en'] : item.label }}</p>
			</div>
		</div>
	</div>
</template>
