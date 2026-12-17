<script setup lang="ts">
	import type { ContentCollectionItem } from "@nuxt/content"

	// PROPS
	interface Props {
		page: ContentCollectionItem
	}
	const { page } = defineProps<Props>()
	const { t } = useI18n()

	// COMPUTED
	const pageSEO = computed(() => {
		return {
			title: page.title,
			description: page.description,
		}
	})

	// COMPOSABLES
	useSeoMeta({
		// ogSiteName: seo.title,
		ogTitle: typeof page.seo?.ogTitle === "string" ? page.seo.ogTitle : pageSEO.value.title,
		ogDescription: pageSEO.value.description,
		// ogType: isWriting ? "article" : "website",
		// ogUrl: seo.url,
		author: t("brand"),
		title: pageSEO.value.title,
		description: pageSEO.value.description,
		twitterTitle: pageSEO.value.title,
		twitterDescription: pageSEO.value.description,
		twitterCard: "summary_large_image",
		robots: page.noindex ? "noindex" : undefined,
	})

	useHead({
		titleTemplate: "%s",
		title: pageSEO.value.title,
		script:
			page["เพิ่ม script ใน head"]?.map((script) => {
				const { content, ...rest } = script
				return {
					...rest,
					textContent: content,
				}
			}) || [],
	})

	const shareImage = typeof page.seo?.ogImage === "string" ? page.seo.ogImage : "https://somsritshirt.com/og.jpg"
	defineOgImage({
		url: shareImage,
		width: 1200,
		height: 630,
		alt: t("brand"),
	})

	// defineOgImage only renders on the server. Update the image on in-app navigation too.
	if (import.meta.client) {
		useHead({
			meta: [
				{ property: "og:image", content: shareImage },
				{ name: "twitter:image", content: shareImage },
				{ name: "twitter:image:src", content: shareImage },
			],
		})
	}
</script>
<template>
	<div v-if="$slots.default">
		<div class="max-w-[20rem]" />
		<slot />
	</div>
</template>
