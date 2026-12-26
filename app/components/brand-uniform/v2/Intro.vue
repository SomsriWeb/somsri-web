<script setup lang="ts">
import LineContact from './LineContact.vue';
</script>

<template>
    <!-- ส่วนบนสุด (hero) -->
    <section style="background: #f1f1f0">
        <div
            style="
                max-width: 1200px;
                box-sizing: border-box;
                margin: 0 auto;
                padding: 0 24px;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 24px 48px;
            "
        >
            <div style="flex: 1 1 480px; min-width: 0; padding: 56px 0; display: flex; flex-direction: column; gap: 24px">
                <img
                    src="/brand-uniform-v2/images/logo-somsritshirt.svg"
                    alt="สมศรีมีเสื้อ"
                    width="300"
                    height="286"
                    style="width: 136px; height: auto; display: block; align-self: flex-start"
                >
                <h1 style="margin: 0; font-size: clamp(38px, 5vw, 60px); line-height: 1.22; font-weight: 700; letter-spacing: -0.01em"
                    ><span style="color: #a52241">โรงงานผลิตเสื้อ</span><br >สำหรับคนสร้าง<br >แบรนด์ตัวเอง</h1
                >
                <p style="margin: 0; font-size: 21px; line-height: 1.65; max-width: 540px"
                    >ยังไม่มีดีไซน์ก็เริ่มได้ แค่มี mood board หรือ reference ทีมสมศรีจัด Artwork ให้ฟรี ส่งตัวอย่างให้ดูก่อน คุณอนุมัติแล้วถึงผลิตจริง</p
                >
                <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px 26px">
                    <LineContact
                        class="btn btn-red"
                        style="
                            background: #a52241;
                            color: #ffffff;
                            text-decoration: none;
                            font-weight: 600;
                            font-size: 20px;
                            padding: 15px 30px;
                            border-radius: 10px;
                        "
                        >ปรึกษาฟรีทาง LINE</LineContact
                    >
                    <a href="#price" style="font-weight: 600; padding: 12px 0; text-underline-offset: 5px">ดูราคาและไซซ์</a>
                </div>
            </div>
            <div
                style="
                    flex: 1 1 420px;
                    min-width: 0;
                    align-self: stretch;
                    min-height: 380px;
                    position: relative;
                    margin-right: min(-24px, calc((1152px - 100vw) / 2));
                "
            >
                <img
                    src="/brand-uniform-v2/images/hero-shirts-rack.jpg"
                    alt="เสื้อยืดของแบรนด์ลูกค้าที่ผลิตกับสมศรีมีเสื้อ แขวนบนราว"
                    style="
                        position: absolute;
                        inset: 0;
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        object-position: 40% 45%;
                        -webkit-mask-image: linear-gradient(90deg, transparent, #000 16%);
                        mask-image: linear-gradient(90deg, transparent, #000 16%);
                    "
                >
            </div>
        </div>
    </section>

    <!-- ตัวเลขสำคัญ -->
    <section aria-label="ข้อมูลสำคัญก่อนสั่งผลิต" style="border-bottom: 1px solid #e3dedf">
        <dl
            style="
                max-width: 1200px;
                box-sizing: border-box;
                margin: 0 auto;
                padding: 40px 24px;
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(min(200px, 45%), 1fr));
                gap: 24px 24px;
            "
        >
            <div style="display: flex; flex-direction: column-reverse; justify-content: flex-end"
                ><dt style="font-size: 17px; line-height: 1.5; color: #5c4f54">ขั้นต่ำเสื้อยืด เสื้อกีฬา</dt
                ><dd style="margin: 0; font-size: clamp(25px, 2.3vw, 30px); font-weight: 700; line-height: 1.35; white-space: nowrap">150 ตัว</dd></div
            >
            <div style="display: flex; flex-direction: column-reverse; justify-content: flex-end"
                ><dt style="font-size: 17px; line-height: 1.5; color: #5c4f54">ขั้นต่ำสินค้าอื่น ๆ</dt
                ><dd style="margin: 0; font-size: clamp(25px, 2.3vw, 30px); font-weight: 700; line-height: 1.35; white-space: nowrap">100 ตัว</dd></div
            >
            <div style="display: flex; flex-direction: column-reverse; justify-content: flex-end"
                ><dt style="font-size: 17px; line-height: 1.5; color: #5c4f54">เวลาผลิตเฉลี่ย (วันทำการ)</dt
                ><dd style="margin: 0; font-size: clamp(25px, 2.3vw, 30px); font-weight: 700; line-height: 1.35; white-space: nowrap">14–21 วัน</dd></div
            >
            <div style="display: flex; flex-direction: column-reverse; justify-content: flex-end"
                ><dt style="font-size: 17px; line-height: 1.5; color: #5c4f54">รับประกันงานผลิต</dt
                ><dd style="margin: 0; font-size: clamp(25px, 2.3vw, 30px); font-weight: 700; line-height: 1.35; white-space: nowrap">90 วัน</dd></div
            >
        </dl>
    </section>
</template>
