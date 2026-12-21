<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

import { ALTERNATE_PATH } from '~/lib/alternatePath';
import { isCampaignPath } from '~/lib/campaignPath';
import { USE_NAVBAR } from '~/lib/useNavbar';
import { LINE_LINK } from '~/lib/lineLink';

// Campaigns without a navbar still need a way to switch between the paired pages.
const alternatePath = inject<string | null>(ALTERNATE_PATH, null);
const campaignSwitch = !inject(USE_NAVBAR, true) && alternatePath && isCampaignPath(alternatePath) ? alternatePath : null;

const lineLinkFromPage = inject<string | undefined>(LINE_LINK);
const lineLink = computed(() => lineLinkFromPage || 'https://line.me/R/ti/p/%40diz8986o');

const showButton = ref(false);

const handleScroll = () => {
    showButton.value = window.scrollY > 200;
};

const scrollToTop = () => {
    window.scrollTo({
        top: 0,

        behavior: 'smooth',
    });
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
    <div class="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
        <NuxtLink
            v-if="campaignSwitch"
            :to="campaignSwitch"
            external
            no-prefetch
            :aria-label="$t('nav.switchLanguage')"
            :title="$t('nav.switchLanguage')"
            class="flex size-9 items-center justify-center rounded-full bg-white text-primary shadow hover:bg-stone-100"
        >
            <Icon name="lucide:languages" />
        </NuxtLink>

        <NuxtLink :to="lineLink" external target="_blank" rel="noopener noreferrer" class="leading-none" :aria-label="$t('a11y.contactLine')">
            <UButton icon="fa6-brands:line" size="sm" square class="rounded-full min-w-0! bg-[#06C755] text-white hover:bg-[#05b04c]" />
        </NuxtLink>

        <UButton v-if="showButton" icon="i-lucide-arrow-up" size="sm" square class="rounded-full min-w-0!" aria-label="Back to top" @click="scrollToTop" />
    </div>
</template>
