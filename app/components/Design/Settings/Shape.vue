<script lang="ts" setup>
	import type { Canvas, FabricObject, Path } from "fabric"
	import cloneDeep from "lodash/cloneDeep"
	import type { DesignData } from "~/types/design"
	import { ColorPicker } from "vue3-colorpicker"
	import "vue3-colorpicker/style.css"

	// PROPS
	interface Props {
		design: DesignData
		activeObject: FabricObject
	}
	const props = defineProps<Props>()
	const { activeObject, design } = toRefs(props)

	// VARIABLE
	const editableTextData = ref<Path>(cloneDeep(activeObject.value) as Path)

	// COMPUTED
	const activeCanvas = computed<Canvas>(() => design.value.activeCanvas)

	// FUNCTION
	function rerender() {
		activeCanvas.value.renderAll()
	}

	function setShapeColor() {
		activeObject.value.set("fill", editableTextData.value.fill)
		rerender()
	}

	function setShapeBgColor() {
		activeObject.value.set("backgroundColor", editableTextData.value.backgroundColor)
		rerender()
	}

	function closeSettings() {
		activeCanvas.value.discardActiveObject()
		rerender()
	}

	const { t, locale } = useI18n({ useScope: "local" })
</script>

<i18n lang="json">
{
    "th": {
        "settings": "ตั้งค่ารูปร่าง",
        "color": "สีรูปร่าง",
        "background": "สีพื้นหลัง"
    },
    "en": {
        "close": "Close",
        "settings": "Shape settings",
        "color": "Shape color",
        "background": "Background"
    }
}
</i18n>

<template>
	<div
		class="h-screen flex items-center max-w-96"
		:class="{ '!max-w-[min(420px,100vw-1.5rem)] !z-30 pointer-events-none': locale === 'en' }"
	>
		<div
			class="w-full h-fit max-h-[30rem] bg-stone-100 rounded-lg p-3 shadow-lg space-y-3"
			:class="{ '!max-h-[72vh] overflow-auto pointer-events-auto': locale === 'en' }"
		>
			<div class="flex justify-between items-center gap-3 mb-3">
				<ProseH2>{{ t('settings') }}</ProseH2>
				<UButton
					v-if="locale === 'en'"
					:aria-label="t('close')"
					size="sm"
					type="button"
					icon="i-material-symbols-close-rounded"
					color="error"
					variant="ghost"
					class="!min-w-fit"
					@click="closeSettings"
				/>
			</div>

			<div class="flex gap-1">
				<div>
					<label class="block">
						<p>{{ t('color') }}</p>
					</label>
					<ColorPicker
						v-model:pure-color="editableTextData.fill"
						format="hex8"
						@update:pure-color="() => setShapeColor()"
					/>
				</div>
				<div>
					<label class="block">
						<p>{{ t('background') }}</p>
					</label>
					<ColorPicker
						v-model:pure-color="editableTextData.backgroundColor"
						format="hex8"
						@update:pure-color="() => setShapeBgColor()"
					/>
				</div>
			</div>
		</div>
	</div>
</template>
