<script lang="ts" setup>
	import { productNames } from "~/lib/design/englishLabels"
	import type { Canvas } from "fabric"
	import type { StyleValue } from "vue"
	import type { DesignData } from "~/types/design"

	// TYPE
	interface CanvasList {
		id: string
		isDisplay: boolean
	}

	// PROPS
	interface Props {
		design: DesignData
	}
	const props = defineProps<Props>()
	const { design } = toRefs(props)

	// EMIT
	type Emit = {
		changeSide: []
	}
	const emit = defineEmits<Emit>()

	// VARIABLE
	const { t, locale } = useI18n({ useScope: "local" })
	const imgEl = ref<HTMLImageElement>()
	const failedImage = ref("")
	const initialSize = 500
	const canvasWidth = ref(initialSize)
	const canvasHeight = ref(initialSize)

	// COMPUTED
	const img = computed<string>(
		() =>
			`/image/mockup/${design.value.type}/${design.value.style}/${design.value.fabric}/${design.value.activeSide}/${design.value.color}.png`
	)
	const showMissingImage = computed(() => locale.value === "en" && failedImage.value === img.value)
	const canvasLists = computed<CanvasList[]>(() =>
		design.value.sideSeq.map((side) => ({
			id: side.id,
			isDisplay: side.name === design.value.activeSide,
		}))
	)
	const canvasSizeStyle = computed<StyleValue>(() => ({
		width: `${canvasWidth.value}px`,
		height: `${canvasHeight.value}px`,
	}))
	const activeCanvas = computed<Canvas>(() => design.value.activeCanvas as Canvas)

	// FUNCTION
	function turnLeft() {
		const nextSideIndex = design.value.activeSideIndex - 1
		const lastSideIndex = design.value.sideSeq.length - 1

		// ASSIGN SIDE INDEX
		design.value.activeSideIndex = nextSideIndex >= 0 ? nextSideIndex : lastSideIndex

		assignSideData()
		emit("changeSide")
	}

	function assignSideData() {
		// ASSIGN ACTIVE SIDE CANVAS
		const sideIndex = design.value.activeSideIndex
		if (!design.value.activeCanvas) return
		if (!design.value.sideSeq[sideIndex]) return

		design.value.activeCanvas = design.value.canvas[sideIndex] as Canvas

		// ASSIGN SIDE NAME
		design.value.activeSide = design.value.sideSeq[sideIndex].name
	}

	function turnRight() {
		const nextSideIndex = design.value.activeSideIndex + 1
		const maxSideIndex = design.value.sideSeq.length - 1

		// ASSIGN SIDE INDEX
		design.value.activeSideIndex = nextSideIndex <= maxSideIndex ? nextSideIndex : 0

		assignSideData()
		emit("changeSide")
	}

	function resizeCanvas() {
		if (imgEl.value) {
			failedImage.value = ""
			canvasWidth.value = imgEl.value.width
			canvasHeight.value = imgEl.value.height

			const scale = canvasWidth.value / activeCanvas.value.getWidth()
			const zoom = activeCanvas.value.getZoom() * scale

			// SET FABRIC JS CANVAS SIZE
			activeCanvas.value.setDimensions({
				width: canvasWidth.value,
				height: canvasHeight.value,
			})
			activeCanvas.value.setViewportTransform([zoom, 0, 0, zoom, 0, 0])
		}
	}

	// The page already shows this image while the editor loads: start at its size so nothing moves
	onMounted(() => {
		if (!imgEl.value?.complete || !imgEl.value.naturalWidth) return
		canvasWidth.value = imgEl.value.width
		canvasHeight.value = imgEl.value.height
	})

	if (locale.value === "en") {
		useResizeObserver(imgEl, () => {
			if (imgEl.value?.naturalWidth && imgEl.value.width !== canvasWidth.value) resizeCanvas()
		})
	}
</script>

<i18n lang="json">
{
    "th": {
        "previous": "ดูด้านก่อนหน้า",
        "next": "ดูด้านถัดไป"
    },
    "en": {
        "previous": "Previous view",
        "next": "Next view",
        "unavailable": "Preview unavailable. Try another color or style."
    }
}
</i18n>

<template>
	<div class="flex items-center justify-center gap-3" :class="{ 'editor-views': locale === 'en' }">
		<UButton
			class="top-[50%] left-0 !min-w-fit"
			type="button"
			:aria-label="t('previous')"
			icon="i-material-symbols-arrow-circle-left-outline-rounded"
			@click="turnLeft()"
		/>
		<div class="relative flex justify-center">
			<img
				ref="imgEl"
				:src="img"
				class="absolute max-w-[15rem] max-h-[15rem]"
				:alt="locale === 'en' ? `${productNames[design.type]} mockup, ${design.activeSide} view` : 'สมศรีมีเสื้อ'"
				:class="{ invisible: showMissingImage }"
				@load="resizeCanvas"
				@error="failedImage = img"
			/>
			<p
				v-if="showMissingImage"
				role="status"
				class="absolute top-1/2 -translate-y-1/2 z-20 pointer-events-none bg-white/90 text-center text-primary p-2"
			>
				{{ t('unavailable') }}
			</p>
			<div
				v-for="canvasSide in canvasLists"
				id="canvas-container"
				:key="canvasSide.id"
				class="border-dashed border-[1px] border-neutral-700 rounded-sm z-[10]"
				:class="{
					hidden: !canvasSide.isDisplay,
					'initial-canvas': locale === 'en' && canvasWidth === initialSize && canvasHeight === initialSize,
				}"
				:style="canvasSizeStyle"
			>
				<canvas :id="canvasSide.id" />
			</div>
		</div>
		<UButton
			class="top-[50%] right-0 !min-w-fit"
			type="button"
			:aria-label="t('next')"
			icon="i-material-symbols-arrow-circle-right-outline-rounded"
			@click="turnRight()"
		/>
	</div>
</template>

<style scoped>
/* Leave room for the tool palette and keep both rotation controls in reach. */
@media (width < 700px) {
	.editor-views {
		display: grid;
		grid-template-columns: 1fr 1fr;
		align-content: center;
		justify-items: center;
		padding: 0 0.5rem 2rem 2.75rem;
	}

	.editor-views > div {
		grid-area: 1 / 1 / 2 / 3;
	}

	.editor-views img {
		max-width: min(15rem, 100vw - 3.5rem);
		max-height: min(15rem, 54vh);
	}

	/* Fit Fabric's square canvas while the mockup is loading or unavailable. */
	.initial-canvas,
	.initial-canvas :deep(.canvas-container),
	.initial-canvas :deep(canvas) {
		--preview-size: min(15rem, 100vw - 3.5rem, 54vh);
		max-width: var(--preview-size);
		max-height: var(--preview-size);
	}
}
</style>
