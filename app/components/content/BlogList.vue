<script setup lang="ts">
import type { BlogCollectionItem } from '@nuxt/content';
import { v4 as uuidv4 } from 'uuid';

// VARIABLE
const { locale } = useI18n();
// Only the English index uses translated card titles. Article URLs stay in Thai.
const cardTitles: Record<string, string> = locale.value === 'en' ? (await import('~/data/blogCardTitles.en.json')).default : {};
// Fetch just the card fields in a stable order, without loading the 203 article bodies.
const englishIndex = locale.value === 'en'
    ? (await useAsyncData('blog-index-en', () =>
        queryCollection('blog').select('id', 'path', 'title', 'image', 'date').order('path', 'ASC').all(),
    )).data.value
    : null;
type BlogCard = Pick<BlogCollectionItem, 'id' | 'path' | 'title' | 'image' | 'date'>;

const page = ref<number>(1);
const ITEMS_PER_PAGE = 10;
const blogs = ref<BlogCard[]>([]);
const totalBlogs = ref<number>(englishIndex?.length ?? await getTotalBlogs());
const maxPages = computed(() => Math.ceil(totalBlogs.value / ITEMS_PER_PAGE));
const loadmoreRef = useTemplateRef<HTMLDivElement>('loadmoreRef');
const isLoading = ref<boolean>(false);

useIntersectionObserver(loadmoreRef, ([entry]) => {
    if (entry?.isIntersecting) {
        loadmore();
    }
});

// FUNCTION
async function getBlogs(): Promise<BlogCard[]> {
    if (englishIndex) {
        const start = (page.value - 1) * ITEMS_PER_PAGE;
        return englishIndex.slice(start, start + ITEMS_PER_PAGE);
    }

    const key = uuidv4();
    const { data } = await useAsyncData(key, () =>
        queryCollection('blog')
            // .order("date", "DESC")
            .limit(ITEMS_PER_PAGE)
            .skip((page.value - 1) * ITEMS_PER_PAGE)
            .all(),
    );
    return data.value ?? [];
}

async function getTotalBlogs(): Promise<number> {
    const { data } = await useAsyncData('totalBlogs', () => queryCollection('blog').count());
    return data.value ?? 0;
}

async function loadmore() {
    if (page.value >= maxPages.value) return;

    isLoading.value = true;
    page.value++;
    const newBlogs = await getBlogs();
    blogs.value.push(...newBlogs);
    isLoading.value = false;
}

blogs.value = await getBlogs();
</script>

<template>
    <div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            <BlogItem v-for="blog in blogs" :key="blog.id" :blog="blog" :card-title="cardTitles[blog.path]" />
        </div>

        <div ref="loadmoreRef" class="h-[1px] bg-gray-200 w-full my-5" />
    </div>
</template>
