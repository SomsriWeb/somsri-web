<script setup lang="ts">
type GalleryCategory = 'screen' | 'emb' | 'sub';

interface GalleryItem {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
    category: GalleryCategory;
}

interface Props {
    title: string;
    description?: string;
    items: GalleryItem[];
}

const props = defineProps<Props>();

const { t } = useI18n({ useScope: 'local' });
const localizePath = await useLocalizedPath();

const galleryFilter = ref<'all' | GalleryCategory>('all');

const filters = computed<{
    value: 'all' | GalleryCategory;
    label: string;
}[]>(() => [
    { value: 'all', label: t('all') },
    { value: 'screen', label: t('screen') },
    { value: 'emb', label: t('emb') },
    { value: 'sub', label: 'Sublimation' },
]);

const filteredItems = computed(() => {
    if (galleryFilter.value === 'all') {
        return props.items;
    }

    return props.items.filter(
        (item) => item.category === galleryFilter.value,
    );
});
</script>

<i18n lang="json">
{
    "th": {
        "all": "ทั้งหมด",
        "screen": "สกรีน",
        "emb": "ปัก",
        "filter": "กรองประเภทผลงาน",
        "results": "แสดง {count} ผลงาน",
        "portfolio": "ดูผลงานทั้งหมด"
    },
    "en": {
        "all": "All",
        "screen": "Printing",
        "emb": "Embroidery",
        "filter": "Filter by technique",
        "results": "{count} example shown | {count} examples shown",
        "portfolio": "View full portfolio"
    }
}
</i18n>

<template>
    <section class="scroll-mt-24 px-5 py-10 lg:px-18 lg:py-14">
        <div class="mx-auto max-w-6xl">
            <header class="mb-6">
                <ProseH2>{{ title }}</ProseH2>

                <p
                    v-if="description"
                    class="mt-3 text-base text-stone-600"
                >
                    {{ description }}
                </p>
            </header>

            <div
                role="group"
                :aria-label="t('filter')"
                class="mb-6 flex flex-wrap gap-2"
            >
                <button
                    v-for="filter in filters"
                    :key="filter.value"
                    type="button"
                    :aria-pressed="galleryFilter === filter.value"
                    class="min-h-11 rounded-full border border-primary px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    :class="
                        galleryFilter === filter.value
                            ? 'bg-primary text-white'
                            : 'bg-white text-primary'
                    "
                    @click="galleryFilter = filter.value"
                >
                    {{ filter.label }}
                </button>
            </div>

            <div
                aria-live="polite"
                aria-atomic="true"
                class="sr-only"
            >
                {{ t('results', { count: filteredItems.length }) }}
            </div>

            <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                <figure
                    v-for="item in filteredItems"
                    :key="item.src"
                    class="min-w-0"
                >
                    <NuxtImg
                        :src="item.src"
                        :alt="item.alt"
                        :width="item.width"
                        :height="item.height"
                        sizes="50vw md:33vw lg:25vw"
                        format="webp"
                        loading="lazy"
                        class="aspect-square h-auto w-full rounded-xl object-cover"
                    />

                    <figcaption class="mt-2 text-sm text-stone-700">
                        {{ item.caption }}
                    </figcaption>
                </figure>
            </div>

            <div class="mt-6">
                <UButton
                    :to="localizePath('/portfolio')"
                    color="primary"
                    variant="outline"
                >
                    {{ t('portfolio') }}
                </UButton>
            </div>
        </div>
    </section>
</template>