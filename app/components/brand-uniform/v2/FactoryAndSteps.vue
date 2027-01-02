<script setup lang="ts">
import { scrollRow } from './scrollRow';

const benefits = [
    { icon: 'factory', title: 'ราคาตรงจากโรงงาน', message: 'สั่งกับโรงงานโดยตรง ยิ่งสั่งมาก ราคาต่อตัวยิ่งลด' },
    { icon: 'fabric', title: 'เลือกผ้าได้ตามงบ', message: 'ทีมงานช่วยเลือกผ้าและส่งตัวอย่างผ้าให้ลองจับก่อนตัดสินใจ' },
    { icon: 'warranty', title: 'รับประกันงานผลิต 90 วัน', message: 'งานเย็บ สกรีน หรือปักที่ผิดพลาดจากโรงงาน เราแก้ให้' },
    { icon: 'tracking', title: 'รู้ตลอดว่างานถึงไหน', message: 'ติดตามสถานะการผลิตได้แบบเรียลไทม์ผ่าน TEXCEL ระบบที่สมศรีพัฒนาเอง' },
];

const steps = [
    { icon: 'idea', title: 'ทัก LINE บอกไอเดีย', message: 'ส่งแบบที่บันทึกไว้หรือแค่รูปที่ชอบ พร้อมจำนวนและวันที่ต้องใช้' },
    { icon: 'artwork', title: 'รับแบบและใบเสนอราคา', message: 'ทีม Artwork จัดแบบให้ฟรี', note: 'มัดจำ 50% หากยอดต่ำกว่า 50,000 บาท ชำระเต็มจำนวน' },
    { icon: 'approve', title: 'ดูตัวอย่างแล้วอนุมัติ', message: 'เราเริ่มผลิตจริงเมื่อคุณอนุมัติตัวอย่างแล้วเท่านั้น' },
    { icon: 'ship', title: 'ผลิต ตรวจ แล้วส่งถึงคุณ', message: 'ตรวจคุณภาพก่อนแพ็ก จัดส่งทั่วประเทศ', note: 'ผลิต 14–21 วันทำการ ชำระส่วนที่เหลือก่อนส่ง' },
];

