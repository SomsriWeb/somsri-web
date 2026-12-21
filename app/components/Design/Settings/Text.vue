<script lang="ts" setup>
	import type { Canvas, FabricObject, FabricText } from "fabric"
	import { ColorPicker } from "vue3-colorpicker"
	import "vue3-colorpicker/style.css"
	import type { DesignData } from "~/types/design"
	import cloneDeep from "lodash/cloneDeep"

	// TYPE
	type TextAlignStyle = "left" | "right" | "center"

	// PROPS
	interface Props {
		design: DesignData
		activeObject: FabricObject
	}
	const props = defineProps<Props>()
	const { activeObject, design } = toRefs(props)

	// VARIABLE
	const editableTextData = ref<FabricText>(cloneDeep(activeObject.value) as FabricText)
	const fonts = ref<string[]>([
		"Arial",
		"Helvetica",
		"Times New Roman",
		"Courier New",
		"Verdana",
		"Georgia",
		"Comic Sans MS",
		"Impact",
		"IBM Plex Sans Thai",
	])

	// COMPUTED
	const activeCanvas = computed<Canvas>(() => design.value.activeCanvas as Canvas)

	// FUNCTION
	function rerender() {
		activeCanvas.value.renderAll()
	}

	function setText() {
		activeObject.value.set("text", editableTextData.value.text)
		rerender()
	}

	function setFontFamily() {
		activeObject.value.set("fontFamily", editableTextData.value.fontFamily)
		rerender()
	}

	function setFontSize() {
		activeObject.value.set("fontSize", editableTextData.value.fontSize)
		rerender()
	}

	function setTextAlign(style: TextAlignStyle) {
		editableTextData.value.textAlign = style
		activeObject.value.set("textAlign", style)
		rerender()
	}

	function setTextColor() {
		activeObject.value.set("fill", editableTextData.value.fill)
		rerender()
	}

	function setTextBgColor() {
		activeObject.value.set("backgroundColor", editableTextData.value.backgroundColor)
		rerender()
	}

	function toggleBold() {
		if (editableTextData.value.fontWeight === 400) {
			editableTextData.value.fontWeight = 700
		} else {
			editableTextData.value.fontWeight = 400
		}

		activeObject.value.set("fontWeight", editableTextData.value.fontWeight)
		rerender()
	}

	function toggleUnderline() {
		editableTextData.value.underline = !editableTextData.value.underline

		activeObject.value.set("underline", editableTextData.value.underline)
		rerender()
	}

	function toggleItalic() {
		if (editableTextData.value.fontStyle === "normal") {
			editableTextData.value.fontStyle = "italic"
		} else {
			editableTextData.value.fontStyle = "normal"
		}

		activeObject.value.set("fontStyle", editableTextData.value.fontStyle)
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
        "settings": "ตั้งค่าตัวอักษร",
        "text": "ข้อความ",
        "font": "ฟอนต์",
        "size": "ขนาดตัวอักษร",
        "color": "สีตัวอักษร",
        "background": "สีพื้นหลัง",
        "format": "รูปแบบตัวอักษร",
        "bold": "ตัวหนา",
        "italic": "ตัวเอียง",
        "underline": "ขีดเส้นใต้",
        "alignment": "การจัดตำแหน่ง",
        "left": "ชิดซ้าย",
        "center": "ตรงกลาง",
        "right": "ชิดขวา"
    },
    "en": {
        "close": "Close",
        "settings": "Text settings",
        "text": "Text",
        "font": "Font",
        "size": "Size",
        "color": "Text color",
        "background": "Background",
        "format": "Formatting",
        "bold": "Bold",
        "italic": "Italic",
        "underline": "Underline",
        "alignment": "Alignment",
        "left": "Align left",
        "center": "Center",
        "right": "Align right"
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

			<div>
				<label for="input-text">
					<p>{{ t('text') }}</p>
				</label>
				<UTextarea
					id="input-text"
					v-model="editableTextData.text"
					class="w-full"
					@input="setText()"
				/>
			</div>

			<div class="grid grid-cols-12 gap-3">
				<div class="col-span-9">
					<label for="select-font">
						<p>{{ t('font') }}</p>
					</label>
					<USelectMenu
						id="select-font"
						v-model="editableTextData.fontFamily"
						class="w-full"
						:items="fonts"
						@change="() => setFontFamily()"
					/>
				</div>
				<div class="col-span-3">
					<label for="font-size">
						<p>{{ t('size') }}</p>
					</label>
					<UInput
						id="font-size"
						v-model="editableTextData.fontSize"
						type="number"
						@change="() => setFontSize()"
					/>
				</div>
			</div>

			<div class="flex gap-1">
				<div>
					<label class="block">
						<p>{{ t('color') }}</p>
					</label>
					<ColorPicker
						v-model:pure-color="editableTextData.fill"
						format="hex8"
						@update:pure-color="() => setTextColor()"
					/>
				</div>

				<div>
					<label class="block">
						<p>{{ t('background') }}</p>
					</label>
					<ColorPicker
						v-model:pure-color="editableTextData.backgroundColor"
						format="hex8"
						@update:pure-color="() => setTextBgColor()"
					/>
				</div>
			</div>

			<div class="grid grid-cols-12 gap-3">
				<div class="col-span-6">
					<label>
						<p>{{ t('format') }}</p>
					</label>
					<div class="flex gap-1">
						<UTooltip :text="t('bold')">
							<UButton
								:aria-label="t('bold')"
								class="!min-w-fit"
								:class="{ 'px-2 max-[375px]:px-1': locale === 'en' }"
								type="button"
								icon="i-material-symbols-format-bold-rounded"
								:color="editableTextData.fontWeight === 700 ? 'primary' : 'neutral'"
								:variant="editableTextData.fontWeight === 700 ? 'soft' : 'solid'"
								@click="toggleBold()"
							/>
						</UTooltip>
						<UTooltip :text="t('italic')">
							<UButton
								:aria-label="t('italic')"
								class="!min-w-fit"
								:class="{ 'px-2 max-[375px]:px-1': locale === 'en' }"
								type="button"
								icon="i-material-symbols-format-italic-rounded"
								:color="
									editableTextData.fontStyle === 'italic' ? 'primary' : 'neutral'
								"
								:variant="
									editableTextData.fontStyle === 'italic' ? 'soft' : 'solid'
								"
								@click="toggleItalic()"
							/>
						</UTooltip>
						<UTooltip :text="t('underline')">
							<UButton
								:aria-label="t('underline')"
								class="!min-w-fit"
								:class="{ 'px-2 max-[375px]:px-1': locale === 'en' }"
								type="button"
								icon="i-material-symbols-format-underlined-rounded"
								:color="editableTextData.underline ? 'primary' : 'neutral'"
								:variant="editableTextData.underline ? 'soft' : 'solid'"
								@click="toggleUnderline()"
							/>
						</UTooltip>
					</div>
				</div>

				<div class="col-span-6">
					<label>
						<p>{{ t('alignment') }}</p>
					</label>
					<div class="flex gap-1">
						<UTooltip :text="t('left')">
							<UButton
								:aria-label="t('left')"
								class="!min-w-fit"
								:class="{ 'px-2 max-[375px]:px-1': locale === 'en' }"
								type="button"
								icon="i-material-symbols-format-align-left-rounded"
								:color="
									editableTextData.textAlign === 'left' ? 'primary' : 'neutral'
								"
								:variant="editableTextData.textAlign === 'left' ? 'soft' : 'solid'"
								@click="setTextAlign('left')"
							/>
						</UTooltip>
						<UTooltip :text="t('center')">
							<UButton
								:aria-label="t('center')"
								class="!min-w-fit"
								:class="{ 'px-2 max-[375px]:px-1': locale === 'en' }"
								type="button"
								icon="i-material-symbols-format-align-center-rounded"
								:color="
									editableTextData.textAlign === 'center' ? 'primary' : 'neutral'
								"
								:variant="
									editableTextData.textAlign === 'center' ? 'soft' : 'solid'
								"
								@click="setTextAlign('center')"
							/>
						</UTooltip>
						<UTooltip :text="t('right')">
							<UButton
								:aria-label="t('right')"
								class="!min-w-fit"
								:class="{ 'px-2 max-[375px]:px-1': locale === 'en' }"
								type="button"
								icon="i-material-symbols-format-align-right-rounded"
								:color="
									editableTextData.textAlign === 'right' ? 'primary' : 'neutral'
								"
								:variant="editableTextData.textAlign === 'right' ? 'soft' : 'solid'"
								@click="setTextAlign('right')"
							/>
						</UTooltip>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
