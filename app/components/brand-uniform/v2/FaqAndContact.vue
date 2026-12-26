<script setup lang="ts">
import LineContact from './LineContact.vue';

const mapLink = 'https://www.google.com/maps/search/?api=1&query=%E0%B8%AA%E0%B8%A1%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A1%E0%B8%B5%E0%B9%80%E0%B8%AA%E0%B8%B7%E0%B9%89%E0%B8%AD%20%E0%B9%80%E0%B8%9E%E0%B8%8A%E0%B8%A3%E0%B9%80%E0%B8%81%E0%B8%A9%E0%B8%A1%20106%20%E0%B8%AB%E0%B8%99%E0%B8%AD%E0%B8%87%E0%B9%81%E0%B8%82%E0%B8%A1';
const sales = [
    { name: 'คุณเม', phone: '083-908-8853' },
    { name: 'คุณเบล', phone: '083-908-8854' },
    { name: 'คุณการีม', phone: '063-421-6521' },
    { name: 'คุณแนน', phone: '095-454-6693' },
];
const socials = [
    { name: 'Facebook', handle: 'somsritshirt', href: 'https://www.facebook.com/somsritshirt/' },
    { name: 'Instagram', handle: '@somsritshirt', href: 'https://www.instagram.com/somsritshirt/' },
    { name: 'TikTok', handle: '@somsritshirt_brand', href: 'https://www.tiktok.com/@somsritshirt_brand' },
];
</script>