const reviews = [
    {
        avatar: '/brand-uniform-v2/images/review-07-avatar.png',
        customer: 'Naterada Koonkuntod',
        date: '17 ตุลาคม 2023',
        quote: 'พนักงานพูดไพเราะ ตรงตามที่สนใจ',
    },
    {
        avatar: '/brand-uniform-v2/images/review-02-avatar.png',
        customer: 'Pinpech Saramee',
        date: '20 กุมภาพันธ์',
        quote: 'ให้คำแนะนำดี บริการดี โดยเฉพาะ QC ตรวจงานละเอียดดี งานไม่ค่อยมีผิดพลาด ผลิตออกมาเหมือนภาพที่คิดไว้ในหัวเลย มีส่งตัวอย่างงานติดตามให้ตลอด',
    },
    {
        avatar: '/brand-uniform-v2/images/review-06-avatar.png',
        customer: 'Gee Guy',
        date: '13 พฤษภาคม 2021',
        quote: 'ผมชอบคุณภาพของสินค้ามากครับ แอดมินก็ให้ข้อมูลได้ดีมากครับ บริการดี มี Service mind ที่ดี ไม่เหวี่ยงลูกค้า เอาใจไปเลยครับ',
    },
    {
        avatar: '/brand-uniform-v2/images/review-05-avatar.png',
        customer: 'Phattha Mook',
        date: '13 พฤษภาคม 2021',
        quote: 'ชอบมากเลยค่ะ 🥰 ผ้านุ่มมากกกก ซักแล้วไม่หด ผ้าไม่ยับ หยิบใส่ได้ง่ายแบบไม่ต้องรีดเลยค่ะ แถมสีก็ไม่ตกด้วยค่ะ ซื้อให้คุณแม่ด้วย คุณแม่ยังชมว่าเนื้อผ้าดีมากเลยค่ะ ✌️☁️',
    },
    {
        avatar: '/brand-uniform-v2/images/review-04-avatar.png',
        customer: 'Grittiya Malikan',
        date: '13 พฤษภาคม 2021',
        quote: 'คุณภาพดีมากค่ะทั้งเสื้อและบริการ ประทับใจจนต้องมารีวิว เสื้อใส่สบาย สกรีนสีคมชัดถูกใจมาก พนักงานบริการดีค่ะ ใส่ใจรายละเอียดดีมาก จัดส่งของไวทันใช้งานพอดีเลย จะกลับมาสั่งอีกแน่นอนค่ะ ❤️😊',
    },
    {
        avatar: '/brand-uniform-v2/images/review-03-avatar.png',
        customer: 'Pubadee Arunsiri',
        date: '13 พฤษภาคม 2021',
        quote: 'เข้ามาในโรงงานรู้สึกประทับใจมากเลยครับคือพนักงานทุกคนเอาใจใส่ดีมากมีพนักงานมาต้อนรับ พูดจาเป็นกันเองสุภาพ แล้วยิ่งงานที่ได้ออกมาคือสวยมาก สกรีนคม เนื้อผ้านุ่ม ไม่มีตกหล่นหรือตำหนิเลยครับ แนะนำเลยครับ',
    },
    {
        avatar: '/brand-uniform-v2/images/review-01-avatar.png',
        customer: 'ทิวัตถ์ จิโนหงษา',
        date: '13 พฤษภาคม 2021',
        quote: 'สั่งเสื้อไปเที่ยวกับแก็งเพื่อนประมาน 30 ตัว เรื่องเสื้อลายสกรีนโอเครเลยค้าบบ ระยะเวลาโอเคร คุยงานกับแอดมินดีเยี่ยมเลย แอดมินจะค่อยบอกว่าส่วนไหนสามารถทำได้-ทำไม่ได้ ให้คำปรึกษาเกี่ยวกับงานของเราอย่างละเอียด เหมาะกับการเปิดแบรนด์เสื้อผ้ามากก ไว้จะมาแอบเปิดแบรนด์เสื้อผ้ากับที่สมศรีน้าค้าบ😆',
    },
];
</script>

