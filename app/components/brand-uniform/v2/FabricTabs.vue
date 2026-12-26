<script setup lang="ts">
import tabs from './fabrics.json';
const tab = ref(0);
</script>

<template>
    <section id="fabric" style="max-width: 1200px; margin: 0 auto; padding: clamp(60px, 7vw, 92px) 24px; box-sizing: border-box; display: flex; flex-direction: column; gap: 40px">
        <div style="display: flex; flex-direction: column; gap: 10px">
            <h2 style="margin: 0; font-size: clamp(28px, 3.1vw, 38px); line-height: 1.3; font-weight: 700">ผ้า 36 ชนิด <span style="white-space: nowrap">เลือกตามงานที่จะใช้</span></h2>
            <p style="margin: 0; color: #5c4f54">เสื้อของคุณจะเอาไปใช้แบบไหน กดเลือกเพื่อดูผ้าที่เหมาะ</p>
        </div>
        <div role="group" aria-label="เลือกผ้าตามการใช้งาน" style="display: flex; flex-wrap: wrap; gap: 10px">
            <button
                v-for="(group, index) in tabs"
                :key="group.label"
                type="button"
                :data-fabric="index"
                :aria-pressed="tab === index"
                :aria-controls="'fab-' + index"
                class="fabric-choice"
                @click="tab = index"
                >{{ group.label }} <span style="font-weight: 400">{{ group.count }}</span></button
            >
        </div>
        <ul
            v-for="(group, index) in tabs"
            v-show="tab === index"
            :id="'fab-' + index"
            :key="group.label"
            style="display: grid; margin: 0; padding: 0; list-style: none; grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr)); gap: 44px 32px; align-items: start"
        >
            <li v-for="fabric in group.fabrics" :key="fabric.name" class="fcard">
                <img :src="fabric.src" :alt="fabric.alt" loading="lazy" class="fimg" style="object-fit: cover; border-radius: 10px; display: block; flex: none" >
                <div style="min-width: 0; flex: 1">
                    <h3 style="margin: 0; font-size: 20px; line-height: 1.35; font-weight: 600">{{ fabric.name }}</h3>
                    <p v-if="fabric.weights.length" style="margin: 2px 0 0; font-size: 16px; font-weight: 600; color: #a52241"
                        ><template v-for="(weight, i) in fabric.weights" :key="weight"
                            >{{ i ? ' · ' : '' }}<span style="white-space: nowrap">{{ weight }}</span></template
                        ></p
                    >
                    <p style="margin: 4px 0 0; font-size: 17px; line-height: 1.5"
                        >ทำ<template v-for="(use, i) in fabric.uses" :key="use"
                            >{{ i ? ' ' : '' }}<span style="white-space: nowrap">{{ use }}</span></template
                        ></p
                    >
                    <p style="margin: 2px 0 0; font-size: 16px; line-height: 1.5; color: #5c4f54"
                        ><template v-for="(feature, i) in fabric.features" :key="feature"
                            >{{ i ? ' ' : '' }}<span style="white-space: nowrap">{{ feature }}</span></template
                        ></p
                    >
                    <details v-if="fabric.colors.length" class="col">
                        <summary :aria-label="'ดูสีทั้งหมด ' + fabric.colors.length + ' สี'" style="cursor: pointer; min-height: 44px; display: flex; align-items: center; gap: 5px">
                            <i v-for="(hex, i) in fabric.samples" :key="i" :style="{ background: hex }"/>
                            <span style="margin-left: 5px; font-size: 16px; font-weight: 600; color: #a52241; white-space: nowrap">{{ fabric.colors.length }} สี</span>
                        </summary>
                        <div aria-hidden="true" style="display: flex; flex-wrap: wrap; gap: 6px; padding: 4px 0 8px"
                            ><i v-for="(hex, i) in fabric.colors" :key="i" :style="{ background: hex }"/></div>
                    </details>
                </div>
            </li>
        </ul>
        <p style="margin: 0; font-size: 16px; color: #5c4f54">กดที่จุดสีเพื่อดูสีทั้งหมด สีบนหน้าจออาจต่างจากผ้าจริง</p>
    </section>
</template>
