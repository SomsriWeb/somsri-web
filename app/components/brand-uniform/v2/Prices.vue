<script setup lang="ts">
import PriceTable from './PriceTable.vue';
import ProductGallery from './ProductGallery.vue';
import LineContact from './LineContact.vue';
import galleries from './galleries.json';
import products from './products.json';
import tables from './tables.json';

// Select by ID so reordering the catalog does not change the available shirt types.
const shirtIds = new Set([0, 1, 2, 3, 12, 13, 14]);
const shirts = products.filter(({ id }) => shirtIds.has(id));
const props = defineProps<{ polo: boolean }>();
const product = ref(props.polo ? 1 : 0);
watch(() => props.polo, (polo) => selectProduct(polo ? 1 : 0));
const photo = ref(0);
function selectProduct(id: number) {
    product.value = id;
    photo.value = 0;
}
</script>

<template>
    <!-- ราคาและไซซ์ -->
    <section class="shirt-prices">
        <div class="shirt-list">
            <div class="shirt-heading">
                <h2>เลือกประเภทเสื้อ</h2>
                <p><strong>ขั้นต่ำต่อสีต่อแบบ</strong> หากมีแบบเฉพาะ ส่งรูปให้ทีมงานประเมินได้</p>
            </div>
            <div role="group" aria-label="เลือกประเภทเสื้อ" class="pg">
                <button
                    v-for="item in shirts"
                    :key="item.id"
                    type="button"
                    class="pk"
                    :data-product="item.id"
                    :aria-pressed="product === item.id"
                    :aria-controls="'tbl-' + item.id"
                    @click="selectProduct(item.id)"
                    ><img :src="item.src" alt="" loading="lazy" ><span
                        >{{ item.name }}<span class="mq">{{ item.minimum }}</span></span
                    ></button
                >
            </div>
            <div v-show="product === 0" id="tbl-0" role="region" aria-label="ราคาและไซซ์ เสื้อยืด" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">เสื้อยืด</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 150 ตัว</b></li
                        ><li class="pf"
                            ><svg
                                aria-hidden="true"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="#A52241"
                                stroke-width="2.4"
                                style="flex: none; margin-top: 4px"
                            >
                                <path d="M4 10.500l4 4 8-9"/></svg
                            ><span><b>ราคานี้รวม</b> สกรีน 1 สี 1 จุด</span></li
                        ><li class="pf"
                            ><svg
                                aria-hidden="true"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="#5C4F54"
                                stroke-width="2.4"
                                style="flex: none; margin-top: 4px"
                            >
                                <path d="M5 5l10 10M15 5L5 15"/></svg
                            ><span><b>ยังไม่รวม</b> VAT 7%</span></li
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[0]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1.8 1 480px; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อตัว (บาท)</h4
                            ><span>จำนวนที่สั่ง (ตัว)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[0]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 19px; line-height: 1.3; color: #5c4f54"
                            >ราคาคละไซซ์ S–XL สั่งไซซ์ใหญ่ทั้งออเดอร์ราคาปรับตามผ้าที่ใช้ มากกว่า 700 ตัวขอราคาพิเศษได้</p
                        ></div
                    ><div style="flex: 1 1 330px; min-width: 0"
                        ><div class="tt"><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ขนาดเสื้อ (นิ้ว)</h4></div>
                        <div style="overflow-x: auto"><PriceTable :table="tables[1]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 19px; line-height: 1.3; color: #5c4f54">ขนาดจริงอาจคลาดเคลื่อน 1 นิ้ว</p></div
                    ></div
                >
            </div>
            <div v-show="product === 1" id="tbl-1" role="region" aria-label="ราคาและไซซ์ เสื้อโปโล" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">เสื้อโปโล</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 100 ตัว</b></li
                        ><li class="pf"
                            ><svg
                                aria-hidden="true"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="#A52241"
                                stroke-width="2.4"
                                style="flex: none; margin-top: 4px"
                            >
                                <path d="M4 10.500l4 4 8-9"/></svg
                            ><span><b>ราคานี้รวม</b> ตัวเสื้อเปล่า</span></li
                        ><li class="pf"
                            ><svg
                                aria-hidden="true"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="#5C4F54"
                                stroke-width="2.4"
                                style="flex: none; margin-top: 4px"
                            >
                                <path d="M5 5l10 10M15 5L5 15"/></svg
                            ><span><b>ยังไม่รวม</b> งานปัก งานสกรีน และ VAT 7%</span></li
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[1]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1.8 1 480px; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อตัว (บาท)</h4
                            ><span>จำนวนที่สั่ง (ตัว)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[2]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 19px; line-height: 1.3; color: #5c4f54"
                            >ราคาคละไซซ์ S–XL ค่าปักและค่าสกรีนประเมินจากลาย มากกว่า 700 ตัวขอราคาพิเศษได้</p
                        ></div
                    ><div style="flex: 1 1 330px; min-width: 0"
                        ><div class="tt"><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ขนาดเสื้อ (นิ้ว)</h4></div>
                        <div style="overflow-x: auto"><PriceTable :table="tables[3]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 19px; line-height: 1.3; color: #5c4f54">ขนาดจริงอาจคลาดเคลื่อน 0.5 นิ้ว</p></div
                    ></div
                >
            </div>
            <div v-show="product === 2" id="tbl-2" role="region" aria-label="ราคาและไซซ์ เสื้อกีฬา" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">เสื้อกีฬา</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 150 ตัว</b></li
                        ><li class="pf"
                            ><svg
                                aria-hidden="true"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="#A52241"
                                stroke-width="2.4"
                                style="flex: none; margin-top: 4px"
                            >
                                <path d="M4 10.500l4 4 8-9"/></svg
                            ><span><b>ราคานี้รวม</b> สกรีน 1 สี 1 จุด</span></li
                        ><li class="pf"
                            ><svg
                                aria-hidden="true"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="#5C4F54"
                                stroke-width="2.4"
                                style="flex: none; margin-top: 4px"
                            >
                                <path d="M5 5l10 10M15 5L5 15"/></svg
                            ><span><b>ยังไม่รวม</b> VAT 7%</span></li
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[2]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1 1 100%; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อตัว (บาท)</h4
                            ><span>จำนวนที่สั่ง (ตัว)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[4]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 19px; line-height: 1.3; color: #5c4f54">ราคาคละไซซ์ S–XL มากกว่า 700 ตัวขอราคาพิเศษได้</p></div
                    ></div
                >
            </div>
            <div v-show="product === 3" id="tbl-3" role="region" aria-label="ราคาและไซซ์ เสื้อ Jersey" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">เสื้อ Jersey</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 100 ตัว</b></li
                        ><li class="pf"
                            ><svg
                                aria-hidden="true"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="#A52241"
                                stroke-width="2.4"
                                style="flex: none; margin-top: 4px"
                            >
                                <path d="M4 10.500l4 4 8-9"/></svg
                            ><span><b>ราคานี้รวม</b> ค่าพิมพ์ Sublimation และ VAT 7% ของค่าพิมพ์</span></li
                        ><li class="pf"
                            ><svg
                                aria-hidden="true"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="#5C4F54"
                                stroke-width="2.4"
                                style="flex: none; margin-top: 4px"
                            >
                                <path d="M5 5l10 10M15 5L5 15"/></svg
                            ><span><b>ยังไม่รวม</b> ตัวเสื้อ ต้องบวกกับราคาเสื้อยืด</span></li
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[3]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1 1 100%; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ค่าพิมพ์ที่บวกเพิ่มต่อตัว (บาท)</h4
                            ><span>จำนวนที่สั่ง (ตัว)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[5]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 19px; line-height: 1.3; color: #5c4f54"
                            >ตารางนี้ไม่ใช่ราคาเสื้อทั้งตัว มากกว่า 700 ตัวขอราคาพิเศษได้</p
                        ></div
                    ></div
                >
            </div>
            <div v-show="product === 12" id="tbl-12" role="region" aria-label="เสื้อเชิ้ต" class="pp" style="display: flex">
                <div style="display: flex; flex-wrap: wrap; gap: 24px 36px; align-items: center"
                    ><div style="flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 10px"
                        ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">เสื้อเชิ้ต</h3
                        ><p class="mn" style="margin: 0">ขั้นต่ำ 100 ตัว</p
                        ><p style="margin: 0; max-width: 520px">เหมาะกับแบรนด์ Classic และ Smart Casual ปรับปก แขน กระดุม และงานปักได้</p
                        ><p style="margin: 0; color: #5c4f54">ส่งแบบหรือ reference มาขอใบเสนอราคาได้</p></div
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[12]!" />
            </div>
            <div v-show="product === 13" id="tbl-13" role="region" aria-label="เสื้อสเวตเตอร์" class="pp" style="display: flex">
                <div style="display: flex; flex-wrap: wrap; gap: 24px 36px; align-items: center"
                    ><div style="flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 10px"
                        ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">เสื้อสเวตเตอร์</h3
                        ><p class="mn" style="margin: 0">ขั้นต่ำ 100 ตัว</p
                        ><p style="margin: 0; max-width: 520px">เหมาะกับแบรนด์ Streetwear, Minimal และ Casual เลือกเนื้อผ้า สี และรายละเอียดการตกแต่งได้</p
                        ><p style="margin: 0; color: #5c4f54">ส่งแบบหรือ reference มาขอใบเสนอราคาได้</p></div
                    ></div
                >
            </div>
            <div v-show="product === 14" id="tbl-14" role="region" aria-label="เสื้อเชิ้ตฮาวาย" class="pp" style="display: flex">
                <div style="display: flex; flex-wrap: wrap; gap: 24px 36px; align-items: center"
                    ><div style="flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 10px"
                        ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">เสื้อเชิ้ตฮาวาย</h3
                        ><p class="mn" style="margin: 0">ขั้นต่ำ 100 ตัว</p
                        ><p style="margin: 0; color: #5c4f54">ส่งแบบหรือ reference มาขอใบเสนอราคาได้</p></div
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[13]!" />
            </div>
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px 28px"
                ><LineContact
                    class="btn btn-red"
                    style="
                        background: #a52241;
                        color: #ffffff;
                        text-decoration: none;
                        font-weight: 600;
                        font-size: 19px;
                        padding: 13px 26px;
                        border-radius: 10px;
                    "
                    >ขอใบเสนอราคาทาง LINE</LineContact
                ></div
            >
        </div>
    </section>