<template>
    <section id="care" class="bu-benefits" aria-labelledby="bu-benefits-heading">
        <div class="bu-support">
            <h2 id="bu-benefits-heading">สี่เรื่องที่เจ้าของแบรนด์ไม่ต้องกังวล</h2>
            <ul class="benefit-list">
                <li v-for="item in benefits" :key="item.icon">
                    <svg viewBox="0 0 90 90" fill="currentColor" aria-hidden="true">
                        <circle cx="45" cy="45" r="45" fill="#fae7db" />
                        <g v-if="item.icon === 'factory'">
                            <path d="M16 40l16 9v-9l16 9 2-29h10l3 48H16z" />
                            <path d="M23 55h7v6h-7zm12 0h7v6h-7z" fill="#fff" />
                            <path d="M52 15c3-6 10 0 13-5" stroke="#ae6437" stroke-width="3" stroke-linecap="round" fill="none" />
                            <circle cx="65" cy="61" r="15" fill="#ea9860" stroke="#fae7db" stroke-width="3" />
                            <path d="M61 54h5a3.5 3.5 0 0 1 0 7h-5 5a3.5 3.5 0 0 1 0 7h-5zM64 51v20" fill="none" stroke="#590d23" stroke-width="2.3" stroke-linejoin="round" />
                        </g>
                        <g v-else-if="item.icon === 'fabric'">
                            <rect x="18" y="20" width="54" height="19" rx="8" fill="#ea9860" />
                            <rect x="13" y="39" width="54" height="19" rx="8" />
                            <rect x="22" y="58" width="54" height="19" rx="8" fill="white" />
                            <ellipse cx="25" cy="29.5" rx="7" ry="9.5" fill="#ae6437" />
                            <ellipse cx="20" cy="48.5" rx="7" ry="9.5" fill="#590d23" />
                            <ellipse cx="29" cy="67.5" rx="7" ry="9.5" fill="#e6cabe" />
                            <path d="M25 28v3M20 47v3M29 66v3" stroke="white" stroke-width="4" stroke-linecap="round" />
                            <path d="M49 48h11v24l-5-3-6 3z" fill="#c94762" />
                        </g>
                        <g v-else-if="item.icon === 'warranty'">
                            <path d="M45 11l26 10v23c0 16-11 27-26 34-15-7-26-18-26-34V21z" />
                            <path d="M45 17l20 8v19c0 13-8 22-20 28-12-6-20-15-20-28V25z" stroke="#fff" stroke-width="1.5" fill="none" />
                            <path
                                d="M32 45a5 5 0 0 0 10 0V34a5 5 0 0 0-10 0v3a5 5 0 0 0 10 0m6-3a5 5 0 0 1 10 0v11a5 5 0 0 1-10 0zM36 57h18"
                                stroke="white"
                                stroke-width="3.5"
                                stroke-linecap="round"
                                fill="none"
                            />
                        </g>
                        <g v-else>
                            <rect x="14" y="22" width="56" height="39" rx="6" fill="#590d23" />
                            <rect x="20" y="28" width="44" height="26" rx="2" fill="#fff" />
                            <path d="M37 60h10v6h8v5H29v-5h8z" fill="#590d23" />
                            <path d="M26 35h15m-15 6h18m-18 6h10" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                            <circle cx="64" cy="55" r="14" fill="#ea9860" stroke="#fae7db" stroke-width="3" />
                            <path d="m58 55 4 4 8-8" stroke="#590d23" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                        </g>
                    </svg>
                    <div>
                        <h3>{{ item.title }}</h3>
                        <p>{{ item.message }}</p>
                    </div>
                </li>
            </ul>
        </div>
    </section>
    <section id="steps" class="bu-order" aria-labelledby="bu-steps-heading">
        <div class="bu-support">
            <h2 id="bu-steps-heading">สั่งผลิตใน 4 ขั้นตอน <span>ทำออนไลน์ได้หมด</span></h2>
            <ol class="step-list">
                <li v-for="(step, i) in steps" :key="step.icon">
                    <div class="step-art">
                        <svg viewBox="0 0 150 144" fill="currentColor" aria-hidden="true">
                            <g v-if="step.icon === 'idea'">
                                <path d="M19 22h71a12 12 0 0 1 12 12v33a12 12 0 0 1-12 12H38L24 92V79h-5A12 12 0 0 1 7 67V34a12 12 0 0 1 12-12" fill="#fff" />
                                <path d="M44 34q10 7 21 0l12 6-5 11-6-2v18H43V49l-6 2-5-11z" />
                                <path d="M84 89h45a12 12 0 0 1 12 12v12a12 12 0 0 1-12 12h-4v11l-13-11H84a18 18 0 0 1 0-36" />
                                <path d="M80 102h46m-46 11h32" fill="none" stroke="white" stroke-width="5" stroke-linecap="round" />
                            </g>
                            <g v-else-if="step.icon === 'artwork'">
                                <g transform="rotate(-6 51 67)">
                                    <rect x="13" y="15" width="82" height="107" rx="7" fill="#fff" />
                                    <path d="M43 38q11 8 22 0l17 9-5 15-8-3v36H38V59l-8 3-5-15z" stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round" />
                                    <circle cx="54" cy="67" r="9" fill="#ea9860" />
                                </g>
                                <g transform="rotate(5 106 88)">
                                    <rect x="74" y="43" width="63" height="84" rx="7" />
                                    <path d="M87 63h37M87 76h37M87 89h37m-21 20h21" fill="none" stroke="white" stroke-width="5" stroke-linecap="round" />
                                </g>
                            </g>
                            <g v-else-if="step.icon === 'approve'">
                                <path d="M69 25a7 7 0 1 1 7 7v7L37 57h78L76 39" fill="none" stroke="#ae6437" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" />
                                <path d="M55 55q20 13 40 0l24 12-9 20-12-5v45H52V82l-12 5-9-20z" />
                                <circle cx="110" cy="107" r="25" fill="#fff" />
                                <path d="m101 107 7 7 12-15" fill="none" stroke="#ae6437" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
                            </g>
                            <g v-else>
                                <path d="m31 61 45-19 44 19-44 20z" fill="#e9a170" />
                                <path d="M31 61v50l45 21V81z" fill="#ae6437" />
                                <path d="M120 61v50l-44 21V81z" fill="#c88251" />
                                <path d="m52 52 44 20v19l6-3V69L59 49z" fill="#ffe2cc" />
                                <path d="M75 22C48 0 30 34 75 54c45-20 27-54 0-32" />
                            </g>
                        </svg>
                    </div>
                    <div class="step-description">
                        <h3>
                            <span>{{ i + 1 }}.</span> {{ step.title }}
                        </h3>
                        <p>{{ step.message }}</p>
                        <p v-if="step.note" class="step-note">{{ step.note }}</p>
                    </div>
                </li>
            </ol>
        </div>
    </section>

    <section class="bu-feedback" aria-labelledby="bu-feedback-heading">
        <div class="bu-support">
            <div class="feedback-head">
                <div>
                    <h2 id="bu-feedback-heading">ลูกค้าพูดถึงเราแบบนี้</h2>
                    <p>รีวิวจากหน้า Facebook ของสมศรีมีเสื้อ</p>
                </div>
                <div class="feedback-nav">
                    <button
                        v-for="direction in [-1, 1] as const"
                        :key="direction"
                        type="button"
                        :aria-label="direction === 1 ? 'ดูรีวิวถัดไป' : 'ดูรีวิวก่อนหน้า'"
                        aria-controls="reviews"
                        @click="scrollRow('reviews', direction)"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path :d="direction === 1 ? 'm9 6 6 6-6 6' : 'm15 6-6 6 6 6'" />
                        </svg>
                    </button>
                </div>
            </div>
            <div id="reviews" class="feedback-row" role="region" tabindex="0" aria-label="รีวิวจากลูกค้า 7 รีวิว">
                <figure v-for="review in reviews" :key="review.avatar">
                    <figcaption>
                        <img :src="review.avatar" width="44" height="44" alt="" loading="lazy" >
                        <div>
                            <strong>{{ review.customer }}</strong
                            ><span>{{ review.date }}</span>
                        </div>
                    </figcaption>
                    <blockquote>{{ review.quote }}</blockquote>
                </figure>
            </div>
        </div>
    </section>
