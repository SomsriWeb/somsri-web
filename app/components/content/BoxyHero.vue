<script setup lang="ts">
import { LINE_LINK } from '~/lib/lineLink';

interface HeroImage {
    src: string;
    alt: string;
    width: number;
    height: number;
}

interface Props {
    title: string;
    description: string;
    image: HeroImage;
    facts?: string[];
    lineLabel?: string;
}

withDefaults(defineProps<Props>(), {
    facts: () => [],
    lineLabel: undefined,
});

const lineLink = inject<string>(LINE_LINK);

const { t } = useI18n({ useScope: 'local' });
const localizePath = await useLocalizedPath();
</script>

<i18n lang="json">
{
    "th": {
        "home": "หน้าหลัก",
        "shirts": "เสื้อยืด",
        "boxy": "เสื้อ Boxy",
        "quote": "ทักไลน์ ขอราคาเสื้อ Boxy",
        "price": "ดูราคา"
    },
    "en": {
        "home": "Home",
        "shirts": "T-Shirts",
        "boxy": "Boxy T-Shirts",
        "quote": "Get a quote on LINE",
        "price": "See prices"
    }
}
</i18n>

<template>
    <section class="bg-white px-5 py-8 lg:px-18 lg:py-12">
        <div class="mx-auto max-w-6xl">
            <nav
                aria-label="breadcrumb"
                class="mb-5 flex flex-wrap items-center gap-2 text-sm text-stone-500"
            >
                <NuxtLink :to="localizePath('/')" class="hover:text-primary">
                    {{ t('home') }}
                </NuxtLink>

                <span aria-hidden="true">›</span>

                <NuxtLink :to="localizePath('/tshirt')" class="hover:text-primary">
                    {{ t('shirts') }}
                </NuxtLink>

                <span aria-hidden="true">›</span>

                <span aria-current="page">{{ t('boxy') }}</span>
            </nav>

            <div class="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
                <NuxtImg
                    :src="image.src"
                    :alt="image.alt"
                    :width="image.width"
                    :height="image.height"
                    sizes="100vw sm:90vw lg:50vw"
                    format="webp"
                    loading="eager"
                    fetchpriority="high"
                    class="h-auto w-full rounded-2xl"
                />

                <div>
                    <h1 class="text-3xl leading-tight font-bold text-primary md:text-4xl">
                        {{ title }}
                    </h1>

                    <p class="mt-4 text-base leading-relaxed text-stone-700">
                        {{ description }}
                    </p>

                    <div class="mt-6 flex flex-wrap gap-3">
                        <UButton
                            v-if="lineLink"
                            :to="lineLink"
                            target="_blank"
                            rel="noopener noreferrer"
                            color="primary"
                            size="lg"
                        >
                            {{ lineLabel ?? t('quote') }}
                        </UButton>

                        <UButton
                            to="#price"
                            color="primary"
                            variant="outline"
                            size="lg"
                        >
                            {{ t('price') }}
                        </UButton>
                    </div>

                    <ul
                        v-if="facts.length"
                        class="mt-6 grid grid-cols-2 gap-3"
                    >
                        <li
                            v-for="fact in facts"
                            :key="fact"
                            class="rounded-xl bg-stone-50 px-3 py-3 text-sm text-stone-700"
                        >
                            {{ fact }}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>