<script setup lang="ts">
import type { BlogCollectionItem } from '@nuxt/content';

// VARIABLE
const { locale } = useI18n();
// Only the English index uses translated card titles. Article URLs stay in Thai.
const cardTitles: Record<string, string> = locale.value === 'en' ? (await import('~/data/blogCardTitles.en.json')).default : {};
// ดึงเฉพาะข้อมูลการ์ดของทุกบทความครั้งเดียวตอน render ฝั่ง server (key คงที่ → ใช้ซ้ำตอน hydrate)
// การ์ดชุดแรกจึงไม่หายแล้วโหลดใหม่ และตอนเลื่อนลงไม่ต้องโหลดฐานข้อมูล SQLite มาที่ browser
const { data: index } = await useAsyncData(`blog-index-${locale.value}`, () => {
    const query = queryCollection('blog').select('id', 'path', 'title', 'image', 'date');
    return (locale.value === 'en' ? query.order('path', 'ASC') : query).all();
});
type BlogCard = Pick<BlogCollectionItem, 'id' | 'path' | 'title' | 'image' | 'date'>;

const page = ref<number>(1);
const ITEMS_PER_PAGE = 10;
const totalBlogs = computed(() => index.value?.length ?? 0);
const maxPages = computed(() => Math.ceil(totalBlogs.value / ITEMS_PER_PAGE));
const blogs = computed<BlogCard[]>(() => (index.value ?? []).slice(0, page.value * ITEMS_PER_PAGE));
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
            <BlogItem v-for="blog in blogs" :key="blog.id" :blog="blog" :card-title="cardTitles[blog.path]" />
        </div>

        <div ref="loadmoreRef" class="h-[1px] bg-gray-200 w-full my-5" />
    </div>
</template>
