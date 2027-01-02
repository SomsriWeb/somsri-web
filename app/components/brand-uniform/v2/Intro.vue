<script setup lang="ts">
import LineContact from './LineContact.vue';
</script>

<template>
    <header class="bu-header">
        <div class="bu-wrap bu-top">
            <a class="bu-home" href="/" aria-label="หน้าแรก สมศรีมีเสื้อ">
                <img src="/brand-uniform-v2/wordmark/somsri.svg" alt="สมศรีมีเสื้อ" width="136" height="41" >
            </a>
            <nav aria-label="เมนูสำหรับเจ้าของแบรนด์">
                <a href="#works">ผลงาน</a>
                <a href="#price">ออกแบบและดูราคา</a>
                <a href="#steps">ขั้นตอนสั่งผลิต</a>
                <a href="#faq">คำถามที่พบบ่อย</a>
            </nav>
            <LineContact class="bu-cta">
                <Icon name="simple-icons:line" mode="svg" size="22" aria-hidden="true" />
                คุยทาง LINE
            </LineContact>
        </div>
    </header>
    <section class="bu-hero" aria-labelledby="bu-hero-title">
        <div class="bu-wrap bu-lead">
            <div class="bu-title">
                <p>โรงงานรับผลิตเสื้อแบรนด์ครบวงจร</p>
                <h1 id="bu-hero-title">โรงงานเบื้องหลัง<br >แบรนด์เสื้อของคุณ</h1>
            </div>
            <p class="bu-summary">มีแค่ไอเดียก็เริ่มได้ ทีม Artwork จัดแบบให้ฟรี เราผลิตจริงหลังคุณอนุมัติตัวอย่างแล้วเท่านั้น</p>
            <div class="bu-actions">
                <LineContact class="bu-cta">
                    <Icon name="simple-icons:line" mode="svg" size="26" aria-hidden="true" />
                    ปรึกษาฟรีทาง LINE
                </LineContact>
                <a class="bu-cta bu-start" href="#price">ออกแบบและดูราคา</a>
            </div>
            <div class="bu-rack">
                <img src="/brand-uniform-v2/images/hero-shirts-rack.jpg" alt="เสื้อยืดของแบรนด์ลูกค้าที่ผลิตกับสมศรีมีเสื้อ แขวนบนราว" width="1036" height="1137" fetchpriority="high" >
            </div>
        </div>
    </section>
    <section class="bu-facts" aria-label="โรงงานสมศรีมีเสื้อ">
        <dl class="bu-wrap">
            <div>
                <dt>ผลิตเสื้อด้วยทีมและระบบของเราเอง</dt>
                <dd>ตั้งแต่ 2017</dd>
            </div>
            <div>
                <dt>ไว้ใจให้เราผลิต</dt>
                <dd>500+ แบรนด์</dd>
            </div>
            <div>
                <dt>กำลังผลิตต่อเดือน</dt>
                <dd>50,000 ตัว</dd>
            </div>
            <div>
                <dt>รับประกันงานผลิต</dt>
                <dd>90 วัน</dd>
            </div>
        </dl>
    </section>
</template>

