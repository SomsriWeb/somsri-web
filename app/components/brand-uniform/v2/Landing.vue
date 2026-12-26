<script setup lang="ts">
import './fonts.css';
import './landing.css';
import Intro from './Intro.vue';
import ClientLogos from './ClientLogos.vue';
import WorkSamples from './WorkSamples.vue';
import Prices from './Prices.vue';
import FabricTabs from './FabricTabs.vue';
import Make from './Make.vue';
import FactoryAndSteps from './FactoryAndSteps.vue';
import FaqAndContact from './FaqAndContact.vue';
import LineContact from './LineContact.vue';
</script>

<template>
    <div class="brand-uniform-v2">
        <main>
            <Intro />
            <ClientLogos />
            <WorkSamples />
            <Prices />
            <FabricTabs />
            <Make />
            <FactoryAndSteps />
            <FaqAndContact />
        </main>
        <LineContact class="line-float" aria-label="คุยกับฝ่ายขายทาง LINE" target="_blank" rel="noopener noreferrer">
            <Icon name="simple-icons:line" mode="svg" size="28" aria-hidden="true" />
        </LineContact>
    </div>
</template>
