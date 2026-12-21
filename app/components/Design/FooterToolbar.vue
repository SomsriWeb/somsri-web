<script lang="ts" setup>
	import ShortcutModal from "./FooterToolbar/ShortcutModal.vue"

	// EMIT
	type Emit = {
		export: []
	}
	defineEmits<Emit>()

	// VARIABLE
	const shortcutModalStatus = ref<boolean>(false)

	const { t, locale } = useI18n({ useScope: "local" })
</script>

<i18n lang="json">
{
    "th": {
        "shortcuts": "คีย์ลัด",
        "download": "ดาวน์โหลด"
    },
    "en": {
        "shortcuts": "Shortcuts",
        "download": "Download"
    }
}
</i18n>

<template>
	<div
		class="flex justify-between items-center gap-3 w-full bg-stone-100 p-2"
		:class="{ 'max-sm:gap-1 max-sm:pr-12': locale === 'en' }"
	>
		<!-- SHORTCUT MODAL -->
		<div>
			<UButton
				icon="i-material-symbols-keyboard-alt-outline-rounded"
				:class="{ 'max-sm:!min-w-0 max-sm:px-2 max-sm:gap-1': locale === 'en' }"
				:label="t('shortcuts')"
				color="neutral"
				variant="outline"
				@click="shortcutModalStatus = true"
			/>
			<ShortcutModal v-model:open="shortcutModalStatus" />
		</div>

		<UButton
			type="button"
			color="primary"
			icon="i-material-symbols-download"
			:class="{ 'max-sm:!min-w-0 max-sm:px-2 max-sm:gap-1': locale === 'en' }"
			@click="$emit('export')"
			>{{ t('download') }}</UButton
		>
	</div>
</template>
