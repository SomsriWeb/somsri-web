<script setup lang="ts">
import { tshirtStyles } from '~/data/tshirtStyles';
import { ProductTypeKey, FabricKey, fabrics as fabricOptions } from '~/lib/design/variable';
import colorCode from '~/lib/design/fabricColors';

const props = withDefaults(defineProps<{ placeholder?: boolean }>(), {
    placeholder: true,
});

const { t, locale } = useI18n({ useScope: 'local' });

const styles = computed(() =>
    tshirtStyles.map((style) => ({
        ...style,
        label: locale.value === 'en' ? (style.labelEn ?? style.label) : style.label,
    })),
);

const scrollColors = (event: MouseEvent, direction: number) => {
    const button = event.currentTarget as HTMLButtonElement;
    const palette = button.parentElement?.querySelector<HTMLElement>('[data-color-palette]');
    palette?.scrollBy({
        left: direction * palette.clientWidth * 0.75,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
};

const previewOpen = ref(false);
const preview = ref({ image: '', title: '' });
const openPreview = (image: string, title: string) => {
    preview.value = { image, title };
    previewOpen.value = true;
};

// ข้อมูลชนิดผ้าเสื้อยืด
const tshirtFabricOptions = computed(() =>
    fabricOptions[ProductTypeKey.TSHIRT].map((fabric) => ({
        ...fabric,
        label: fabric.value === FabricKey.MICROSPORT ? t('microsport') : fabric.label,
    })),
);
const tshirtFabricImages: Record<string, string> = {
    [FabricKey.COTTONCOMB]: '/fabrics/cotton-comb-32.png',
    [FabricKey.COTTON100]: '/fabrics/cotton-prime.jpg',
    [FabricKey.SUPERSOFF]: '/fabrics/supersoff-32.png',
    [FabricKey.MICROSPORT]: '/fabrics/microsport.png',
};

// ดึงสีตามชนิดผ้า
const getFabricColors = (fabricValue: string) => {
    return colorCode[ProductTypeKey.TSHIRT]?.[fabricValue as FabricKey] || [];
};
</script>

<i18n lang="json">
{
    "th": {
        "methods": "ผลิตเสื้อแบบไหนได้บ้าง",
        "examples": "ตัวอย่างรูปแบบงานที่สามารถผลิตได้",
        "screen": "งานสกรีน",
        "dtf": "งาน DTF",
        "dtg": "งาน DTG",
        "embroidery": "งานปัก",
        "transfer": "งานปักทรานส์เฟอร์",
        "view": "ดูภาพ{name}",
        "sample": "ตัวอย่าง{name}",
        "styles": "ทรงเสื้อ",
        "style": "รูปทรงเสื้อ",
        "fabrics": "ประเภทผ้า",
        "microsport": "ไมโครกีฬา",
        "colors": "เฉดสีเสื้อผ้า",
        "browse": "ปัดแถบสีซ้าย–ขวา หรือกดลูกศรเพื่อดูสีเพิ่มเติม",
        "left": "เลื่อนสี{name}ไปทางซ้าย",
        "right": "เลื่อนสี{name}ไปทางขวา",
        "palette": "เฉดสี{name} เลื่อนเพื่อดูสีทั้งหมด",
        "preview": "ภาพตัวอย่าง กดปุ่มปิดหรือกด Escape เพื่อกลับไปดูรายการ"
    },
    "en": {
        "methods": "T-Shirt Printing and Embroidery",
        "examples": "Explore examples of our printing and embroidery techniques.",
        "screen": "Screen Printing",
        "dtf": "DTF Printing",
        "dtg": "DTG Printing",
        "embroidery": "Embroidery",
        "transfer": "Transfer Embroidery",
        "view": "View {name} example",
        "sample": "{name} example",
        "styles": "T-Shirt Styles",
        "style": "T-shirt style",
        "fabrics": "Fabric Types",
        "microsport": "Microsport",
        "colors": "Fabric Colors",
        "browse": "Swipe left or right or use the arrows to see more colors.",
        "left": "Scroll {name} colors left",
        "right": "Scroll {name} colors right",
        "palette": "{name} colors. Scroll to see all colors.",
        "preview": "Image preview. Select Close or press Escape to return to the list."
    }
}
</i18n>

<template>
    <section class="min-w-0 space-y-9 sm:space-y-12 lg:space-y-14">
        <!-- ผลิตเสื้อแบบไหนได้บ้าง -->
        <div>
            <div class="mb-5 sm:mb-7 space-y-2">
                <ProseH2> {{ t('methods') }} </ProseH2>

                <p class="text-sm leading-relaxed text-stone-600">{{ t('examples') }}</p>
            </div>

            <div class="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8">
                <button
                    v-for="option in [
                        {
                            name: t('screen'),
                            image: '/screen/org(11).jpg',
                        },
                        {
                            name: t('dtf'),
                            image: '/screen/DFT(17).jpg',
                        },
                        {
                            name: t('dtg'),
                            image: '/screen/dtg(2).jpg',
                        },
                        {
                            name: t('embroidery'),
                            image: '/polo/ปักธรรมดา2.jpg',
                        },
                        {
                            name: t('transfer'),
                            image: '/polo/ปักทรานเฟอร์2.jpg',
                        },
                        {
                            name: 'Sublimation',
                            image: '/produce-tshirt/sublimation-port-1.png',
                        },
                    ]"
                    :key="option.name"
                    type="button"
                    :aria-label="t('view', { name: option.name })"
                    class="group w-full max-w-48 min-w-0 cursor-zoom-in rounded-2xl text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    @click="openPreview(option.image, option.name)"
                >
                    <div class="aspect-square overflow-hidden rounded-2xl bg-stone-100 shadow-sm">
                        <ProseImg
                            :src="option.image"
                            :placeholder="props.placeholder"
                            :alt="t('sample', { name: option.name })"
                            sizes="160px sm:200px lg:160px"
                            class="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                        />
                    </div>
                    <p class="mt-3 min-h-10 px-1 text-lg font-medium leading-6 text-primary sm:mt-4">
                        {{ option.name }}
                    </p>
                </button>
            </div>
        </div>

        <!-- ทรงเสื้อ -->
        <div>
            <ProseH2 class="mb-4 sm:mb-5"> {{ t('styles') }} </ProseH2>

            <div class="grid w-full max-w-3xl grid-cols-2 min-[400px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                <div v-for="style in styles" :key="style.label" class="min-w-0 overflow-hidden rounded-xl border border-stone-200 bg-white">
                    <div class="aspect-square bg-stone-50 flex items-center justify-center">
                        <ProseImg
                            v-if="style.image"
                            :src="style.image"
                            :alt="style.label"
                            :placeholder="props.placeholder"
                            sizes="150px sm:200px"
                            class="w-full h-full object-contain p-2 sm:p-3"
                        />

                        <span v-else class="text-sm text-stone-400"> {{ t('style') }} </span>
                    </div>

                    <div class="flex min-h-12 items-center justify-center px-2 py-2 text-center border-t border-stone-100">
                        <p class="text-base leading-6 font-medium text-stone-700">
                            {{ style.label }}
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <!-- ประเภทผ้า -->
        <div>
            <ProseH2 class="mb-4 sm:mb-5">{{ t('fabrics') }}</ProseH2>

            <div class="grid max-w-3xl grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                <div v-for="fabricOption in tshirtFabricOptions" :key="fabricOption.value" class="min-w-0 border border-stone-200 rounded-xl p-3 sm:p-4 text-center">
                    <div class="w-20 sm:w-24 aspect-square max-w-full mx-auto rounded-lg overflow-hidden mb-3">
                        <ProseImg :src="tshirtFabricImages[String(fabricOption.value)]" :alt="fabricOption.label" sizes="80px sm:96px" class="w-full h-full object-cover" />
                    </div>

                    <p class="text-sm font-medium text-stone-700">
                        {{ fabricOption.label }}
                    </p>
                </div>
            </div>
        </div>

        <!-- สีผ้า-->
        <div>
            <ProseH2 class="mb-4 sm:mb-5">{{ t('colors') }}</ProseH2>

            <p class="mb-4 text-sm leading-relaxed text-stone-600">{{ t('browse') }}</p>
            <div class="grid min-w-0 grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
                <div v-for="fabric in tshirtFabricOptions" :key="fabric.value" class="min-w-0 border border-stone-200 rounded-xl bg-stone-50/50 p-3 sm:p-4">
                    <h4 class="text-sm sm:text-base font-semibold mb-2">
                        {{ fabric.label }}
                    </h4>

                    <div class="flex min-w-0 items-center gap-2">
                        <button
                            type="button"
                            :aria-label="t('left', { name: fabric.label })"
                            class="flex size-11 shrink-0 items-center justify-center rounded-full border border-stone-200 text-primary hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-primary"
                            @click="scrollColors($event, -1)"
                        >
                            <UIcon name="i-lucide-chevron-left" class="size-4" />
                        </button>
                        <div
                            data-color-palette
                            tabindex="0"
                            role="region"
                            :aria-label="t('palette', { name: fabric.label })"
                            class="flex min-w-0 flex-1 gap-2 overflow-x-auto overscroll-x-contain py-2 focus-visible:outline-2 focus-visible:outline-primary"
                        >
                            <div
                                v-for="(color, index) in getFabricColors(String(fabric.value))"
                                :key="`${fabric.value}-${index}`"
                                class="w-8 h-8 shrink-0 rounded-full border border-stone-300"
                                :style="{ backgroundColor: `#${color}` }"
                                :title="`#${color}`"
                            />
                        </div>
                        <button
                            type="button"
                            :aria-label="t('right', { name: fabric.label })"
                            class="flex size-11 shrink-0 items-center justify-center rounded-full border border-stone-200 text-primary hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-primary"
                            @click="scrollColors($event, 1)"
                        >
                            <UIcon name="i-lucide-chevron-right" class="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <UModal
            v-model:open="previewOpen"
            :title="preview.title"
            :description="t('preview')"
            :ui="{
                content: 'w-[calc(100vw-2rem)] max-w-xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white',
                overlay: 'bg-stone-900/50 backdrop-blur-sm',
                body: 'p-3 sm:p-5',
            }"
        >
            <template #body>
                <div class="flex items-center justify-center rounded-xl bg-stone-50 p-3">
                    <ProseImg
                        v-if="preview.image"
                        :src="preview.image"
                        :alt="preview.title"
                        :placeholder="props.placeholder"
                        :lazy="locale !== 'en'"
                        :fetchpriority="locale === 'en' ? 'high' : undefined"
                        sizes="100vw sm:560px"
                        class="max-h-[65dvh] w-full object-contain"
                    />
                </div>
            </template>
        </UModal>
    </section>
</template>
