<!-- eslint-disable vue/multi-word-component-names -->
<script lang="ts" setup>
	import ColorTab from "~/components/Design/Toolbar/Color.vue"
	import ProductTab from "~/components/Design/Toolbar/Product.vue"
	import TextTab from "~/components/Design/Toolbar/Text.vue"
	import ImageTab from "~/components/Design/Toolbar/Image.vue"
	import ShapeTab from "~/components/Design/Toolbar/Shape.vue"
	import type { DesignData } from "@/types/design"

	// TYPE / INTERFACE
	enum Tab {
		PRODUCT = 1,
		COLOR = 2,
		TEXT = 3,
		IMAGE = 4,
		SHAPE = 5,
	}

	// PROPS
	interface Props {
		design: DesignData
	}
	const props = defineProps<Props>()
	const { design } = toRefs(props)

	// EMIT
	type Emit = {
		initCanvas: []
	}
	defineEmits<Emit>()

	// VARIABLE
	const activeTab = ref<Tab>()
	const tabState = ref<boolean>(false)

	const { t } = useI18n({ useScope: "local" })
</script>

<i18n lang="json">
{
    "th": {
        "product": "ตั้งค่าสินค้า",
        "color": "ตั้งค่าสีผ้า",
        "text": "เพิ่มข้อความ",
        "image": "เพิ่มรูปภาพ",
        "shape": "เพิ่มรูปร่าง"
    },
    "en": {
        "product": "Product settings",
        "color": "Fabric color",
        "text": "Add text",
        "image": "Add image",
        "shape": "Add shape"
    }
}
</i18n>

<template>
	<div class="flex items-center h-[90vh]">
		<UPopover
			v-model:open="tabState"
			class="flex items-center gap-1"
			:content="{ side: 'right' }"
		>
			<div class="rounded-r-xl p-1 bg-white drop-shadow-xl flex flex-col">
				<UTooltip
					:text="t('product')"
					arrow
					:content="{ side: 'right' }"
					@click="activeTab = Tab.PRODUCT"
				>
					<UButton
						:aria-label="t('product')"
						size="sm"
						square
						color="primary"
						variant="ghost"
						icon="i-material-symbols-dry-cleaning-outline-rounded"
						class="!min-w-fit"
					/>
				</UTooltip>

				<UTooltip
					:text="t('color')"
					arrow
					:content="{ side: 'right' }"
					@click="activeTab = Tab.COLOR"
				>
					<UButton
						:aria-label="t('color')"
						size="sm"
						square
						color="primary"
						variant="ghost"
						icon="i-material-symbols-palette-outline"
						class="!min-w-fit"
					/>
				</UTooltip>

				<UTooltip
					:text="t('text')"
					arrow
					:content="{ side: 'right' }"
					@click="activeTab = Tab.TEXT"
				>
					<UButton
						:aria-label="t('text')"
						size="sm"
						square
						color="primary"
						variant="ghost"
						icon="i-material-symbols-insert-text-outline-rounded"
						class="!min-w-fit"
					/>
				</UTooltip>

				<UTooltip
					:text="t('image')"
					arrow
					:content="{ side: 'right' }"
					@click="activeTab = Tab.IMAGE"
				>
					<UButton
						:aria-label="t('image')"
						size="sm"
						square
						color="primary"
						variant="ghost"
						icon="i-material-symbols-image-outline-rounded"
						class="!min-w-fit"
					/>
				</UTooltip>

				<UTooltip
					:text="t('shape')"
					arrow
					:content="{ side: 'right' }"
					@click="activeTab = Tab.SHAPE"
				>
					<UButton
						:aria-label="t('shape')"
						size="sm"
						square
						color="primary"
						variant="ghost"
						icon="i-material-symbols-shapes-outline-rounded"
						class="!min-w-fit"
					/>
				</UTooltip>
			</div>

			<template #content>
				<ProductTab
					v-if="activeTab === Tab.PRODUCT"
					v-model:open="tabState"
					:design="design"
					@init-canvas="$emit('initCanvas')"
				/>
				<ColorTab
					v-else-if="activeTab === Tab.COLOR"
					v-model:open="tabState"
					:design="design"
				/>
				<TextTab
					v-else-if="activeTab === Tab.TEXT"
					v-model:open="tabState"
					:design="design"
				/>
				<ImageTab
					v-else-if="activeTab === Tab.IMAGE"
					v-model:open="tabState"
					:design="design"
				/>
				<ShapeTab
					v-else-if="activeTab === Tab.SHAPE"
					v-model:open="tabState"
					:design="design"
				/>
			</template>
		</UPopover>
	</div>
</template>
