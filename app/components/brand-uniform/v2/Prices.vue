<script setup lang="ts">
import PriceTable from './PriceTable.vue';
import ProductGallery from './ProductGallery.vue';
import galleries from './galleries.json';
import products from './products.json';
import tables from './tables.json';
const product = ref(0);
const photo = ref(0);
function selectProduct(id: number) {
    product.value = id;
    photo.value = 0;
}
</script>

<template>
    <!-- ราคาและไซซ์ -->
    <section id="price" style="background: #f1f1f0">
        <div
            style="
                max-width: 1200px;
                margin: 0 auto;
                padding: clamp(60px, 7vw, 92px) 24px;
                box-sizing: border-box;
                display: flex;
                flex-direction: column;
                gap: 36px;
            "
        >
            <div style="display: flex; flex-direction: column; gap: 8px">
                <h2 style="margin: 0; font-size: clamp(28px, 3.1vw, 38px); line-height: 1.3; font-weight: 700"
                    >เลือกสินค้า <span style="white-space: nowrap">แล้วดูราคาและไซซ์ได้เลย</span></h2
                >
                <p style="margin: 0; color: #5c4f54"
                    ><strong style="font-weight: 700; color: #a52241">ขั้นต่ำคิดต่อสีต่อแบบ</strong> มีแบบเฉพาะที่ไม่อยู่ในรายการ ส่ง reference
                    ให้ทีมงานประเมินได้</p
                >
            </div>
            <div role="group" aria-label="เลือกสินค้าที่อยากดูราคา" class="pg">
                <button
                    v-for="item in products"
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
                        <p style="margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #5c4f54"
                            >ราคาคละไซซ์ S–XL สั่งไซซ์ใหญ่ทั้งออเดอร์ราคาปรับตามผ้าที่ใช้ มากกว่า 700 ตัวขอราคาพิเศษได้</p
                        ></div
                    ><div style="flex: 1 1 330px; min-width: 0"
                        ><div class="tt"><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ขนาดเสื้อ (นิ้ว)</h4></div>
                        <div style="overflow-x: auto"><PriceTable :table="tables[1]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #5c4f54">ขนาดจริงอาจคลาดเคลื่อน 1 นิ้ว</p></div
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
                        <p style="margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #5c4f54"
                            >ราคาคละไซซ์ S–XL ค่าปักและค่าสกรีนประเมินจากลาย มากกว่า 700 ตัวขอราคาพิเศษได้</p
                        ></div
                    ><div style="flex: 1 1 330px; min-width: 0"
                        ><div class="tt"><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ขนาดเสื้อ (นิ้ว)</h4></div>
                        <div style="overflow-x: auto"><PriceTable :table="tables[3]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #5c4f54">ขนาดจริงอาจคลาดเคลื่อน 0.5 นิ้ว</p></div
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
                        <p style="margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #5c4f54">ราคาคละไซซ์ S–XL มากกว่า 700 ตัวขอราคาพิเศษได้</p></div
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
                        <p style="margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #5c4f54"
                            >ตารางนี้ไม่ใช่ราคาเสื้อทั้งตัว มากกว่า 700 ตัวขอราคาพิเศษได้</p
                        ></div
                    ></div
                >
            </div>
            <div v-show="product === 4" id="tbl-4" role="region" aria-label="ราคาและไซซ์ กางเกง" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">กางเกง</h3>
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
                            ><span><b>ราคานี้รวม</b> กางเกงทรงผู้ชายหรือทรงมาตรฐาน</span></li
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
                            ><span><b>ยังไม่รวม</b> VAT 7% และของเพิ่มเติม</span></li
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[4]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1.8 1 480px; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อตัว (บาท)</h4
                            ><span>จำนวนที่สั่ง (ตัว)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[6]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #5c4f54">ราคาคละไซซ์ S–XL</p></div
                    ><div style="flex: 1 1 330px; min-width: 0"
                        ><div class="tt"><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ของเพิ่มเติม (บาทต่อตัว)</h4></div>
                        <div class="dh" aria-hidden="true"><span>รายการ</span><span>ราคา</span></div>
                        <dl style="margin: 0"
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">จั๊มขา</dt><dd style="margin: 0; white-space: nowrap">30</dd></div
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">ซิป</dt><dd style="margin: 0; white-space: nowrap">20</dd></div
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">กระดุม</dt><dd style="margin: 0; white-space: nowrap">10</dd></div
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">เชือก</dt><dd style="margin: 0; white-space: nowrap">5</dd></div
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">เพิ่มกระเป๋าหลัง</dt><dd style="margin: 0; white-space: nowrap">5</dd></div
                            ></dl
                        ></div
                    ></div
                >
            </div>
            <div v-show="product === 5" id="tbl-5" role="region" aria-label="ราคาและไซซ์ หมวก" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">หมวก</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 100 ใบ</b></li></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[5]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1 1 100%; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อใบ (บาท)</h4
                            ><span>จำนวนที่สั่ง (ใบ)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[7]!" /></div></div
                ></div>
            </div>
            <div v-show="product === 6" id="tbl-6" role="region" aria-label="ราคาและไซซ์ กระเป๋าผ้า" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">กระเป๋าผ้า</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 100 ใบ</b></li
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
                            ><span><b>ยังไม่รวม</b> VAT 7% และของเพิ่มเติม</span></li
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[6]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1.8 1 480px; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อใบ (บาท)</h4
                            ><span>จำนวนที่สั่ง (ใบ)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[8]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #5c4f54">ปรับขนาดได้ ราคาปรับตามผ้าที่ใช้</p></div
                    ><div style="flex: 1 1 330px; min-width: 0"
                        ><div class="tt"><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ของเพิ่มเติม (บาทต่อใบ)</h4></div>
                        <div class="dh" aria-hidden="true"><span>รายการ</span><span>ราคา</span></div>
                        <dl style="margin: 0"
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">กระดุมแม่เหล็ก 14 มม.</dt><dd style="margin: 0; white-space: nowrap">10</dd></div
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">ซิปกระเป๋า</dt><dd style="margin: 0; white-space: nowrap">15–20</dd></div
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">กระเป๋าเล็กด้านใน</dt><dd style="margin: 0; white-space: nowrap">20</dd></div
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">แผ่นรองก้นกระเป๋า</dt><dd style="margin: 0; white-space: nowrap">30</dd></div
                            ></dl
                        ></div
                    ></div
                >
            </div>
            <div v-show="product === 7" id="tbl-7" role="region" aria-label="ราคาและไซซ์ ผ้ากันเปื้อน" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">ผ้ากันเปื้อน</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 100 ชิ้น</b></li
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
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[7]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1 1 100%; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อชิ้น (บาท)</h4
                            ><span>จำนวนที่สั่ง (ชิ้น)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[9]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #5c4f54">ราคาปรับตามผ้าที่ใช้</p></div
                    ></div
                >
            </div>
            <div v-show="product === 8" id="tbl-8" role="region" aria-label="ราคาและไซซ์ ผ้าห่ม" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">ผ้าห่ม</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 100 ผืน</b></li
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
                            ><span><b>ราคานี้รวม</b> พิมพ์ลายตามจำนวนด้าน</span></li
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[8]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1 1 100%; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อผืน (บาท)</h4
                            ><span>จำนวนที่สั่ง (ผืน)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[10]!" /></div></div
                ></div>
            </div>
            <div v-show="product === 9" id="tbl-9" role="region" aria-label="ราคาและไซซ์ ผ้าโพกหัว" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">ผ้าโพกหัว</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 100 ชิ้น</b></li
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
                            ><span><b>ราคานี้รวม</b> พิมพ์ลายเต็มผืน</span></li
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
                            ><span><b>ยังไม่รวม</b> VAT 7% และค่าจัดส่ง</span></li
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[9]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1 1 100%; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อชิ้น (บาท)</h4
                            ><span>จำนวนที่สั่ง (ชิ้น)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[11]!" /></div>
                        <p style="margin: 18px 0 0; font-size: 16px; line-height: 1.6; color: #5c4f54">ราคาเบื้องต้น ยืนยันราคาจริงในใบเสนอราคา</p></div
                    ></div
                >
            </div>
            <div v-show="product === 10" id="tbl-10" role="region" aria-label="ราคาและไซซ์ หน้ากากผ้า" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">หน้ากากผ้า</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 100 ชิ้น</b></li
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
                            ><span><b>ยังไม่รวม</b> ค่าสกรีนและค่าจัดส่ง</span></li
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[10]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1.8 1 480px; min-width: 0"
                        ><div class="tt"><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อชิ้น (บาท)</h4></div>
                        <div style="overflow-x: auto"><PriceTable :table="tables[12]!" /></div></div
                    ><div style="flex: 1 1 330px; min-width: 0"
                        ><div class="tt"><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ค่าสกรีน (บาท)</h4></div>
                        <div class="dh" aria-hidden="true"><span>รายการ</span><span>ราคา</span></div>
                        <dl style="margin: 0"
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">สีแรก ต่อชิ้น</dt><dd style="margin: 0; white-space: nowrap">10</dd></div
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">สีถัดไป ต่อสีต่อชิ้น</dt><dd style="margin: 0; white-space: nowrap">5</dd></div
                            ><div
                                style="
                                    display: flex;
                                    justify-content: space-between;
                                    gap: 16px;
                                    padding: 13px 14px;
                                    border-bottom: 1px solid #e8e2e4;
                                    font-size: 17px;
                                    line-height: 1.45;
                                "
                                ><dt style="font-weight: 500">ค่าบล็อก ต่อบล็อก (สั่งไม่ถึง 600 ชิ้น)</dt
                                ><dd style="margin: 0; white-space: nowrap">300</dd></div
                            ></dl
                        ></div
                    ></div
                >
            </div>
            <div v-show="product === 11" id="tbl-11" role="region" aria-label="ราคาและไซซ์ แก้วน้ำ" class="pp" style="display: flex">
                <div style="display: flex; flex-direction: column; gap: 10px"
                    ><h3 style="margin: 0; font-size: 28px; line-height: 1.35; font-weight: 700">แก้วน้ำ</h3>
                    <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px 32px"
                        ><li class="pf"><b>ขั้นต่ำ 100 ใบ</b></li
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
                            ><span><b>ราคานี้รวม</b> งานสกรีน</span></li
                        ></ul
                    ></div
                >
                <ProductGallery v-model="photo" :gallery="galleries[11]!" />
                <div style="display: flex; flex-wrap: wrap; align-items: flex-start; gap: 44px 44px"
                    ><div style="flex: 1 1 100%; min-width: 0"
                        ><div class="tt"
                            ><h4 style="margin: 0; font-size: 21px; line-height: 1.4; font-weight: 600">ราคาต่อใบ (บาท)</h4
                            ><span>จำนวนที่สั่ง (ใบ)</span></div
                        >
                        <div style="overflow-x: auto"><PriceTable :table="tables[13]!" /></div></div
                ></div>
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
                ><a
                    class="btn btn-red"
                    href="https://contact.somsritshirt.com/f8583"
                    style="
                        background: #a52241;
                        color: #ffffff;
                        text-decoration: none;
                        font-weight: 600;
                        font-size: 19px;
                        padding: 13px 26px;
                        border-radius: 10px;
                    "
                    >ขอใบเสนอราคาทาง LINE</a
                ></div
            >
            <h3 style="margin: 32px 0 -12px; font-size: 24px; line-height: 1.4; font-weight: 600">ค่าใช้จ่ายอื่นที่ควรรู้ก่อน</h3>
            <dl class="fee">
                <div
                    ><dt>ค่าแกะแพทเทิร์น</dt><dd class="amt"><b>500</b> บาท</dd
                    ><dd>สำหรับแพทเทิร์นเฉพาะของแบรนด์ ถ้าใช้ทรงมาตรฐานหรือทรง Oversize ของโรงงาน เลือกผลิตได้เลย</dd></div
                >
                <div
                    ><dt>ค่าเกลี่ยไซซ์</dt><dd class="amt"><b>150</b> บาทต่อไซซ์</dd><dd>คิดเพิ่มเมื่อทำแพทเทิร์นเฉพาะของแบรนด์</dd></div
                >
                <div
                    ><dt>เสื้อตัวอย่างก่อนสั่งผลิต</dt><dd class="amt"><b>1,000</b> บาทต่อตัวต่อแบบ</dd><dd>นำยอดนี้ไปเป็นส่วนลดเมื่อสั่งผลิตจริงได้</dd></div
                >
            </dl>
        </div>
    </section>
</template>
