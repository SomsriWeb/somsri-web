<script setup lang="ts">
import LineContact from './LineContact.vue';
</script>

<template>
    <!-- ส่วนบนสุด (hero) -->
    <section style="background: #f1f1f0">
        <div class="brand-hero">
            <div class="hero-copy">
                <img
                    class="hero-logo"
                    src="/brand-uniform-v2/images/logo-somsritshirt.svg"
                    alt="สมศรีมีเสื้อ"
                    width="300"
                    height="286"
                >
                <h1><span style="color: #a52241">โรงงานผลิตเสื้อ</span><br >สำหรับคนสร้าง<br >แบรนด์ตัวเอง</h1>
                <p>ยังไม่มีดีไซน์ก็เริ่มได้ แค่มี mood board หรือ reference ทีมสมศรีจัด Artwork ให้ฟรี ส่งตัวอย่างให้ดูก่อน คุณอนุมัติแล้วถึงผลิตจริง</p>
                <div class="hero-actions">
                    <LineContact class="btn btn-red">ปรึกษาฟรีทาง LINE</LineContact>
                    <a href="#price" style="font-weight: 600; padding: 12px 0; text-underline-offset: 5px">ดูราคาและไซซ์</a>
                </div>
            </div>
            <div class="hero-photo">
                <img
                    src="/brand-uniform-v2/images/hero-shirts-rack.jpg"
                    alt="เสื้อยืดของแบรนด์ลูกค้าที่ผลิตกับสมศรีมีเสื้อ แขวนบนราว"
                    width="1036"
                    height="1137"
                >
            </div>
        </div>
    </section>

    <!-- ตัวเลขสำคัญ -->
    <section aria-label="ข้อมูลสำคัญก่อนสั่งผลิต" style="border-bottom: 1px solid #e3dedf">
        <dl class="order-facts">
            <div style="display: flex; flex-direction: column-reverse; justify-content: flex-end"
                ><dt style="font-size: 17px; line-height: 1.5; color: #5c4f54"><span style="white-space: nowrap">ขั้นต่ำเสื้อยืด</span> เสื้อกีฬา</dt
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