<style scoped>
.bu-wrap {
    box-sizing: border-box;
    max-width: 1200px;
    margin: 0 auto;
    padding-inline: 24px;
}
.bu-header {
    background: #fff;
    border-bottom: 1px solid #ebe5e4;
}
.bu-top,
.bu-top nav,
.bu-actions {
    display: flex;
    align-items: center;
}
.bu-top,
.bu-top nav {
    gap: clamp(16px, 2.7vw, 32px);
}
.bu-top {
    min-height: 72px;
    font-size: clamp(22px, 2.5vw, 27px);
    font-weight: 700;
    white-space: nowrap;
}
.bu-home {
    margin-right: auto;
}
.bu-home img {
    display: block;
    width: clamp(108px, 13vw, 136px);
    height: auto;
}
.bu-top nav a {
    color: inherit;
    text-decoration: none;
    line-height: 44px;
}
.bu-top nav a:hover {
    color: #a52241;
    text-decoration: underline;
    text-underline-offset: 5px;
}
a.bu-cta {
    display: inline-flex;
    box-sizing: border-box;
    justify-content: center;
    align-items: center;
    gap: 10px;
    min-height: 46px;
    padding: 6px 16px;
    line-height: 1.05;
    font-weight: 700;
    white-space: nowrap;
    text-decoration: none;
    border-radius: 10px;
    border: 2px solid #a52241;
    color: white;
    background: #a52241;
}
a.bu-cta:hover {
    color: white;
    background: #79192f;
    border-color: #79192f;
}
a.bu-start {
    color: #a52241;
    background: white;
}
.bu-hero {
    background: #f1f1f0;
}
.bu-lead {
    position: relative;
    isolation: isolate;
    padding-block: clamp(42px, 5.8vw, 78px);
}
.bu-title p {
    margin: 0;
    color: #a52241;
    font-size: clamp(24px, 3.1vw, 36px);
    font-weight: 700;
}
.bu-title h1 {
    margin: 5px 0 0;
    font-size: clamp(55px, 7.75vw, 93px);
    line-height: 0.88;
    font-weight: 700;
}
.bu-summary {
    width: min(46%, 500px);
    margin: 18px 0 24px;
    font-size: clamp(23px, 2.55vw, 28px);
    line-height: 1.25;
}
.bu-actions {
    gap: 14px;
    font-size: clamp(24px, 2.75vw, 31px);
}
.bu-actions a {
    min-height: 60px;
    padding-inline: clamp(14px, 2.75vw, 32px);
}
.bu-rack {
    position: absolute;
    z-index: -1;
    inset: 0 min(0px, 600px - 50vw) 0 50%;
}
.bu-rack img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    mask-image: linear-gradient(to right, transparent, #000 18%, #000 100%);
}
.bu-facts {
    background: #590d23;
    color: white;
}
.bu-facts dl {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px clamp(18px, 4vw, 48px);
    padding-block: 24px;
}
.bu-facts div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
}
.bu-facts dt {
    font-size: clamp(19px, 2.15vw, 24px);
    text-wrap: balance;
}
.bu-facts dd {
    margin: 0;
    font-size: clamp(31px, 3.65vw, 41px);
    line-height: 1;
    font-weight: 700;
}

@media (min-width: 1300px) {
    .bu-rack img {
        object-position: center 25%;
    }
}
@media (max-width: 900px) {
    .bu-facts dl {
        grid-template-columns: 1.15fr repeat(3, 1fr);
    }
    .bu-top,
    .bu-top nav {
        gap: 16px;
    }
    .bu-actions {
        font-size: 23px;
        gap: 10px;
    }
    .bu-actions a {
        min-height: 52px;
        padding-inline: 10px;
    }
}
@media (max-width: 767px) {
    .bu-wrap {
        padding-inline: 16px;
    }
    .bu-top {
        flex-wrap: wrap;
        gap: 0;
        padding-top: 10px;
    }
    .bu-top nav {
        order: 1;
        width: 100%;
        justify-content: space-between;
        gap: 0;
        font-size: clamp(16px, 5.15vw, 23px);
    }
    .bu-top a.bu-cta {
        font-size: 22px;
        min-height: 42px;
        padding: 4px 12px;
        gap: 7px;
    }
    .bu-lead {
        padding-block: clamp(24px, 7vw, 44px) 24px;
    }
    .bu-title h1 {
        font-size: clamp(31px, 9.8vw, 56px);
    }
    .bu-title p {
        font-size: clamp(17px, 5vw, 26px);
    }
    .bu-rack {
        left: 52%;
    }
    .bu-summary {
        width: 50%;
        font-size: 22px;
        margin-block: 14px 20px;
    }
    .bu-actions {
        font-size: clamp(18px, 5.65vw, 22px);
    }
    .bu-facts dl {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        padding-block: 20px;
        gap: 16px;
    }
}
@media (max-width: 639px) {
    .bu-title {
        display: flex;
        flex-direction: column;
        justify-content: center;
        min-height: 33vw;
    }
    .bu-rack {
        inset: 0 0 auto 53%;
        height: 45vw;
    }
    .bu-rack img {
        mask-image: linear-gradient(to right, transparent, #000 20%), linear-gradient(to top, transparent, #000 16%);
        mask-composite: intersect;
    }
    .bu-summary {
        width: auto;

        margin-block: 22px 16px;
    }
    .bu-actions {
        display: grid;
        grid-template-columns: 1.2fr 1fr;
        gap: 8px;
    }
    .bu-actions a {
        padding-inline: 4px;
        gap: 5px;
        min-height: 48px;
    }
    .bu-actions :deep(svg) {
        width: 20px;
        height: 20px;
    }
}
</style>