</template>

<style scoped>
.shirt-list {
    display: flex;
    flex-direction: column;
    gap: 22px;
    padding: 6px 0 28px;
}
.shirt-list h2 {
    margin: 0;
    font-size: clamp(28px, 2.5vw, 34px);
    line-height: 1.15;
}
.shirt-heading p {
    margin: 6px 0 0;
    color: #5c4f54;
    font-size: 21px;
}
.shirt-heading strong {
    color: #a52241;
}
.shirt-prices .pg {
    --gap: 12px;
    display: flex;
    flex-wrap: wrap;
    gap: var(--gap);
}
.shirt-prices .pk {
    box-sizing: border-box;
    flex: 0 0 calc((100% - 6 * var(--gap)) / 7);
    font-size: clamp(19px, 1.8vw, 23px);
    font-weight: 700;
    line-height: 1.1;
    padding: 9px 2px;
}
.shirt-prices .mq {
    font-size: 17px;
}
.shirt-prices :deep(.pt) {
    font-size: 20px;
}
@media (max-width: 880px) {
    .shirt-prices .pg {
        --gap: clamp(5px, 1.8vw, 12px);
    }
    .shirt-prices .pk {
        flex-basis: calc((100% - 3 * var(--gap)) / 4);
        font-size: clamp(16px, 4.6vw, 21px);
    }
    .shirt-prices .mq {
        font-size: clamp(14px, 4vw, 17px);
        padding: 1px 4px;
    }
}
@media (max-width: 579px) {
    .shirt-prices .pp {
        padding: 18px 12px 22px;
        gap: 22px;
    }
    .shirt-prices :deep(.pt) {
        font-size: 18px;
    }
}
</style>
