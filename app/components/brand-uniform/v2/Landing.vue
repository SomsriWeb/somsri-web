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
    </div>
</template>
