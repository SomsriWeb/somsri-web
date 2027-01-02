<script setup lang="ts">
import './landing.css';
import Intro from './Intro.vue';
import ClientLogos from './ClientLogos.vue';
import WorkSamples from './WorkSamples.vue';
import ShirtDesigner from './ShirtDesigner.vue';
import Prices from './Prices.vue';
import FabricTabs from './FabricTabs.vue';
import Make from './Make.vue';
import FactoryAndSteps from './FactoryAndSteps.vue';
import FaqAndContact from './FaqAndContact.vue';
import LineContact from './LineContact.vue';

// Wait for the first intersection check before showing the floating link on a direct #price visit.
const designing = ref(true);
const polo = ref(false);
const designer = ref<InstanceType<typeof ShirtDesigner>>();
const fabrics = ref<HTMLDetailsElement>();
function showFabrics() {
    if (window.location.hash === '#fabric' && fabrics.value) {
        fabrics.value.open = true;
        fabrics.value.scrollIntoView();
    }
}
onMounted(() => {
    showFabrics();
    window.addEventListener('hashchange', showFabrics);
});
onBeforeUnmount(() => window.removeEventListener('hashchange', showFabrics));
</script>

<template>
    <div class="brand-uniform-v2">
        <main>
            <Intro />
            <ClientLogos />
            <WorkSamples />
            <section id="price" aria-labelledby="bu-price-title">
                <div id="design" class="bu-price-inner">
                    <h2 id="bu-price-title">ออกแบบเสื้อ แล้วเห็นราคาทันที</h2>
                    <p>เลือกแค่ผ้ากับจำนวนก็เห็นราคา ส่วนทรง สี และโลโก้ ยังไม่เลือกก็ส่งให้ทีมช่วยแนะนำได้</p>
                    <ShirtDesigner ref="designer" @visible="designing = $event" @product="polo = $event" />
                    <div class="bu-fees">
                        <h3>ค่าใช้จ่ายอื่นที่อาจมี</h3>
                        <div>เสื้อตัวอย่าง <b>1,000 บาท/ตัว/แบบ</b><small>ใช้เป็นส่วนลดเมื่อสั่งผลิตจริง</small></div>
                        <div>แพทเทิร์นเฉพาะ <b>500 บาท</b><small>ใช้ทรงของโรงงาน ไม่ต้องจ่าย</small></div>
                        <div>เกลี่ยไซซ์ <b>150 บาท/ไซซ์</b><small>เฉพาะแพทเทิร์นของแบรนด์คุณ</small></div>
                    </div>
                    <details class="bu-more">
                        <summary>ดูตารางราคาและไซซ์เสื้อ</summary>
                        <Prices :polo="polo" />
                    </details>
                    <details id="fabric" ref="fabrics" class="bu-more">
                        <summary>
                            <span
                                >ผ้าแนะนำสำหรับเสื้อของคุณ
                                <small>สมศรีใช้ซัพพลายเออร์ผ้ารายเดียวกับแบรนด์ระดับโลก มีผ้าให้เลือกถึง <b>36 ชนิด</b></small>
                            </span>
                        </summary>
                        <FabricTabs @select="(fabric, isPolo) => designer?.selectFabric(fabric, isPolo)" />
                    </details>
                </div>
            </section>
            <Make />
            <FactoryAndSteps />
            <FaqAndContact />
        </main>
        <LineContact v-show="!designing" class="line-float" aria-label="คุยกับฝ่ายขายทาง LINE" target="_blank" rel="noopener noreferrer">
            <Icon name="simple-icons:line" mode="svg" size="28" aria-hidden="true" />
        </LineContact>
    </div>
</template>
