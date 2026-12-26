<script setup lang="ts">
import { ALTERNATE_PATH } from '~/lib/alternatePath';
import { BLOG_VIEW } from '~/lib/blogView';
import { lazyContentComponents } from '~/lib/lazyContentComponents';
import { LINE_LINK } from '~/lib/lineLink';
import { USE_FOOTER } from '~/lib/useFooter';
import { USE_LINE_FLOATING_BUTTON } from '~/lib/useLineFloatingButton';
import { USE_NAVBAR } from '~/lib/useNavbar';
import BackToTop from '~/components/content/BackToTop.vue';

const SITE_URL = useSiteConfig().url;

const route = useRoute();
const { locale } = useI18n();
const isEnglish = locale.value === 'en';

// path ของเนื้อหาโดยไม่มี prefix ภาษา เช่น /en/tshirt → /tshirt
const slug = route.params.slug;
const contentPath = '/' + (Array.isArray(slug) ? slug.join('/') : slug || '').replace(/\/$/, '');
// Keep the original content record for SEO and the English alternate.
const useBrandLanding = !isEnglish && contentPath === '/brand-uniform';
const BrandLanding = defineAsyncComponent(() => import('~/components/brand-uniform/v2/Landing.vue'));
const thaiPath = contentPath;
const englishPath = contentPath === '/' ? '/en' : `/en${contentPath}`;

const { data } = await useAsyncData(`page-${locale.value}-${contentPath}`, async () => {
    // Pages use unprefixed paths in both collections. Only pair like with like.
    const page = await queryCollection(isEnglish ? 'contentEn' : 'content').path(contentPath).first();
    if (page) {
        const translation = await queryCollection(isEnglish ? 'content' : 'contentEn').path(contentPath).select('path').first();
        return { page, isBlog: false, hasTranslation: !!translation, hasAlternates: !!translation };
    }

    // Never serve the other language's body under a missing URL.
    const post = await queryCollection(isEnglish ? 'blogEn' : 'blog').path(isEnglish ? englishPath : thaiPath).first();
    const translation = post
        ? await queryCollection(isEnglish ? 'blog' : 'blogEn').path(isEnglish ? thaiPath : englishPath).select('noindex').first()
        : null;
    return { page: post, isBlog: true, hasTranslation: !!translation, hasAlternates: !!translation && !post?.noindex && !translation.noindex };
});

const page = computed(() => data.value?.page);
const isBlog = computed(() => data.value?.isBlog);
const contentRendererClass = computed(() => (page.value?.contentSpacing === false ? '' : 'space-y-8'));

if (!page.value) {
    throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true });
}

// SEO: hreflang เฉพาะหน้าที่มีครบสองภาษา
if (data.value?.hasAlternates) {
    useHead({
        link: [
            { rel: 'alternate', hreflang: 'th', href: SITE_URL + thaiPath },
            { rel: 'alternate', hreflang: 'en', href: SITE_URL + englishPath },
            { rel: 'alternate', hreflang: 'x-default', href: SITE_URL + thaiPath },
        ],
    });
}

provide(LINE_LINK, page.value.lineLink);
provide(BLOG_VIEW, isBlog.value || contentPath === '/blog');
provide(USE_NAVBAR, page.value.navbar);
provide(USE_FOOTER, page.value.footer);
provide(USE_LINE_FLOATING_BUTTON, page.value.lineFloatingButton);
provide(ALTERNATE_PATH, data.value?.hasTranslation ? (isEnglish ? thaiPath : englishPath) : null);
</script>

<template>
    <div v-if="page">
        <Metadata :page="page" />
        <NuxtLayout :name="useBrandLanding ? false : page.activeNavbar || isBlog ? 'color' : 'default'">
            <BrandLanding v-if="useBrandLanding" />
            <main v-else>
                <ContentRenderer v-if="!isBlog" :class="contentRendererClass" :value="page" :components="lazyContentComponents" />

                <template v-else>
                    <BlogHeader v-if="page.image" :image="page.image" :alt="page.title">
                        <template #title>{{ page.title }}</template>
                    </BlogHeader>
                    <Container>
                        <h1 v-if="!page.image" class="mb-8 text-3xl font-bold lg:text-6xl">{{ page.title }}</h1>
                        <ContentRenderer :class="contentRendererClass" :value="page" :components="lazyContentComponents" />
                    </Container>
                </template>
                <BackToTop />
            </main>
        </NuxtLayout>
    </div>
</template>
