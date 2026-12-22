<script setup lang="ts">
import { useScrollRevealUp } from '~/composables/useScrollRevealUp';

// ภาษาตาม URL (/en/... = อังกฤษ)
const { locale } = useI18n();
const lang = locale.value as 'th' | 'en';

interface Slots {
    /**
     * หัวข้อ
     */
    title(): unknown;

    /**
     * รายละเอียด
     */
    description(): unknown;
}
defineSlots<Slots>();

// VARIABLE
const { data: screens } = useAsyncData('data-screens', () => {
    return queryCollection('screen').order('order', 'ASC').all();
});

// STATE
const isModalOpen = ref(false);
const initialImageIndex = ref(0);
const selectedCategory = ref<string | null>(null);

interface PortfolioScreenItem {
    name: string;
    'name-en'?: string;
    url: string;
    image: string;
    alt?: string;
    'alt-en'?: string;
}

// COMPUTED
// Group screens by category
const screensByCategory = computed(() => {
    if (!screens.value || screens.value.length === 0) return new Map<string, NonNullable<typeof screens.value>>();
    
    const grouped = new Map<string, NonNullable<typeof screens.value>>();
    screens.value.forEach((screen) => {
        // Use category field if available, otherwise extract from id or url
        let category = (screen as { category?: string }).category;
        
        if (!category) {
            // Try to extract from id path (e.g., "screen/DTF/dft" -> "DTF")
            if (screen.id && typeof screen.id === 'string') {
                const parts = screen.id.split('/');
                if (parts.length >= 2 && parts[0] === 'screen' && parts[1]) {
                    category = parts[1]; // Get folder name (DTF, DTG, foil, etc.)
                }
            }
            
            // Fallback: try to extract from url if id doesn't work
            if (!category && screen.url) {
                const urlParts = screen.url.replace('/screen/', '').split('/');
                if (urlParts[0]) {
                    category = urlParts[0];
                }
            }
        }
        
        // Ensure category is a valid string
        const finalCategory = category || 'default';
        
        if (!grouped.has(finalCategory)) {
            grouped.set(finalCategory, []);
        }
        const categoryScreens = grouped.get(finalCategory);
        if (categoryScreens) {
            categoryScreens.push(screen);
        }
    });
    return grouped;
});

// Get first screen from each category for display
const displayedScreens = computed(() => {
    if (!screensByCategory.value || screensByCategory.value.size === 0) return [];
    
    const firstScreens: NonNullable<typeof screens.value> = [];
    screensByCategory.value.forEach((categoryScreens) => {
        if (categoryScreens.length > 0) {
            // Get the first screen (lowest order) from each category
            const sorted = [...categoryScreens].sort((a, b) => (a.order || 0) - (b.order || 0));
            if (sorted[0]) {
                firstScreens.push(sorted[0]);
            }
        }
    });
    
    // Sort by order
    return firstScreens.sort((a, b) => (a.order || 0) - (b.order || 0));
});

const carouselItems = computed(() =>
    displayedScreens.value.map((screen, index) => ({
        index,
        name: getScreenName(screen),
        url: getScreenUrl(screen),
        image: getScreenImage(screen),
        alt: getScreenAlt(screen),
    })),
);

// Get images for selected category
const galleryImages = computed(() => {
    if (!selectedCategory.value || !screensByCategory.value) return [];
    
    const categoryScreens = screensByCategory.value.get(selectedCategory.value);
    if (!categoryScreens || categoryScreens.length === 0) return [];
    
    return categoryScreens
        .sort((a, b) => (a.order || 0) - (b.order || 0))
        .map((screen) => ({
            id: screen.id,
            image: screen.image,
            alt: lang === 'th' ? screen.alt : screen['alt-en'],
            title: lang === 'th' ? screen.name : screen['name-en'],
            'title-en': screen['name-en'],
        }));
});

// FUNCTIONS
function openModal(screen: NonNullable<typeof screens.value>[number]) {
    // Use category field if available, otherwise extract from id or url
    let category = (screen as { category?: string }).category;
    
    if (!category) {
        // Try to extract from id path
        if (screen.id && typeof screen.id === 'string') {
            const parts = screen.id.split('/');
            if (parts.length >= 2 && parts[0] === 'screen' && parts[1]) {
                category = parts[1];
            }
        }
        
        // Fallback: try to extract from url if id doesn't work
        if (!category && screen.url) {
            const urlParts = screen.url.replace('/screen/', '').split('/');
            if (urlParts[0]) {
                category = urlParts[0];
            }
        }
    }
    
    // Ensure category is a valid string
    selectedCategory.value = category || 'default';
    initialImageIndex.value = 0;
    isModalOpen.value = true;
}

function openModalFromItem(item: unknown) {
    openModal(item as NonNullable<typeof screens.value>[number]);
}

function getScreenName(item: unknown) {
    const screen = item as PortfolioScreenItem;
    return lang === 'th' ? screen.name : (screen['name-en'] || screen.name);
}

function getScreenAlt(item: unknown) {
    const screen = item as PortfolioScreenItem;
    return lang === 'th' ? (screen.alt || '') : (screen['alt-en'] || screen.alt || '');
}

function getScreenUrl(item: unknown) {
    return (item as PortfolioScreenItem).url;
}

function getScreenImage(item: unknown) {
    return (item as PortfolioScreenItem).image;
}

const headerRef = ref<HTMLElement | null>(null);
const carouselRef = ref<HTMLElement | null>(null);

useScrollRevealUp(headerRef, {
    childSelector: ':scope > *',
    start: 'top 50%',
    duration: 0.7,
    stagger: 0.12,
    y: 32,
});

useScrollRevealUp(carouselRef, {
    childSelector: null,
    start: 'top 50%',
    duration: 0.85,
    y: 40,
});
</script>

<template>
    <div>
        <div ref="headerRef" class="mb-5">
            <slot name="title" />
            <slot name="description" />
        </div>

        <div v-if="displayedScreens.length" ref="carouselRef" class="w-full">
            <LazyHomePortfolioCarousel
                :hydrate-on-visible="{ rootMargin: '300px' }"
                :items="carouselItems"
                :label="$t('a11y.portfolio')"
                @select="(index) => openModalFromItem(displayedScreens[index]!)"
            />
        </div>

        <!-- Modal Component -->
        <ImageGalleryModal
            :key="selectedCategory || 'default'"
            v-model:open="isModalOpen"
            :images="galleryImages"
            :lang="lang"
            :initial-index="initialImageIndex"
       />
    </div>
</template>
