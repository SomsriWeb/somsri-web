<script setup lang="ts">
import LineContact from './LineContact.vue';

// Keep sales numbers and the address as text on mobile Safari.
useHead({ meta: [{ name: 'format-detection', content: 'telephone=no, address=no' }] });

const mapDialog = ref<HTMLDialogElement>();
const mapViewport = ref<HTMLElement>();

function showMap() {
    mapDialog.value?.showModal();
    // On narrow phones, start with the factory pin and the turn into Soi 27 in view.
    const viewport = mapViewport.value;
    if (viewport) viewport.scrollLeft = Math.max((viewport.scrollWidth - viewport.clientWidth) / 2, viewport.scrollWidth * 0.89 - viewport.clientWidth);
}

const sales = [
    { name: 'คุณเม', phone: '083-908-8853' },
    { name: 'คุณเบล', phone: '083-908-8854' },
    { name: 'คุณการีม', phone: '063-421-6521' },
    { name: 'คุณแนน', phone: '095-454-6693' },
];

const questions = [
    {
        question: 'ยังไม่มีแบบเสื้อ สั่งผลิตได้ไหม',
        answer: 'ได้ สมศรีมีแบบเสื้อมาตรฐานและทรง Oversize ให้เลือก ทีม Artwork จัดแบบให้ฟรี หากต้องการทรงเฉพาะของแบรนด์ ส่งเสื้อตัวอย่างมาให้แกะแพทเทิร์นได้',
    },
    {
        question: 'สั่งผลิตขั้นต่ำกี่ตัว ต้องใช้งบเท่าไหร่',
        answer: 'เสื้อยืดขั้นต่ำ 150 ตัว เสื้อโปโลขั้นต่ำ 100 ตัว คิดแยกตามสีและแบบ เลือกผ้าและจำนวนเพื่อดูงบประมาณได้ทันที แม้ยังไม่มีโลโก้ ราคายังไม่รวม VAT 7%',
        link: 'ลองคำนวณราคา',
    },
    {
        question: 'มีค่าใช้จ่ายเพิ่มเติมอะไรบ้าง',
        answer: 'ถ้าทำทรงเฉพาะ มีค่าแกะแพทเทิร์น 500 บาท และค่าเกลี่ยไซซ์ 150 บาทต่อไซซ์ ส่วนเสื้อตัวอย่าง 1,000 บาทต่อตัวต่อแบบ นำไปหักเป็นส่วนลดเมื่อสั่งผลิตจริงได้',
    },
    {
        question: 'แบบเสื้อและโลโก้เป็นของใคร ติดป้ายแบรนด์ได้ไหม',
        answer: 'ในการผลิตแบบ OEM แบบเสื้อและโลโก้เป็นของเจ้าของแบรนด์ โรงงานผลิตตามรายละเอียดที่ตกลงกัน และติดป้ายคอ ป้ายไซซ์ และรายละเอียดแบรนด์ให้พร้อมขายได้',
    },
    {
        question: 'เสื้อแบรนด์ควรปักหรือสกรีน',
        answer: 'งานปักเหมาะกับโลโก้ที่ต้องการให้ดูมีมิติและทนทาน งานสกรีนเหมาะกับลายหลายสีหรือมีรายละเอียดซับซ้อน ราคาเสื้อยืดรวมสกรีน 1 สี 1 จุด ส่วนราคาเสื้อโปโลยังไม่รวมปักหรือสกรีน ทีมงานช่วยประเมินจากลายจริงได้',
    },
    {
        question: 'สั่งออนไลน์ได้ไหม ใช้เวลากี่วัน จัดส่งต่างจังหวัดไหม',
        answer: 'สั่งออนไลน์ได้ทุกขั้นตอน ตั้งแต่เลือกผ้าจนถึงอนุมัติตัวอย่าง ผลิตเฉลี่ย 14–21 วันทำการ จัดส่งทั่วประเทศ กรุงเทพฯ และปริมณฑลผ่าน Lalamove ต่างจังหวัดผ่าน J&T Express และ Flash Express',
    },
    {
        question: 'รับประกัน 90 วัน ครอบคลุมอะไรบ้าง',
        answer: 'ครอบคลุมปัญหาจากการตัดเย็บ งานสกรีน หรืองานปักที่เกิดจากความผิดพลาดของโรงงาน เช่น ตะเข็บหลุด สีลอก หรือแพทเทิร์นไม่ตรงตามแบบที่ตกลงกันไว้',
    },
];
</script>

