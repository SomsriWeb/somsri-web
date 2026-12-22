<script setup lang="ts">
import type { BlogCollectionItem } from '@nuxt/content';
import { v4 as uuidv4 } from 'uuid';

type BlogCard = Pick<BlogCollectionItem, 'id' | 'path' | 'title' | 'image' | 'date'>;
const cardFields = ['id', 'path', 'title', 'image', 'date'] as const;
const { locale } = useI18n();

// Render every English article link on the server. Only the Thai fallback cards need infinite scroll.
const englishIndex = locale.value === 'en'
    ? (await useAsyncData('blog-index-en', async () => {
        const [english, thai, titles] = await Promise.all([
            queryCollection('blogEn').select(...cardFields).order('path', 'ASC').all(),
            queryCollection('blog').select(...cardFields).order('path', 'ASC').all(),
            import('~/data/blogCardTitles.en.json'),
        ]);
        const englishPaths = new Set(english.map(blog => blog.path));
        const cardTitles: Record<string, string> = titles.default;
        const fallback = thai
            .filter(blog => !englishPaths.has(`/en${blog.path}`))
            .map(blog => ({ ...blog, title: cardTitles[blog.path] || blog.title }));
        return { english, fallback };
    })).data.value
    : null;

const page = ref<number>(1);
const ITEMS_PER_PAGE = 10;
const blogs = ref<BlogCard[]>([]);
const totalBlogs = ref<number>(englishIndex?.fallback.length ?? await getTotalBlogs());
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
        return englishIndex.fallback.slice(start, start + ITEMS_PER_PAGE);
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
    if (isLoading.value || page.value >= maxPages.value) return;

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
            <BlogItem v-for="blog in englishIndex?.english" :key="blog.id" :blog="blog" english />
            <BlogItem v-for="blog in blogs" :key="blog.id" :blog="blog" />
        </div>

        <div ref="loadmoreRef" class="h-[1px] bg-gray-200 w-full my-5" />
    </div>
</template>
