<script setup lang="ts">
import ShirtDesigner from './ShirtDesigner.vue';
import { scrollRow } from './scrollRow';
</script>

<template>
    <!-- ออกแบบเสื้อ และตัวอย่างงานสกรีน งานปัก -->
    <section id="make" style="background: #f1f1f0"
        ><div
            style="
                max-width: 1200px;
                margin: 0 auto;
                padding: clamp(60px, 7vw, 92px) 24px;
                box-sizing: border-box;
                display: flex;
                flex-direction: column;
                gap: 84px;
            "
        >
            <ShirtDesigner />
            <div style="display: flex; flex-direction: column; gap: 32px">
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px">
                    <h2 style="margin: 0; font-size: clamp(26px, 2.9vw, 36px); line-height: 1.3; font-weight: 700">ตัวอย่างงานสกรีนและงานปัก</h2>
                    <div style="display: flex; gap: 10px; flex: none">
                        <button type="button" class="arw" data-slide="-1" aria-controls="techs" aria-label="ดูเทคนิคก่อนหน้า" @click="scrollRow('techs', -1)"
                            ><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4">
                                <path d="M13 4l-6 6 6 6"/></svg
                        ></button>
                        <button type="button" class="arw" data-slide="1" aria-controls="techs" aria-label="ดูเทคนิคถัดไป" @click="scrollRow('techs', 1)"
                            ><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4">
                                <path d="M7 4l6 6-6 6"/></svg
                        ></button>
                    </div>
                </div>
                <div id="techs" class="row" tabindex="0" role="region" aria-label="ตัวอย่างงานสกรีนและงานปัก 19 แบบ">
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-01.jpg"
                            alt="ลายสุนัขหลายตัวหลากสีบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">รีดร้อน DTF</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-02.jpg"
                            alt="ลายสุนัขปักด้ายขาวบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปักธรรมดา</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-03.jpg"
                            alt="ตัวอักษรฟอยล์สีเงินบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนฟอยล์</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-04.jpg"
                            alt="ตัวอักษรผ้าสีส้มเย็บบนผ้าขาว"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปักแอปพลิเก้</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-05.jpg"
                            alt="ภาพใบหน้าสีทองบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน DTG</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-06.jpg"
                            alt="ตัวอักษรสีขาวหนานูนบนผ้ากรมท่า"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนไฮเดน</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-07.jpg"
                            alt="ตัวอักษรลายมือปักนูนสีดำบนผ้าขาว"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปักนูน</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-08.jpg"
                            alt="ลายวงรีสีแดงบนผ้าน้ำเงินลายทาง"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">พิมพ์ Sublimation</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-09.jpg"
                            alt="ตัวอักษรไล่สีฟ้าขาวบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนไล่สี</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-10.jpg"
                            alt="แพตช์ปักรูปอะโวคาโดบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปักแพตช์</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-11.jpg"
                            alt="ตัวอักษรกราฟฟิตีสีเทาบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนธรรมดา</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-12.jpg"
                            alt="ภาพกลุ่มคนโทนชมพูบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน CMYK</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-13.jpg"
                            alt="อาร์มปักแถบสีฟ้าบนพื้นดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปักอาร์ม</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-14.jpg"
                            alt="ตัวอักษรโฮโลแกรมบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนโฮโลแกรม</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-15.jpg"
                            alt="ภาพบุคคลขาวดำบนเสื้อดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนฮาฟโทน</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-16.jpg"
                            alt="ตราวงกลมหลากสีบนเสื้อโปโลดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปักทรานเฟอร์</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-17.jpg"
                            alt="ลายนักมวยสีทองกากเพชร"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนกากเพชร</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-18.jpg"
                            alt="ตัวอักษรสีส้มบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนสีสะท้อนแสง</figcaption></figure
                    >
                    <figure class="smp" style="margin: 0"
                        ><img
                            src="/brand-uniform-v2/images/technique-19.jpg"
                            alt="ตัวอักษรสีขาวบนผ้าดำ"
                            loading="lazy"
                            style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                        ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนสีเรืองแสง</figcaption></figure
                    >
                </div>
            </div>
        </div>
    </section>
</template>