<template>
    <section id="faq" class="bu-contact-inner brand-faq" aria-labelledby="brand-faq-title">
        <h2 id="brand-faq-title">คำถามที่เจ้าของแบรนด์ถามบ่อย</h2>
        <div>
            <details v-for="(item, i) in questions" :key="item.question" :open="i === 0">
                <summary>{{ item.question }}</summary>
                <p>
                    {{ item.answer }} <a v-if="item.link" href="#price">{{ item.link }}</a>
                </p>
            </details>
        </div>
    </section>

    <section id="factory" class="brand-factory" aria-labelledby="brand-factory-title">
        <div class="bu-contact-inner">
            <div class="factory-panel">
                <div class="factory-story">
                    <h2 id="brand-factory-title">คุณดูแลแบรนด์<br >เรื่องผลิตให้โรงงานเดียวดูแลจบ</h2>
                    <h3>ได้เสื้อพร้อมวางขาย</h3>
                    <p>ติดป้ายคอ ป้ายไซซ์ และรายละเอียดแบรนด์ให้</p>
                    <h3>ครบทุกขั้นตอนในที่เดียว</h3>
                    <p>ตัดเย็บ สกรีน ปัก พิมพ์ DTG และซับลิเมชัน</p>
                    <h3>ตรวจคุณภาพทุกล็อต</h3>
                    <p>ตรวจผ้าและงานพิมพ์ก่อนตัดเย็บ ตรวจไซซ์และตะเข็บก่อนแพ็ก</p>
                </div>
                <div class="factory-location">
                    <button type="button" class="factory-map" aria-label="ขยายแผนที่ทางเข้าโรงงานสมศรีมีเสื้อ" aria-haspopup="dialog" @click="showMap">
                        <svg class="factory-plan" viewBox="0 0 540 350" role="img" aria-label="จากถนนเพชรเกษม กลับรถหลังซอย 110 เข้าเพชรเกษม 106 แล้วเลี้ยวซ้ายที่เซเว่นแห่งที่ 3 เข้าซอย 27">
                            <g id="factory-route" font-family="DB Helvethaica X, sans-serif" font-size="19" font-weight="500" text-anchor="middle" fill="#352327">
                                <path fill="#e8dfda" d="M0 0H540V350H0z" />
                                <path fill="#d7dfcf" d="M364 103h110v65H364z" />
                                <path fill="#daccc6" d="M364 174h110v67H364z" />
                                <path stroke="white" stroke-width="14" fill="none" d="M109 0v241M196 0v241M356 0v241M486 0v241M196 95h290M109 174h87" />
                                <path stroke="white" stroke-width="42" d="M0 260h540" />
                                <path stroke="#d8b5ac" stroke-width="1.5" stroke-dasharray="8 6" d="M0 260h540" />
                                <g font-weight="700" font-size="18">
                                    <text transform="translate(94 134) rotate(-90)">เพชรเกษม 110</text>
                                    <text transform="translate(182 119) rotate(-90)">เพชรเกษม 108</text>
                                    <text transform="translate(504 161) rotate(-90)">พุทธมณฑลสาย 3</text>
                                    <text x="420" y="101">ซอย 30</text>
                                    <text x="420" y="141">หมู่บ้านศรีเพชร</text>
                                    <text x="420" y="223">ม.เอเชียอาคเนย์</text>
                                    <text x="151" y="225">ศูนย์อีซูซุ</text>
                                    <text x="267" y="123" fill="#981738" font-size="22">ซอย 27</text>
                                    <text transform="translate(339 170) rotate(-90)" fill="#981738" font-size="22">เพชรเกษม 106</text>
                                    <text x="290" y="180" fill="#6b504c">800 ม.</text>
                                </g>
                                <g fill="#fff" stroke="#af633a" stroke-width="1.8" stroke-linejoin="round">
                                    <circle cx="151" cy="195" r="14" stroke="none" />
                                    <path d="M142 193l3-5h12l3 5v6h-18zM142 193h18m-16 3h3m8 0h3" />
                                    <circle cx="420" cy="194" r="14" stroke="none" />
                                    <path d="M411 193l9-6 9 6zm3 2v5m6-5v5m6-5v5m-15 2h18" />
                                    <circle cx="175" cy="302" r="14" stroke="none" />
                                    <path d="M166 309h18m-16-2v-7h14v7m-16-7 9-6 9 6zm8 8v-5h2v5" />
                                </g>
                                <g fill="#a52241">
                                    <rect x="190" y="12" width="170" height="35" rx="8" />
                                    <text x="275" y="36" font-size="23" font-weight="700" fill="#fff">โรงงานสมศรีมีเสื้อ</text>
                                    <path d="M275 95c-7-10-17-18-17-28a17 17 0 1 1 34 0c0 10-10 18-17 28z" stroke="white" stroke-width="2" />
                                    <circle cx="275" cy="67" r="6" fill="white" />
                                    <path d="M519 271H94a10.5 10.5 0 0 1 0-21h250q12 0 12-12V107q0-12-12-12h-69" fill="none" stroke="#a52241" stroke-width="6" stroke-linecap="round" />
                                    <path d="M414 263l-14 8 14 8M234 263l-14 8 14 8M230 242l14 8-14 8M348 186l8-14 8 14M313 87l-14 8 14 8" stroke="white" stroke-width="1.5" stroke-linejoin="round" />
                                    <text x="41" y="267" font-size="20" font-weight="700">กลับรถ</text>
                                </g>
                                <text x="56" y="225">← นครปฐม</text>
                                <text x="173" y="336">วัดอุดมรังสี</text>
                                <text x="303" y="336">สำนักงานเขตหนองแขม</text>
                                <text x="362" y="306" font-size="22" font-weight="700">ถนนเพชรเกษม</text>
                                <text x="492" y="306">บางแค →</text>
                                <rect x="367" y="27" width="104" height="51" rx="9" fill="white" />
                                <text x="419" y="49" font-weight="700" font-size="20">เซเว่นที่ 3</text>
                                <text x="419" y="69" fill="#a52241" font-weight="700" font-size="20">เลี้ยวซ้าย</text>
                            </g>
                        </svg>
                        <span class="factory-zoom">
                            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                                <circle cx="10" cy="10" r="7" />
                                <path d="m16 16 5 5m-11-14v6m-3-3h6" />
                            </svg>
                            ขยายแผนที่
                        </span>
                    </button>
                    <dialog ref="mapDialog" class="factory-dialog" aria-label="แผนที่ทางเข้าโรงงานสมศรีมีเสื้อ" @click.self="mapDialog?.close()">
                        <div class="factory-dialog-header">
                            <strong>แผนที่ทางเข้าโรงงาน</strong>
                            <button type="button" aria-label="ปิดแผนที่" @click="mapDialog?.close()">×</button>
                        </div>
                        <div ref="mapViewport" class="factory-viewport" tabindex="0" role="region" aria-label="เลื่อนเพื่อดูเส้นทาง">
                            <svg class="factory-plan" viewBox="0 0 540 350" aria-hidden="true"><use href="#factory-route" /></svg>
                        </div>
                        <p class="factory-pan-hint">เลื่อนซ้ายหรือขวาเพื่อดูเส้นทางทั้งหมด</p>
                    </dialog>
                    <div class="factory-address">
                        <p><strong>มาจากบางแค</strong> กลับรถหลังซอยเพชรเกษม 110 เลี้ยวซ้ายเข้าเพชรเกษม 106 ตรงไป 800 เมตร ถึงเซเว่นที่ 3 เลี้ยวซ้ายเข้าซอย 27</p>
                        <h3>บริษัท สมศรีการ์เมนท์ จำกัด</h3>
                        <p>1033/6 ถนนเพชรเกษม 106 แขวงหนองค้างพลู เขตหนองแขม กรุงเทพฯ 10160</p>
                        <div class="factory-phones">
                            <div v-for="person in sales" :key="person.phone">
                                <span>{{ person.name }} ฝ่ายขาย</span><strong>{{ person.phone }}</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="contact" class="brand-invite" aria-labelledby="brand-invite-title">
        <div class="bu-contact-inner">
            <div>
                <h2 id="brand-invite-title">เล่าไอเดียแบรนด์ของคุณให้เราฟัง</h2>
                <p>ยังไม่มีแบบ ไม่แน่ใจเรื่องผ้า ทีมสมศรีช่วยแนะนำให้ฟรี</p>
            </div>
            <LineContact class="brand-consult" target="_blank" rel="noopener noreferrer">
                <Icon name="simple-icons:line" mode="svg" size="28" aria-hidden="true" />
                ปรึกษาฟรีทาง LINE
            </LineContact>
        </div>
    </section>
