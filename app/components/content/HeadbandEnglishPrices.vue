<script setup lang="ts">
import PriceTable from '~/components/content/PriceTable.vue';
import { headbandFabricWeights, headbandPrices, headbandProductionDays, headbandSizes, headbandTiers } from '~/lib/headbandPricing';

// The shared price table groups by quantity. Each row lists the three fabrics in order.
const groups = headbandSizes.map((size) => ({
    size: `${size.replace('x', ' x ')} cm.`,
    rows: headbandTiers.map((quantity, index) => ({
        qty: `${quantity} +`,
        prices: headbandPrices[size].map((rates) => String(rates[index])),
    })),
}));
</script>

<template>
    <PriceTable
        class="headband-english-prices"
        :columns="['Italy Silk', 'Satin', 'Polyester']"
        :column-subtitles="headbandFabricWeights.map((weight) => weight + ' gsm')"
        :groups="groups"
        :left-notes="[
            `Minimum order for all sizes and fabrics is ${headbandTiers[0]} pieces.`,
            `Production takes ${headbandProductionDays} days.`,
        ]"
        :right-notes="['Prices include full-surface printing.', 'Prices exclude 7% VAT and shipping.']"
    />
</template>

<style scoped>
/* Fit three fabric columns alongside the size and quantity on narrow screens. */
.headband-english-prices {
    --text-3xl: clamp(36px, 3.5vw, 52px);
    --spacing: clamp(3px, 0.4vw, 6px);
}
.headband-english-prices :deep(.leading-none) {
    line-height: 1.2;
}
@media (max-width: 639px) {
    .headband-english-prices {
        width: calc(100% + 36px);
        margin-inline: -18px;
        --text-xs: clamp(15px, 4.6vw, 18px);
        --text-sm: clamp(17px, 5.2vw, 21px);
    }
}
</style>
