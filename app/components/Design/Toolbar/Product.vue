<script setup lang="ts">
import { products, fabrics, productStyle, ProductTypeKey, type FabricKey } from '@/lib/design/variable';
import { productNames, fabricNames, styleNames } from '~/lib/design/englishLabels';
import type { DesignData, ProductStyle } from '@/types/design';
import type { SelectOption } from '~/types/global';

// PROPS
interface Props {
    design: DesignData;
}
const props = defineProps<Props>();
const { design } = toRefs(props);

// EMIT
type Emit = {
    initCanvas: [];
};
const emit = defineEmits<Emit>();

// MODEL
const open = defineModel<boolean>('open', { required: true, default: false });

// VARIABLE
const activeStyleClass = 'bg-primary-500/10 border-primary-500';
const nonActiveStyleClass = 'bg-stone-200 border-stone-500';
const subComponentMenuState = ref<boolean>(false);
// const activeSubComponentMenuKey = ref<string>('');

// COMPUTED
const { t, locale } = useI18n({ useScope: 'local' });
const productOptions = computed<SelectOption[]>(() => locale.value === 'en' ? products.map(item => ({ ...item, label: productNames[item.value as ProductTypeKey] })) : products);
const fabricOptions = computed<SelectOption[]>(() => {
    const options = fabrics[design.value.type] || [];
    return locale.value === 'en' ? options.map(item => ({ ...item, label: fabricNames[item.value as FabricKey] })) : options;
});
const styleOptions = computed<ProductStyle[]>(() => {
    const options = productStyle[design.value.type];
    return locale.value === 'en' ? options.map(item => ({ ...item, label: styleNames[item.value] ?? item.label })) : options;
});
const isPolo = computed<boolean>(() => design.value.type === ProductTypeKey.POLO);
const isApron = computed<boolean>(() => design.value.type === ProductTypeKey.APRON);
// const activeSubComponentMetadata = computed<{ label: string; value: PoloComponent } | undefined>(() => poloComponentLabel.find((item) => item.value === activeSubComponentMenuKey.value));

// FUNCTIONMAKE
function setToProductDefault() {
    emit('initCanvas');
}

function selectStyle(style: string) {
    design.value.style = style;
}
</script>

<i18n lang="json">
{
    "th": {
        "product": "ตั้งค่าสินค้า",
        "type": "ประเภทสินค้า",
        "fabric": "ประเภทเนื้อผ้า",
        "style": "ลักษณะสินค้า",
        "close": "ปิด"
    },
    "en": {
        "product": "Product settings",
        "type": "Product type",
        "fabric": "Fabric",
        "style": "Style",
        "close": "Close"
    }
}
</i18n>

<template>
    <div :class="{ 'max-sm:!max-w-[calc(100vw-3rem)] overflow-auto': locale === 'en' }" class="w-screen h-[90vh] max-w-56 max-h-[22rem] bg-stone-100 rounded-lg p-3 shadow-lg space-y-3 overflow-auto">
        <div class="flex justify-between items-center gap-3">
            <ProseH2>{{ t('product') }}</ProseH2>
            <UButton size="sm" type="button" :aria-label="t('close')" icon="i-material-symbols-close-rounded" color="error" variant="ghost" class="!min-w-fit" @click="open = false" />
        </div>

        <template v-if="!subComponentMenuState">
            <UFormField :label="t('type')">
                <USelectMenu v-model="design.type" class="w-full" :items="productOptions" value-key="value" @change="setToProductDefault()" />
            </UFormField>

            <UFormField :label="t('fabric')">
                <USelectMenu v-model="design.fabric" class="w-full" :items="fabricOptions" value-key="value" />
            </UFormField>

            <!-- <div v-if="isPolo">
                <label class="font-medium">ส่วนประกอบสินค้า</label>
                <div class="space-y-3">
                    <UButton v-for="comp in poloComponentLabel" :key="'component-' + comp.value" class="justify-between w-full text-md" color="gray" @click="openSubComponentMenu(comp.value)">
                        <p class="font-medium">{{ comp.label }}</p>
                        <Icon name="material-symbols:chevron-right-rounded" size="1.5rem" class="text-neutral-500" />
                    </UButton>
                </div>
            </div> -->

            <div v-if="!isApron && !isPolo">
                <label class="font-medium">{{ t('style') }}</label>

                <UCarousel v-slot="{ item }" :items="styleOptions" :ui="{ container: 'flex gap-3' }" class="rounded-lg overflow-hidden">
                    <button
                        class="flex flex-col justify-center items-center border-2 p-3 rounded-xl"
                        :class="[design.style === item.value ? activeStyleClass : nonActiveStyleClass]"
                        @click="selectStyle(item.value)"
                    >
                        <p class="font-medium text-primary-500">
                            {{ item.label }}
                        </p>
                        <img class="w-[4rem] h-[4rem] rounded-xl" :src="item.imgUrl" :alt="item.label" />
                    </button>
                </UCarousel>
            </div>
        </template>
    </div>
</template>
