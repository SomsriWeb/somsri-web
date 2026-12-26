<script setup lang="ts">
import { scrollRow } from './scrollRow';
</script>

<template>
    <!-- 5 ปัญหา -->
    <section id="care" style="background: #f1f1f0">
        <div class="sec care2">
            <h2 style="margin: 0; font-size: clamp(28px, 3.1vw, 38px); line-height: 1.3; font-weight: 700"
                >5 ปัญหา<br ><span style="white-space: nowrap">ที่คนสั่งผลิตเสื้อเจอ</span><br ><span style="white-space: nowrap; color: #a52241"
                    >สมศรีดูแลให้แบบนี้</span
                ></h2
            >
            <ul class="cl">
                <li
                    ><span class="cic"
                        ><svg
                            aria-hidden="true"
                            width="26"
                            height="26"
                            viewBox="0 0 48 48"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="3.4"
                            stroke-linejoin="round"
                            stroke-linecap="round"
                            style="flex: none"
                        >
                            <path d="M6 9h36v26H22l-9 8v-8H6z"/>
                            <path d="M15 18h18M15 26h12"/></svg></span
                    ><p>ไม่รู้จะปรึกษาใคร</p><h3>ช่วยเลือกผ้า และส่งผ้าจริงให้จับ</h3></li
                >
                <li
                    ><span class="cic"
                        ><svg
                            aria-hidden="true"
                            width="26"
                            height="26"
                            viewBox="0 0 48 48"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="3.4"
                            stroke-linejoin="round"
                            stroke-linecap="round"
                            style="flex: none"
                        >
                            <path d="M8 40l3-11L33 7l8 8-22 22z"/>
                            <path d="M28 12l8 8M8 40l11-3"/></svg></span
                    ><p>ออกแบบไม่เป็น</p><h3>ทีม Artwork จัดแบบให้ฟรี</h3></li
                >
                <li
                    ><span class="cic"
                        ><svg
                            aria-hidden="true"
                            width="26"
                            height="26"
                            viewBox="0 0 48 48"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="3.4"
                            stroke-linejoin="round"
                            stroke-linecap="round"
                            style="flex: none"
                        >
                            <path d="M17 6L5 13l4 10 6-3v22h18V20l6 3 4-10-12-7c-2 4-12 4-14 0z"/>
                            <path d="M18.500 30l4 4 7.500-8"/></svg></span
                    ><p>กลัวของไม่ตรงปก</p><h3>เห็นตัวอย่างก่อนผลิตจริง</h3></li
                >
                <li
                    ><span class="cic"
                        ><svg
                            aria-hidden="true"
                            width="26"
                            height="26"
                            viewBox="0 0 48 48"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="3.4"
                            stroke-linejoin="round"
                            stroke-linecap="round"
                            style="flex: none"
                        >
                            <circle cx="24" cy="24" r="18"/>
                            <path d="M24 13v11l8 5"/></svg></span
                    ><p>ไม่รู้ว่างานถึงไหน</p><h3>เช็กสถานะได้แบบ real-time</h3></li
                >
                <li
                    ><span class="cic"
                        ><svg
                            aria-hidden="true"
                            width="26"
                            height="26"
                            viewBox="0 0 48 48"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="3.4"
                            stroke-linejoin="round"
                            stroke-linecap="round"
                            style="flex: none"
                        >
                            <path d="M24 4l17 6v13c0 11-7 17-17 21C14 40 7 34 7 23V10z"/>
                            <path d="M16 24l6 6 11-12"/></svg></span
                    ><p>มีปัญหาแล้วโดนลอยแพ</p><h3>รับประกันงานผลิต 90 วัน</h3></li
                >
            </ul>
        </div>
    </section>

    <!-- ตัวอย่างสินค้าจริง และรีวิว -->
    <section
        id="works"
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
        <div style="display: flex; flex-direction: column; gap: 32px">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px">
                <h2 style="margin: 0; font-size: clamp(28px, 3.1vw, 38px); line-height: 1.3; font-weight: 700"
                    >ตัวอย่างสินค้าจริง<span style="white-space: nowrap">ที่ผลิตให้ลูกค้า</span></h2
                >
                <div style="display: flex; gap: 10px; flex: none">
                    <button type="button" class="arw" data-slide="-1" aria-controls="samples" aria-label="ดูสินค้าก่อนหน้า" @click="scrollRow('samples', -1)"
                        ><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4">
                            <path d="M13 4l-6 6 6 6"/></svg
                    ></button>
                    <button type="button" class="arw" data-slide="1" aria-controls="samples" aria-label="ดูสินค้าถัดไป" @click="scrollRow('samples', 1)"
                        ><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4">
                            <path d="M7 4l6 6-6 6"/></svg
                    ></button>
                </div>
            </div>
            <div id="samples" class="row" tabindex="0" role="region" aria-label="ตัวอย่างสินค้าจริง 27 ชิ้น">
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-01.jpg"
                        alt="เสื้อยืดสีดำ พิมพ์ลายด้านหลัง"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">รีดร้อน DTF</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-02.jpg"
                        alt="เสื้อโปโลพิมพ์ลายสายฟ้าทั้งตัว"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">พิมพ์ sublimation</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-03.jpg"
                        alt="เสื้อยืดสีม่วง สกรีนภาพบุคคล"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนฮาฟโทน</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-04.jpg"
                        alt="งานปักตัวอักษรนูนสีน้ำเงินบนผ้าขาว"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปักนูน</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-05.jpg"
                        alt="ลายพระอาทิตย์ตกไล่สีส้มเหลือง"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนไล่สี</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-06.jpg"
                        alt="ลายการ์ตูนหลากสีบนผ้าสีครีม"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน DTG</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-07.jpg"
                        alt="เสื้อสเวตเตอร์สีเขียว ปักลายที่อก"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปักธรรมดา</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-08.jpg"
                        alt="เสื้อครอปสีขาว ลายดอกเดซี่"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน DTF</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-09.jpg"
                        alt="ตัวอักษรสีขาวนูนบนผ้าสีดำ"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนไฮเดน</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-10.jpg"
                        alt="กระเป๋าผ้าสีแดงและสีดำ สกรีนลายตัวอักษร"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-11.jpg"
                        alt="เสื้อยืดสีดำ สกรีนลายการ์ตูนพระจันทร์"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-12.jpg"
                        alt="งานปักแอปพลิเก้ตัวอักษรบนผ้าขาว"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปักแอปพลิเก้</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-13.jpg"
                        alt="เสื้อยืดสีดำ ลายไพ่หลากสี"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">รีดร้อน DTF</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-14.jpg"
                        alt="เสื้อโปโลสีส้ม ปักโลโก้ที่อก"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปัก</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-15.jpg"
                        alt="ลายตัวอักษรสีชมพูบนเสื้อสีดำ"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน CMYK</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-16.jpg"
                        alt="เสื้อสีดำและสีขาว สกรีนลายวงกลม"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-17.jpg"
                        alt="ลายรถและก้อนเมฆบนเสื้อสีดำ"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนงานเม็ด</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-18.jpg"
                        alt="ตัวอักษรสีชมพูพีชบนเสื้อสีดำ"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-19.jpg"
                        alt="ตัวอักษรฟอยล์สีเงินบนผ้าสีดำ"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนฟอยล์</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-20.jpg"
                        alt="หน้ากากผ้าสีขาว สกรีนลายแมว"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-21.jpg"
                        alt="เสื้อโปโลสีขาวปกน้ำเงิน ปักโลโก้ที่อก"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปักทรานเฟอร์</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-22.jpg"
                        alt="ลายโครงกระดูกและตัวอักษรสีชมพู"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน DTF</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-23.jpg"
                        alt="เสื้อยืดสีครีม สกรีนลายด้านหลัง"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีนสียาง</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-24.jpg"
                        alt="เสื้อยืดสีกรมท่า ลายนกอินทรี"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">ปัก</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-25.jpg"
                        alt="เสื้อยืดสีดำ ลายตัวอักษรไล่สี"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">รีดร้อน DTF</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-26.jpg"
                        alt="เสื้อยืดสีขาว สกรีนโลโก้แดงที่อก"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน</figcaption></figure
                >
                <figure class="smp" style="margin: 0"
                    ><img
                        src="/brand-uniform-v2/images/sample-27.jpg"
                        alt="เสื้อยืดสีขาว สกรีนโลโก้ดำที่อก"
                        loading="lazy"
                        style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; display: block"
                    ><figcaption style="padding: 10px 2px 0; font-size: 18px; font-weight: 600; line-height: 1.45">สกรีน</figcaption></figure
                >
            </div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 32px">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px">
                <h3 style="margin: 0; font-size: clamp(24px, 2.4vw, 30px); line-height: 1.4; font-weight: 600">รีวิวจากลูกค้าบน Facebook</h3>
                <div style="display: flex; gap: 10px; flex: none">
                    <button type="button" class="arw" data-slide="-1" aria-controls="reviews" aria-label="ดูรีวิวก่อนหน้า" @click="scrollRow('reviews', -1)"
                        ><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4">
                            <path d="M13 4l-6 6 6 6"/></svg
                    ></button>
                    <button type="button" class="arw" data-slide="1" aria-controls="reviews" aria-label="ดูรีวิวถัดไป" @click="scrollRow('reviews', 1)"
                        ><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4">
                            <path d="M7 4l6 6-6 6"/></svg
                    ></button>
                </div>
            </div>
            <div id="reviews" class="row" tabindex="0" role="region" aria-label="รีวิวจากลูกค้า 7 รีวิว">
                <figure class="rv" style="margin: 0; background: #f1f1f0; border-radius: 12px; padding: 22px; box-sizing: border-box">
                    <figcaption style="display: flex; align-items: center; gap: 12px"
                        ><img
                            src="/brand-uniform-v2/images/review-01-avatar.png"
                            alt=""
                            style="width: 46px; height: 46px; object-fit: cover; border-radius: 50%; display: block; flex: none"
                        ><span style="line-height: 1.4"
                            ><strong style="display: block; font-weight: 600">ทิวัตถ์ จิโนหงษา</strong
                            ><span style="font-size: 16px; color: #5c4f54">13 พฤษภาคม 2021</span></span
                        ></figcaption
                    >
                    <blockquote style="margin: 14px 0 0; font-size: 18px; line-height: 1.65"
                        >สั่งเสื้อไปเที่ยวกับแก็งเพื่อนประมาน 30 ตัว เรื่องเสื้อลายสกรีนโอเครเลยค้าบบ ระยะเวลาโอเคร คุยงานกับแอดมินดีเยี่ยมเลย
                        แอดมินจะค่อยบอกว่าส่วนไหนสามารถทำได้-ทำไม่ได้ ให้คำปรึกษาเกี่ยวกับงานของเราอย่างละเอียด เหมาะกับการเปิดแบรนด์เสื้อผ้ามากก
                        ไว้จะมาแอบเปิดแบรนด์เสื้อผ้ากับที่สมศรีน้าค้าบ😆</blockquote
                    >
                </figure>
                <figure class="rv" style="margin: 0; background: #f1f1f0; border-radius: 12px; padding: 22px; box-sizing: border-box">
                    <figcaption style="display: flex; align-items: center; gap: 12px"
                        ><img
                            src="/brand-uniform-v2/images/review-02-avatar.png"
                            alt=""
                            style="width: 46px; height: 46px; object-fit: cover; border-radius: 50%; display: block; flex: none"
                        ><span style="line-height: 1.4"
                            ><strong style="display: block; font-weight: 600">Pinpech Saramee</strong
                            ><span style="font-size: 16px; color: #5c4f54">20 กุมภาพันธ์</span></span
                        ></figcaption
                    >
                    <blockquote style="margin: 14px 0 0; font-size: 18px; line-height: 1.65"
                        >ให้คำแนะนำดี บริการดี โดยเฉพาะ QC ตรวจงานละเอียดดี งานไม่ค่อยมีผิดพลาด ผลิตออกมาเหมือนภาพที่คิดไว้ในหัวเลย
                        มีส่งตัวอย่างงานติดตามให้ตลอด</blockquote
                    >
                </figure>
                <figure class="rv" style="margin: 0; background: #f1f1f0; border-radius: 12px; padding: 22px; box-sizing: border-box">
                    <figcaption style="display: flex; align-items: center; gap: 12px"
                        ><img
                            src="/brand-uniform-v2/images/review-03-avatar.png"
                            alt=""
                            style="width: 46px; height: 46px; object-fit: cover; border-radius: 50%; display: block; flex: none"
                        ><span style="line-height: 1.4"
                            ><strong style="display: block; font-weight: 600">Pubadee Arunsiri</strong
                            ><span style="font-size: 16px; color: #5c4f54">13 พฤษภาคม 2021</span></span
                        ></figcaption
                    >
                    <blockquote style="margin: 14px 0 0; font-size: 18px; line-height: 1.65"
                        >เข้ามาในโรงงานรู้สึกประทับใจมากเลยครับคือพนักงานทุกคนเอาใจใส่ดีมากมีพนักงานมาต้อนรับ พูดจาเป็นกันเองสุภาพ
                        แล้วยิ่งงานที่ได้ออกมาคือสวยมาก สกรีนคม เนื้อผ้านุ่ม ไม่มีตกหล่นหรือตำหนิเลยครับ แนะนำเลยครับ</blockquote
                    >
                </figure>
                <figure class="rv" style="margin: 0; background: #f1f1f0; border-radius: 12px; padding: 22px; box-sizing: border-box">
                    <figcaption style="display: flex; align-items: center; gap: 12px"
                        ><img
                            src="/brand-uniform-v2/images/review-04-avatar.png"
                            alt=""
                            style="width: 46px; height: 46px; object-fit: cover; border-radius: 50%; display: block; flex: none"
                        ><span style="line-height: 1.4"
                            ><strong style="display: block; font-weight: 600">Grittiya Malikan</strong
                            ><span style="font-size: 16px; color: #5c4f54">13 พฤษภาคม 2021</span></span
                        ></figcaption
                    >
                    <blockquote style="margin: 14px 0 0; font-size: 18px; line-height: 1.65"
                        >คุณภาพดีมากค่ะทั้งเสื้อและบริการ ประทับใจจนต้องมารีวิว เสื้อใส่สบาย สกรีนสีคมชัดถูกใจมาก พนักงานบริการดีค่ะ ใส่ใจรายละเอียดดีมาก
                        จัดส่งของไวทันใช้งานพอดีเลย จะกลับมาสั่งอีกแน่นอนค่ะ ❤️😊</blockquote
                    >
                </figure>
                <figure class="rv" style="margin: 0; background: #f1f1f0; border-radius: 12px; padding: 22px; box-sizing: border-box">
                    <figcaption style="display: flex; align-items: center; gap: 12px"
                        ><img
                            src="/brand-uniform-v2/images/review-05-avatar.png"
                            alt=""
                            style="width: 46px; height: 46px; object-fit: cover; border-radius: 50%; display: block; flex: none"
                        ><span style="line-height: 1.4"
                            ><strong style="display: block; font-weight: 600">Phattha Mook</strong
                            ><span style="font-size: 16px; color: #5c4f54">13 พฤษภาคม 2021</span></span
                        ></figcaption
                    >
                    <blockquote style="margin: 14px 0 0; font-size: 18px; line-height: 1.65"
                        >ชอบมากเลยค่ะ 🥰 ผ้านุ่มมากกกก ซักแล้วไม่หด ผ้าไม่ยับ หยิบใส่ได้ง่ายแบบไม่ต้องรีดเลยค่ะ แถมสีก็ไม่ตกด้วยค่ะ ซื้อให้คุณแม่ด้วย
                        คุณแม่ยังชมว่าเนื้อผ้าดีมากเลยค่ะ ✌️☁️</blockquote
                    >
                </figure>
                <figure class="rv" style="margin: 0; background: #f1f1f0; border-radius: 12px; padding: 22px; box-sizing: border-box">
                    <figcaption style="display: flex; align-items: center; gap: 12px"
                        ><img
                            src="/brand-uniform-v2/images/review-06-avatar.png"
                            alt=""
                            style="width: 46px; height: 46px; object-fit: cover; border-radius: 50%; display: block; flex: none"
                        ><span style="line-height: 1.4"
                            ><strong style="display: block; font-weight: 600">Gee Guy</strong
                            ><span style="font-size: 16px; color: #5c4f54">13 พฤษภาคม 2021</span></span
                        ></figcaption
                    >
                    <blockquote style="margin: 14px 0 0; font-size: 18px; line-height: 1.65"
                        >ผมชอบคุณภาพของสินค้ามากครับ แอดมินก็ให้ข้อมูลได้ดีมากครับ บริการดี มี Service mind ที่ดี ไม่เหวี่ยงลูกค้า เอาใจไปเลยครับ</blockquote
                    >
                </figure>
                <figure class="rv" style="margin: 0; background: #f1f1f0; border-radius: 12px; padding: 22px; box-sizing: border-box">
                    <figcaption style="display: flex; align-items: center; gap: 12px"
                        ><img
                            src="/brand-uniform-v2/images/review-07-avatar.png"
                            alt=""
                            style="width: 46px; height: 46px; object-fit: cover; border-radius: 50%; display: block; flex: none"
                        ><span style="line-height: 1.4"
                            ><strong style="display: block; font-weight: 600">Naterada Koonkuntod</strong
                            ><span style="font-size: 16px; color: #5c4f54">17 ตุลาคม 2023</span></span
                        ></figcaption
                    >
                    <blockquote style="margin: 14px 0 0; font-size: 18px; line-height: 1.65">พนักงานพูดไพเราะ ตรงตามที่สนใจ</blockquote>
                </figure>
            </div>
        </div>
    </section>
</template>
