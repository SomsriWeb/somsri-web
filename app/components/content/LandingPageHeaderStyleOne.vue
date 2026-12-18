<script setup lang="ts">
// PROPS
interface Props {
    image: string;
    alt?: string;
    titleAsTag?: 'h1' | 'h2';
}
const { image, alt = '', titleAsTag = 'h2' } = defineProps<Props>();

const { t } = useI18n({ useScope: 'local' });
</script>

<i18n lang="json">
{
    "th": { "consult": "ปรึกษาฟรี!" },
    "en": { "consult": "Free Consultation!" }
}
</i18n>
<template>
    <div class="grid grid-cols-1 md:grid-cols-5">
        <ProseImg :src="image" :alt="alt" class="col-span-2" />

        <div class="col-span-3 flex flex-col justify-center items-center p-5">
            <ProseH1 v-if="titleAsTag === 'h1'" class="text-center">
                <slot name="title" mdc-unwrap="p" />
            </ProseH1>
            <ProseH2 v-else size="2xl" class="text-center">
                <slot name="title" mdc-unwrap="p" />
            </ProseH2>

            <ProseP class="text-xl text-center text-primary!">
                <slot name="description" mdc-unwrap="p" />
            </ProseP>

            <div class="mt-5">
                <slot v-if="$slots.default" />
            </div>

            <div class="mt-5">
                <slot name="cta">
                    <LineLink>
                        <UButton>{{ t('consult') }}</UButton>
                    </LineLink>
                </slot>
            </div>
        </div>
    </div>
</template>