<template>
    <!-- คำถามที่พบบ่อย -->
    <section id="faq"
        ><div
            style="
                max-width: 1200px;
                margin: 0 auto;
                padding: clamp(60px, 7vw, 92px) 24px;
                box-sizing: border-box;
                display: flex;
                flex-wrap: wrap;
                gap: 28px 56px;
            "
        >
            <h2 style="margin: 0; flex: 1 1 300px; font-size: clamp(28px, 3.1vw, 38px); line-height: 1.3; font-weight: 700">คำถามก่อนเลือกโรงงานผลิตเสื้อ</h2>
            <div style="flex: 2 1 560px; min-width: 0">
                <details open="" style="border-top: 2px solid #1d1418"
                    ><summary
                        style="
                            cursor: pointer;
                            padding: 18px 0;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            gap: 16px;
                            font-size: 20px;
                            font-weight: 600;
                        "
                        >รับประกัน 90 วัน ครอบคลุมอะไรบ้าง<svg
                            class="chev"
                            aria-hidden="true"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="2.4"
                            style="flex: none"
                        >
                            <path d="M4 7l6 6 6-6"/></svg></summary
                    ><p style="margin: 0; padding: 0 36px 20px 0"
                        >ปัญหาจากการตัดเย็บ งานสกรีน หรืองานปักที่เกิดจากความผิดพลาดของโรงงาน เช่น ตะเข็บหลุด สีลอก หรือแพทเทิร์นไม่ตรงตามแบบที่ตกลงกันไว้</p
                    ></details
                >
                <details open="" style="border-top: 1px solid #d9d2d4"
                    ><summary
                        style="
                            cursor: pointer;
                            padding: 18px 0;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            gap: 16px;
                            font-size: 20px;
                            font-weight: 600;
                        "
                        >แบบเสื้อและโลโก้เป็นลิขสิทธิ์ของใคร<svg
                            class="chev"
                            aria-hidden="true"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="2.4"
                            style="flex: none"
                        >
                            <path d="M4 7l6 6 6-6"/></svg></summary
                    ><p style="margin: 0; padding: 0 36px 20px 0"
                        >การผลิตแบบ OEM โลโก้และแบบสินค้าทั้งหมดเป็นของเจ้าของแบรนด์ โรงงานรับผลิตตาม<span style="white-space: nowrap">รายละเอียด</span
                        >ที่ตกลงกันเท่านั้น</p
                    ></details
                >
                <details style="border-top: 1px solid #d9d2d4"
                    ><summary
                        style="
                            cursor: pointer;
                            padding: 18px 0;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            gap: 16px;
                            font-size: 20px;
                            font-weight: 600;
                        "
                        >ยังไม่มีแบบเสื้อ สั่งผลิตได้ไหม<svg
                            class="chev"
                            aria-hidden="true"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="2.4"
                            style="flex: none"
                        >
                            <path d="M4 7l6 6 6-6"/></svg></summary
                    ><p style="margin: 0; padding: 0 36px 20px 0"
                        >ได้ สมศรีมีแบบเสื้อมาตรฐานและทรง Oversize ให้เลือก หากต้องการแบบเฉพาะของแบรนด์ ส่งตัวอย่างเสื้อมาให้แกะแพทเทิร์นได้</p
                    ></details
                >
                <details style="border-top: 1px solid #d9d2d4"
                    ><summary
                        style="
                            cursor: pointer;
                            padding: 18px 0;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            gap: 16px;
                            font-size: 20px;
                            font-weight: 600;
                        "
                        >ติดป้ายแบรนด์ให้ด้วยไหม<svg
                            class="chev"
                            aria-hidden="true"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="2.4"
                            style="flex: none"
                        >
                            <path d="M4 7l6 6 6-6"/></svg></summary
                    ><p style="margin: 0; padding: 0 36px 20px 0"
                        >ติดให้ ทั้งป้ายคอ ป้ายไซซ์ และรายละเอียดแบรนด์<span style="white-space: nowrap">ในขั้นตอนผลิต</span> ให้เสื้อพร้อมนำไปวางขาย</p
                    ></details
                >
                <details style="border-top: 1px solid #d9d2d4"
                    ><summary
                        style="
                            cursor: pointer;
                            padding: 18px 0;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            gap: 16px;
                            font-size: 20px;
                            font-weight: 600;
                        "
                        >เสื้อแบรนด์ควรปักหรือสกรีน<svg
                            class="chev"
                            aria-hidden="true"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="2.4"
                            style="flex: none"
                        >
                            <path d="M4 7l6 6 6-6"/></svg></summary
                    ><p style="margin: 0; padding: 0 36px 20px 0"
                        >งานปักให้ความรู้สึกพรีเมียมและทนทานกว่า งานสกรีนเหมาะกับลายหลายสีหรือรายละเอียดซับซ้อน
                        ทีมงานช่วยแนะนำให้เหมาะกับงบและภาพลักษณ์ของแบรนด์ได้</p
                    ></details
                >
                <details style="border-top: 1px solid #d9d2d4"
                    ><summary
                        style="
                            cursor: pointer;
                            padding: 18px 0;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            gap: 16px;
                            font-size: 20px;
                            font-weight: 600;
                        "
                        >สั่งออนไลน์ได้ไหม ต้องไปที่โรงงานหรือเปล่า<svg
                            class="chev"
                            aria-hidden="true"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="2.4"
                            style="flex: none"
                        >
                            <path d="M4 7l6 6 6-6"/></svg></summary
                    ><p style="margin: 0; padding: 0 36px 20px 0"
                        >สั่งผ่านออนไลน์ได้ครบทุกขั้นตอน ตั้งแต่ปรึกษาแบบ เลือกเนื้อผ้า จนถึงดูตัวอย่างก่อนผลิตจริง</p
                    ></details
                >
                <details style="border-top: 1px solid #d9d2d4; border-bottom: 1px solid #d9d2d4"
                    ><summary
                        style="
                            cursor: pointer;
                            padding: 18px 0;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            gap: 16px;
                            font-size: 20px;
                            font-weight: 600;
                        "
                        >จัดส่งต่างจังหวัดไหม<svg
                            class="chev"
                            aria-hidden="true"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="#A52241"
                            stroke-width="2.4"
                            style="flex: none"
                        >
                            <path d="M4 7l6 6 6-6"/></svg></summary
                    ><p style="margin: 0; padding: 0 36px 20px 0"
                        >จัดส่งทั่วประเทศ กรุงเทพฯ และปริมณฑลส่งผ่าน Lalamove ต่างจังหวัดส่งผ่าน J&amp;T Express และ Flash Express</p
                    ></details
                >
            </div>
        </div>
    </section>

    <!-- ติดต่อ -->
    <section id="contact">
        <div class="dark" style="background: #a52241; color: #ffffff"
            ><div class="cta">
                <div style="flex: 1 1 520px; min-width: 0"
                    ><h2 style="margin: 0; font-size: clamp(27px, 2.8vw, 34px); line-height: 1.35; font-weight: 700"
                        ><span style="white-space: nowrap">ไม่รู้จะเริ่มตรงไหน</span> <span style="white-space: nowrap">เริ่มจากทักมาคุยกันก่อน</span></h2
                    >
                    <p style="margin: 6px 0 0">บอกแค่ว่าอยากได้เสื้อแบบไหน ทีมสมศรีช่วยแนะนำเนื้อผ้าและแนวทางการผลิตให้เหมาะกับแบรนด์คุณ ฟรี</p></div
                >
                <LineContact
                    class="btn btn-white"
                    style="
                        flex: none;
                        background: #ffffff;
                        color: #7b152d;
                        text-decoration: none;
                        font-weight: 700;
                        font-size: 20px;
                        padding: 14px 30px;
                        border-radius: 10px;
                    "
                    >ปรึกษาฟรีทาง LINE</LineContact
                >
            </div></div
        >
        <div class="contact-details">
            <div class="ct">
                <div class="cmap">
                    <a class="cmi" :href="mapLink" target="_blank" rel="noopener" aria-label="เปิดตำแหน่งโรงงานใน Google Maps">
                        <img src="/brand-uniform-v2/images/map-factory.jpg" alt="แผนที่ตำแหน่งโรงงานสมศรีมีเสื้อ ใกล้ซอยเพชรเกษม 106 เขตหนองแขม" loading="lazy" >
                        <span class="map-pin">
                            <span>สมศรีมีเสื้อ</span>
                            <svg aria-hidden="true" width="15" height="19" viewBox="0 0 34 44">
                                <path d="M17 43C9 31 3 24 3 16a14 14 0 0128 0c0 8-6 15-14 27z" fill="#A52241" stroke="#fff" stroke-width="2.4" />
                                <circle cx="17" cy="16" r="5.5" fill="#fff" />
                            </svg>
                        </span>
                    </a>
                    <div class="cad">
                        <h3>บริษัท สมศรีการ์เมนท์ จำกัด</h3>
                        <p>1033/6 ถนนเพชรเกษม 106 หนองค้างพลู หนองแขม กทม. 10160</p>
                    </div>
                    <div class="map-actions">
                        <a class="btn btn-red" :href="mapLink" target="_blank" rel="noopener">เปิดแผนที่นำทาง</a>
                        <a class="btn btn-out" href="tel:024300678">โทร 02-430-0678</a>
                    </div>
                    <p class="map-credit">ข้อมูลแผนที่ © OpenStreetMap contributors</p>
                </div>
                <div>
                    <h3>คุยกับฝ่ายขาย</h3>
                    <ul class="cs">
                        <li v-for="person in sales" :key="person.phone">
                            <a class="cc" :href="'tel:' + person.phone.replaceAll('-', '')">
                                <span class="cic">
                                    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#A52241" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
                                        <path d="M6.5 3h3l1.8 4.8-2.3 1.7a13 13 0 0 0 5.5 5.5l1.7-2.3L21 14.5v3A3.5 3.5 0 0 1 17.5 21C9.5 21 3 14.5 3 6.5A3.5 3.5 0 0 1 6.5 3z" />
                                    </svg>
                                </span>
                                <span class="ctx"><span>{{ person.name }}</span><b>{{ person.phone }}</b></span>
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3>ช่องทางโซเชียล</h3>
                    <ul class="cs c3">
                        <li v-for="social in socials" :key="social.name">
                            <a class="cc" :href="social.href" target="_blank" rel="noopener">
                                <span class="ctx"><b>{{ social.name }}</b><span>{{ social.handle }}</span></span>
                                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="#A52241" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M5 13l8-8M6.5 5H13v6.5" />
                                </svg>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>