</template>

<style scoped>
.brand-uniform-v2 .bu-support {
    box-sizing: border-box;
    margin: 0 auto;
    max-width: 1200px;
    padding: 44px 24px;
}
.bu-support h2,
.bu-support h3,
.bu-support p,
.bu-support figure,
.bu-support blockquote {
    margin: 0;
}
.bu-support h2 {
    font-size: clamp(32px, 3.4vw, 46px);
    line-height: 1.1;
    font-weight: 700;
}
.bu-support h2 span,
.step-description h3 span,
.bu-feedback h2 {
    color: #a52241;
}
.bu-support h2 span {
    display: inline-block;
}
.bu-support h3 {
    font-weight: 700;
    font-size: clamp(24px, 2.25vw, 29px);
    line-height: 1.1;
}
.bu-support p,
.bu-support blockquote {
    font-size: 22px;
    line-height: 1.24;
}
.bu-support p {
    margin-top: 6px;
}
.benefit-list,
.step-list {
    margin: 26px 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
}
.benefit-list li {
    display: flex;
    align-items: center;
    gap: 22px;
    padding: 26px 32px 26px 12px;
}
.benefit-list li:nth-child(even) {
    border-left: 1px solid #ecd7cb;
    padding: 26px 12px 26px 40px;
}
.benefit-list li:nth-child(n + 3) {
    border-top: 1px solid #ecd7cb;
}
.benefit-list svg {
    width: clamp(68px, 8vw, 90px);
    flex: none;
    color: #a52241;
}
.brand-uniform-v2 #steps.bu-order {
    background: #f6f4f3;
}
.step-list {
    gap: 20px;
}
.step-list li {
    display: grid;
    grid-template-columns: 35% 1fr;
    background: white;
    border-radius: 20px;
    overflow: hidden;
}
.step-art {
    display: grid;
    place-items: center;
    background: #faeade;
    color: #a52241;
}
.step-list li:first-child .step-art,
.step-list li:last-child .step-art {
    background: #f3dcce;
}
.step-art svg {
    width: min(80%, 150px);
}
.step-description {
    align-self: center;
    padding: 22px;
}
.bu-support .step-note {
    font-size: 20px;
    color: #71351d;
    margin-top: 8px;
}
.bu-feedback {
    background: #f1f1f0;
}
.feedback-head {
    display: flex;
    gap: 10px;
    align-items: center;
    justify-content: space-between;
}
.feedback-head p {
    color: #5c4f54;
}
.feedback-nav {
    display: flex;
    gap: 10px;
}
.feedback-nav button {
    cursor: pointer;
    display: grid;
    place-items: center;
    width: 50px;
    height: 50px;
    border: 2px solid currentColor;
    background: white;
    color: #a52241;
    border-radius: 50%;
    box-sizing: border-box;
    padding: 0;
}
.feedback-nav button:hover {
    border-color: #a52241;
    background: #a52241;
    color: white;
}
.feedback-nav svg {
    width: 22px;
    height: 22px;
}
.feedback-row {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: calc((100% - 40px) / 3);
    gap: 20px;
    align-items: start;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    overscroll-behavior-x: contain;
    padding: 24px 0;
    margin-bottom: -18px;
    scrollbar-width: thin;
    scrollbar-color: #caa9af transparent;
}
.feedback-row figure {
    background: white;
    padding: 20px;
    border-radius: 16px;
    scroll-snap-align: start;
    box-shadow: 0 4px 10px #3015200a;
}
.feedback-row figcaption {
    display: flex;
    gap: 12px;
    align-items: center;
    line-height: 1.08;
    font-size: 23px;
}
.feedback-row figcaption img {
    width: 44px;
    height: 44px;
    border-radius: 50%;
}
.feedback-row figcaption span {
    display: block;
    color: #5c4f54;
    font-size: 19px;
}
.bu-support .feedback-row blockquote {
    margin-top: 13px;
    font-size: 21px;
}
@media (max-width: 940px) {
    .benefit-list li,
    .benefit-list li:nth-child(even) {
        padding: 20px 15px;
        gap: 14px;
    }
    .step-list {
        gap: 14px;
    }
    .step-list li {
        grid-template-columns: 29% 1fr;
    }
    .step-description {
        padding: 16px;
    }
    .feedback-row {
        grid-auto-columns: calc((100% - 20px) / 2);
    }
}
@media (max-width: 720px) {
    .brand-uniform-v2 .bu-support {
        padding: 34px 16px;
    }
    .benefit-list,
    .step-list {
        grid-template-columns: minmax(0, 1fr);
        margin-top: 18px;
    }
    .benefit-list li,
    .benefit-list li:nth-child(even) {
        border-left: 0;
        padding: 15px 0;
    }
    .benefit-list li + li {
        border-top: 1px solid #ecd7cb;
    }
    .benefit-list svg {
        width: 62px;
    }
    .bu-support p {
        font-size: 21px;
        margin-top: 4px;
    }
    .step-list li {
        min-height: 116px;
        border-radius: 15px;
    }
    .step-description {
        padding: 16px 13px;
    }
}
@media (max-width: 640px) {
    .feedback-row {
        grid-auto-columns: 89%;
        gap: 12px;
        padding-top: 18px;
    }
    .feedback-nav button {
        width: 40px;
        height: 40px;
    }
    .feedback-head p {
        font-size: 19px;
    }
    .feedback-head {
        align-items: flex-start;
    }
    .feedback-row figure {
        padding: 16px;
    }
}
</style>
