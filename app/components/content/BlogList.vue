<script setup lang="ts">
import type { BlogCollectionItem } from '@nuxt/content';

type BlogCard = Pick<BlogCollectionItem, 'id' | 'path' | 'title' | 'image' | 'date'>;
const cardFields = ['id', 'path', 'title', 'image', 'date'] as const;
const { locale } = useI18n();

// ดึงเฉพาะข้อมูลการ์ดของทุกบทความครั้งเดียวตอน render ฝั่ง server (key คงที่ → ใช้ซ้ำตอน hydrate)
// การ์ดชุดแรกจึงไม่หายแล้วโหลดใหม่ และตอนเลื่อนลงไม่ต้องโหลดฐานข้อมูล SQLite มาที่ browser
// หน้าอังกฤษ: แสดงบทความภาษาอังกฤษทั้งหมด แล้วต่อด้วยบทความไทยที่ยังไม่มีฉบับอังกฤษ (ใช้ชื่อการ์ดที่แปลแล้ว)
const { data: index } = await useAsyncData(`blog-index-${locale.value}`, async () => {
    if (locale.value !== 'en') {
        return { english: [] as BlogCard[], cards: await queryCollection('blog').select(...cardFields).all() };
    }

    const [english, thai, titles] = await Promise.all([
        queryCollection('blogEn').select(...cardFields).order('path', 'ASC').all(),
        queryCollection('blog').select(...cardFields).order('path', 'ASC').all(),
        import('~/data/blogCardTitles.en.json'),
    ]);
    const englishPaths = new Set(english.map((blog) => blog.path));
    const cardTitles: Record<string, string> = titles.default;
    const cards = thai
        .filter((blog) => !englishPaths.has(`/en${blog.path}`))
        .map((blog) => ({ ...blog, title: cardTitles[blog.path] || blog.title }));
    return { english, cards };
});

const page = ref<number>(1);
const ITEMS_PER_PAGE = 10;
const totalBlogs = computed(() => index.value?.cards.length ?? 0);
const maxPages = computed(() => Math.ceil(totalBlogs.value / ITEMS_PER_PAGE));
const blogs = computed<BlogCard[]>(() => (index.value?.cards ?? []).slice(0, page.value * ITEMS_PER_PAGE));
const loadmoreRef = useTemplateRef<HTMLDivElement>('loadmoreRef');

useIntersectionObserver(loadmoreRef, ([entry]) => {
    if (entry?.isIntersecting) {
        loadmore();
    }
});

// FUNCTION
function loadmore() {
    if (page.value < maxPages.value) page.value++;
}
</script>

<template>
    <div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            <BlogItem v-for="blog in index?.english" :key="blog.id" :blog="blog" english />
            <BlogItem v-for="blog in blogs" :key="blog.id" :blog="blog" />
        </div>

        <div ref="loadmoreRef" class="h-[1px] bg-gray-200 w-full my-5" />
    </div>
</template>