</template>

<style scoped>
.brand-uniform-v2 .bu-contact-inner {
    box-sizing: border-box;
    margin: 0 auto;
    max-width: 1200px;
    padding: 44px 24px;
}
.bu-contact-inner h2,
.bu-contact-inner h3,
.bu-contact-inner p {
    margin: 0;
}
.bu-contact-inner h2 {
    font-size: clamp(32px, 3.4vw, 46px);
    line-height: 1.1;
    font-weight: 700;
}
.bu-contact-inner p {
    font-size: 22px;
    line-height: 1.25;
}
.bu-contact-inner h3,
.brand-faq summary {
    font-size: clamp(24px, 2.2vw, 28px);
    line-height: 1.15;
    font-weight: 700;
}
.brand-faq {
    display: grid;
    grid-template-columns: 2fr 3fr;
    gap: 40px;
}
.brand-faq details {
    border-top: 1px solid #e9b8c2;
}
.brand-faq details:last-child {
    border-bottom: 1px solid #e9b8c2;
}
.brand-faq summary {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 16px 4px 16px 0;
    list-style: none;
}
.brand-faq summary::-webkit-details-marker {
    display: none;
}
.brand-faq summary::after {
    content: '';
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    background:
        linear-gradient(#a52241 0 0) center/100% 2px no-repeat,
        linear-gradient(#a52241 0 0) center/2px 100% no-repeat;
}
.brand-faq details[open] summary::after {
    transform: rotate(45deg);
}
.brand-faq summary:hover {
    color: #a52241;
}
.brand-faq p {
    padding: 0 22px 20px 0;
}
.brand-faq a {
    font-weight: 700;
}
.brand-factory {
    background: #f6f4f3;
}
.factory-panel {
    display: grid;
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 8px 28px rgb(57 27 34 / 6%);
}
.factory-story {
    background: #590d23;
    color: white;
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: clamp(200px, 25vw, 300px) clamp(24px, 3vw, 40px) 36px;
}
.factory-story::before {
    content: '';
    position: absolute;
    z-index: -1;
    inset: 0 0 auto;
    height: 64%;
    background:
        linear-gradient(0deg, #590d23 0%, #590d23bd 24%, transparent 70%),
        url('/brand-uniform-v2/images/factory-sewing.jpg') center top/cover no-repeat;
}
.factory-story h2 {
    font-size: clamp(30px, 2.8vw, 39px);
    line-height: 1.14;
    text-shadow: 0 2px 8px rgb(42 5 16 / 30%);
}
.factory-story h3 {
    margin: 18px 0 4px;
}
.factory-story p {
    color: #fff4eb;
}
.factory-map,
.factory-viewport .factory-plan,
.factory-map .factory-plan {
    width: 100%;
    height: auto;
    display: block;
}
.factory-map {
    padding: 0;
    position: relative;
    border: none;
    background: #e8dfda;
    cursor: zoom-in;
}
.factory-zoom {
    display: inline-flex;
    gap: 5px;
    align-items: center;
    position: absolute;
    top: 4%;
    left: 2%;
    padding: 5px 10px;
    border-radius: 8px;
    font:
        700 clamp(17px, 1.6vw, 21px) / 1.15 'DB Helvethaica X',
        sans-serif;
    color: #a52241;
    background: white;
    box-shadow: 0 2px 5px #590d2320;
}
.factory-map:hover .factory-zoom {
    background: #a52241;
    color: white;
}
.factory-dialog {
    padding: 0;
    box-sizing: border-box;
    width: min(96vw, 980px, 128dvh);
    max-height: 95dvh;
    max-width: 96vw;
    margin: auto;
    overflow: auto;
    border: 0;
    border-radius: 16px;
    background: white;
}
.factory-dialog::backdrop {
    background: rgb(39 11 21 / 68%);
}
.factory-dialog-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 8px 4px 18px;
    position: sticky;
    top: 0;
    background: white;
}
.factory-dialog-header button {
    border: 0;
    background: transparent;
    font: 400 30px/1 sans-serif;
    color: #a52241;
    width: 44px;
    height: 44px;
    cursor: pointer;
}
.factory-viewport {
    overflow-x: auto;
    overscroll-behavior-x: contain;
}
.factory-viewport .factory-plan {
    min-width: 600px;
}
.factory-pan-hint {
    display: none;
}
@media (max-width: 625px) {
    .factory-pan-hint {
        display: block;
        margin: 0;
        padding: 9px;
        text-align: center;
        font-size: 20px;
        color: #654e50;
    }
}
.factory-address {
    padding: 18px clamp(20px, 2.5vw, 32px) 24px;
}
.factory-address h3 {
    margin: 12px 0 2px;
}
.factory-address p {
    font-size: 21px;
}
.factory-phones {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px 10px;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid #efe2e4;
    font-size: 24px;
    line-height: 1.16;
}
.factory-phones span {
    display: block;
    color: #684d55;
    font-size: 20px;
}
.brand-invite {
    background: #a52241;
    color: white;
}
.brand-invite .bu-contact-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    padding-right: 76px;
}
.brand-invite p {
    margin-top: 12px;
    font-size: 24px;
}
.brand-invite .brand-consult {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 14px 26px;
    border-radius: 10px;
    font-size: 26px;
    font-weight: 700;
    background: white;
    color: #a52241;
    text-decoration: none;
    white-space: nowrap;
}
.brand-invite .brand-consult:hover {
    background: #fff2e9;
}
@media (max-width: 840px) {
    .brand-faq,
    .factory-panel {
        grid-template-columns: 1fr;
    }
    .brand-faq {
        gap: 22px;
    }
    .brand-invite .bu-contact-inner {
        flex-direction: column;
        align-items: flex-start;
        padding-right: 24px;
    }
    .factory-story {
        padding: 32vw 24px 28px;
    }
}
@media (max-width: 640px) {
    .brand-uniform-v2 .bu-contact-inner {
        padding: 34px 16px;
    }
    .brand-faq p,
    .factory-story p {
        font-size: 21px;
    }
    .factory-panel {
        border-radius: 16px;
    }
    .factory-story {
        padding: 47vw 20px 26px;
    }
    .factory-address {
        padding: 14px 16px 20px;
    }
    .brand-invite .brand-consult {
        font-size: 24px;
        padding: 12px 18px;
    }
}
</style>
