<script setup lang="ts">
import HeadbandDesigner from '~/components/HeadbandDesigner.vue';
import HeadbandPricing from '~/components/HeadbandPricing.vue';
import { headbandLowPrice, headbandHighPrice, headbandStartingPrices, headbandFabricWeights, headbandPriceNote } from '~/lib/headbandPricing';
import { LINE_LINK } from '~/lib/lineLink';

const lineLink = inject<string>(LINE_LINK);
const faqs = [
    { question: 'รับทำผ้าโพกหัวขั้นต่ำกี่ชิ้น?', answer: 'เริ่มต้น 100 ชิ้น เลือกขนาดและเนื้อผ้าได้ ราคาต่อชิ้นจะถูกลงที่ 500 และ 1,000 ชิ้น' },
    {
        question: 'พิมพ์ลายเต็มผืนหลายสีได้ไหม?',
        answer: 'ได้ ใช้การพิมพ์ซับลิเมชันซึ่งไม่จำกัดจำนวนสี รองรับทั้งโลโก้ ภาพถ่าย กราฟิก และการไล่เฉดสีเต็มผืน หมึกซึมเข้าเส้นใย ลายจึงไม่หลุดลอก',
    },
    {
        question: 'ผ้าโพกหัวควรใช้ผ้าอะไร?',
        answer: 'ถ้าอยากได้ผ้าพลิ้วเบาใส่ง่ายเลือกไหมอิตาลี ถ้าอยากได้ความเงาดูหรูเลือกซาติน ถ้าต้องการผ้าหนาและคุมงบสำหรับงานแจกเลือกโพลีเอสเตอร์ 250 แกรม',
    },
    {
        question: 'ขนาดไหนเหมาะกับการโพกหัว?',
        answer: 'ขนาด 38 × 76 ซม. พับแล้วคาดผมหรือผูกคอได้พอดี ขนาด 75 × 150 ซม. คลุมผมหรือคลุมไหล่ได้ ส่วน 30 × 30 ซม. เหมาะเป็นผ้าเช็ดหน้า ผูกข้อมือ หรือผูกหูกระเป๋า',
    },
    {
        question: 'ต้องเตรียมไฟล์แบบไหน?',
        answer: 'แนะนำไฟล์เวกเตอร์ เช่น AI, EPS หรือ PDF พร้อมรหัสสีของแบรนด์ ถ้าใช้ PNG หรือ JPG ควรละเอียดพอกับขนาดพิมพ์จริง ถ้ายังไม่มีแบบ ส่งแค่โลโก้หรือรูปตัวอย่างมาให้ทีมออกแบบช่วยจัดได้',
    },
    {
        question: 'ผ้าโพกหัวกับผ้าบัฟต่างกันอย่างไร?',
        answer: 'ผ้าโพกหัวเป็นผ้าผืนแบนที่ต้องพับและผูกเอง ส่วนผ้าบัฟเย็บเป็นทรงท่อ สวมได้ทันที เหมาะกับงานวิ่งและกีฬากลางแจ้ง ถ้าสนใจทรงสามเหลี่ยมหรือผ้าบัฟ ทักไลน์ให้ทีมงานประเมินราคาได้',
    },
    { question: 'ได้เห็นตัวอย่างก่อนผลิตจริงไหม?', answer: 'ได้ เราส่งตัวอย่างให้ดูและอนุมัติก่อนทุกครั้ง แล้วจึงเริ่มผลิตจริง' },
];

useSeoMeta({
    robots: 'index, follow, max-image-preview:large',
    themeColor: '#A52241',
    ogType: 'website',
    ogLocale: 'th_TH',
    ogSiteName: 'สมศรีมีเสื้อ',
    ogUrl: 'https://somsritshirt.com/headband',
});

useHead({
    link: [
        { rel: 'preload', as: 'image', href: '/headband/images/hero.webp' },
        { rel: 'icon', href: '/headband/logo.svg', type: 'image/svg+xml' },
    ],
    script: [
        {
            type: 'application/ld+json',
            textContent: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'Service',
                        '@id': 'https://somsritshirt.com/headband#service',
                        name: 'รับผลิตผ้าโพกหัว',
                        serviceType: 'ผลิตผ้าโพกหัว ผ้าพันคอ และผ้าเช็ดหน้าพิมพ์ลายตามแบบ',
                        provider: { '@id': 'https://somsritshirt.com/#org' },
                        areaServed: { '@type': 'Country', name: 'Thailand' },
                        description:
                            'รับทำผ้าโพกหัว ผ้าพันคออเนกประสงค์ สำหรับองค์กร กลุ่มกิจกรรม หรือทำเป็นของที่ระลึก ออกแบบลายพิมพ์ได้ไม่จำกัดสี ขั้นต่ำ 100 ชิ้น ออกแบบฟรี',
                        offers: {
                            '@type': 'AggregateOffer',
                            priceCurrency: 'THB',
                            lowPrice: String(headbandLowPrice),
                            highPrice: String(headbandHighPrice),
                            description: `ราคาต่อชิ้นตามขนาด เนื้อผ้า และจำนวน ${headbandPriceNote}`,
                        },
                    },
                    {
                        '@type': 'BreadcrumbList',
                        itemListElement: [
                            { '@type': 'ListItem', position: 1, name: 'หน้าหลัก', item: 'https://somsritshirt.com/' },
                            { '@type': 'ListItem', position: 2, name: 'สินค้าอื่น ๆ', item: 'https://somsritshirt.com/other-product' },
                            { '@type': 'ListItem', position: 3, name: 'รับผลิตผ้าโพกหัว', item: 'https://somsritshirt.com/headband' },
                        ],
                    },
                    {
                        '@type': 'FAQPage',
                        mainEntity: faqs.map(({ question, answer }) => ({
                            '@type': 'Question',
                            name: question,
                            acceptedAnswer: { '@type': 'Answer', text: answer },
                        })),
                    },
                ],
            }),
        },
    ],
});

const clients = [
    { src: '/headband/images/client-ttcolor.webp', alt: 'Tattoo Colour', width: 104, height: 84 },
    { src: '/headband/images/client-plc.webp', alt: 'Polycat', width: 113, height: 84 },
    { src: '/headband/images/client-sr.webp', alt: 'Smallroom', width: 87, height: 84 },
    { src: '/headband/images/client-nk.webp', alt: 'Nike', width: 101, height: 90 },
    { src: '/headband/images/client-scb.webp', alt: 'ธนาคารไทยพาณิชย์ SCB', width: 121, height: 61 },
    { src: '/headband/images/client-flash.webp', alt: 'Flash Express', width: 118, height: 61 },
    { src: '/headband/images/client-ct.webp', alt: 'เซ็นทรัล', width: 71, height: 82 },
    { src: '/headband/images/client-gg.webp', alt: 'Google', width: 75, height: 77 },
    { src: '/headband/images/client-hd.webp', alt: 'Honda', width: 147, height: 39 },
    { src: '/headband/images/client-tyt.webp', alt: 'Toyota', width: 141, height: 56 },
    { src: '/headband/images/client-bacc.webp', alt: 'หอศิลปวัฒนธรรมแห่งกรุงเทพมหานคร', width: 104, height: 61 },
    { src: '/headband/images/client-u_cu.webp', alt: 'จุฬาลงกรณ์มหาวิทยาลัย', width: 64, height: 90 },
    { src: '/headband/images/client-u_ku.webp', alt: 'มหาวิทยาลัยเกษตรศาสตร์', width: 76, height: 77 },
];

const uses = [
    { src: '/headband/images/use-hair.webp', alt: 'ผ้าโพกหัวคาดผมสีกรมท่าพิมพ์ลาย', width: 640, height: 508, caption: 'คาดผม โพกหัว' },
    { src: '/headband/images/use-neck.webp', alt: 'ผ้าพันคอสีขาวผูกคอกับเสื้อยืด', width: 640, height: 508, caption: 'ผูกคอ' },
    { src: '/headband/images/use-bag.webp', alt: 'ผ้าผูกตกแต่งหูกระเป๋าผ้า', width: 640, height: 500, caption: 'ผูกหูกระเป๋า' },
    { src: '/headband/images/use-waist.webp', alt: 'ผ้าพิมพ์ลายผูกเอวกางเกงยีนส์', width: 640, height: 502, caption: 'ผูกเอวกางเกง' },
    { src: '/headband/images/use-top.webp', alt: 'ผ้าผืนใหญ่พันเป็นเสื้อเกาะอก', width: 640, height: 500, caption: 'พันเป็นเสื้อ' },
    { src: '/headband/images/use-picnic.webp', alt: 'ผ้าสี่เหลี่ยมพิมพ์ลายใช้ปูโต๊ะ', width: 640, height: 500, caption: 'ปูโต๊ะ ปิกนิก' },
];

const reviews = [
    { src: '/headband/images/review-1.webp', alt: 'รีวิวลูกค้า: แนะนำ บริการดี QC ละเอียด', width: 641, height: 225 },
    { src: '/headband/images/review-4.webp', alt: 'รีวิวลูกค้า: สั่งเสื้อลายสกรีน ผ้าดี ให้คำปรึกษาดี', width: 642, height: 240 },
    { src: '/headband/images/review-3.webp', alt: 'รีวิวลูกค้า: ผ้านุ่ม ซักแล้วไม่ยืด', width: 635, height: 212 },
    { src: '/headband/images/review-2.webp', alt: 'รีวิวลูกค้า: พนักงานพูดเพราะ ตรงตามที่สนใจ', width: 642, height: 166 },
    { src: '/headband/images/review-5.webp', alt: 'รีวิวลูกค้าสมศรีมีเสื้อ', width: 645, height: 225 },
    { src: '/headband/images/review-6.webp', alt: 'รีวิวลูกค้าสมศรีมีเสื้อ', width: 637, height: 237 },
    { src: '/headband/images/review-7.webp', alt: 'รีวิวลูกค้าสมศรีมีเสื้อ', width: 641, height: 255 },
];

const fabrics = [
    {
        src: '/headband/images/fabric-italy.webp',
        alt: 'เนื้อผ้าไหมอิตาลีผิวกึ่งเงากึ่งด้าน',
        width: 800,
        height: 600,
        name: 'ผ้าไหมอิตาลี (Italy Silk)',
        description: 'กึ่งเงากึ่งด้าน เรียบเนียน พลิ้ว น้ำหนักเบา ระบายอากาศดี',
        suitableFor: 'ผ้าโพกหัวและผ้าพันคอที่ใส่ได้ทุกวัน',
    },
    {
        src: '/headband/images/fabric-satin.webp',
        alt: 'เนื้อผ้าซาตินผิวเงางาม',
        width: 800,
        height: 600,
        name: 'ผ้าซาติน (Satin Silk)',
        description: 'เงางาม นุ่มลื่น ดูหรู สีสะท้อนแสงสวยเวลาถ่ายรูป',
        suitableFor: 'ของพรีเมียม ของขวัญลูกค้า สินค้าแฟชั่น',
    },
    {
        src: '/headband/images/fabric-poly.webp',
        alt: 'ตัวอย่างลายพิมพ์ซ้ำบนผ้าเนื้อด้านสีกรมท่า',
        caption: 'ภาพตัวอย่างลายพิมพ์',
        width: 800,
        height: 600,
        name: 'ผ้าโพลีเอสเตอร์ (Polyester)',
        description: 'หนาที่สุดในสามผ้า ยับยาก แห้งไว พิมพ์สีสดชัด ราคาประหยัดที่สุด',
        suitableFor: 'ของแจกจำนวนมาก งานอีเวนต์ ผ้าเช็ดหน้า',
    },
];
</script>

<template>
    <div class="headband-lp">
        <svg width="0" height="0" style="position: absolute" aria-hidden="true">
            <symbol id="i-line" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="24" fill="#fff" />
                <path
                    fill="#06C755"
                    d="M24 11c-8.3 0-15 5.4-15 12.1 0 6 5.3 11 12.5 11.9.5.1 1.1.3 1.3.7.2.4.1.9.1 1.3l-.2 1.3c-.1.4-.3 1.5 1.3.8 1.6-.7 8.7-5.1 11.8-8.8 2.2-2.4 3.2-4.8 3.2-7.3C39 16.4 32.3 11 24 11Z"
                />
                <path
                    fill="#fff"
                    d="M16.4 26.4h-3a.8.8 0 0 1-.8-.8v-5.9a.8.8 0 1 1 1.6 0v5.1h2.2a.8.8 0 1 1 0 1.6Zm3.1-.8a.8.8 0 1 1-1.6 0v-5.9a.8.8 0 1 1 1.6 0v5.9Zm7.2 0a.8.8 0 0 1-1.4.5l-3-4.1v3.6a.8.8 0 1 1-1.6 0v-5.9a.8.8 0 0 1 1.4-.5l3 4.1v-3.6a.8.8 0 1 1 1.6 0v5.9Zm4.8-3.7a.8.8 0 1 1 0 1.6h-2.2v1.3h2.2a.8.8 0 1 1 0 1.6h-3a.8.8 0 0 1-.8-.8v-5.9c0-.4.4-.8.8-.8h3a.8.8 0 1 1 0 1.6h-2.2v1.4h2.2Z"
                />
            </symbol>
            <path id="pz" d="M7-18C-1-15-12-8-12 3-12 11-5 15 1 15 8 15 12 10 12 4 12-3 6-6 4-10 3-13 4-16 7-18Z" />
        </svg>

        <section class="hero" aria-labelledby="h">
            <div class="in">
                <div class="pic">
                    <img
                        src="/headband/images/hero.webp"
                        alt="ผู้หญิงโพกผ้าโพกหัวพิมพ์ลายผลไม้สีส้ม"
                        width="704"
                        height="1080"
                        fetchpriority="high"
                    >
                </div>
                <div class="txt">
                    <h1 id="h"><span class="nw">รับผลิตผ้าโพกหัว</span> <span class="nw">พิมพ์ลายตามแบบ</span>ของคุณ</h1>
                    <p class="lead">
                        โรงงานรับทำผ้าโพกหัวและผ้าพันคอ พิมพ์เต็มผืนไม่จำกัดสี ใช้โพกผม พันคอ พันหูกระเป๋า หรือเป็นผ้าเช็ดหน้าก็ได้ เหมาะกับองค์กร
                        กลุ่มกิจกรรม และของที่ระลึก มีแค่โลโก้ก็เริ่มได้ ทีมเราออกแบบให้ฟรี
                    </p>
                    <div class="acts">
                        <a class="btn btn-line xl" :href="lineLink" target="_blank" rel="noopener">
                            <svg aria-hidden="true"><use href="#i-line" /></svg>
                            ทักไลน์ ขอใบเสนอราคา
                        </a>
                        <a class="btn btn-w" href="#price">คำนวณราคา</a>
                    </div>
                    <dl class="facts">
                        <div>
                            <dt>ขั้นต่ำ</dt>
                            <dd>100 ชิ้น</dd>
                        </div>
                        <div>
                            <dt>1,000 ชิ้นขึ้นไป เริ่ม</dt>
                            <dd>{{ headbandLowPrice }} บาท/ชิ้น</dd>
                        </div>
                        <div>
                            <dt>เลือกได้</dt>
                            <dd>3 ผ้า 3 ขนาด</dd>
                        </div>
                        <div>
                            <dt>รับประกัน</dt>
                            <dd>90 วัน</dd>
                        </div>
                    </dl>
                </div>
            </div>
            <svg class="trim" aria-hidden="true">
                <defs>
                    <pattern id="tr" width="72" height="46" patternUnits="userSpaceOnUse">
                        <g fill="#EA9860">
                            <use href="#pz" transform="translate(18 23)" />
                            <use href="#pz" transform="translate(54 23) rotate(180)" />
                        </g>
                        <g fill="#fff">
                            <circle cx="36" cy="23" r="3" />
                            <circle cx="0" cy="23" r="3" />
                            <circle cx="72" cy="23" r="3" />
                        </g>
                        <g fill="#5A1424">
                            <circle cx="18" cy="27" r="4" />
                            <circle cx="54" cy="19" r="4" />
                        </g>
                        <path d="M0 3.500H72M0 42.500H72" stroke="#EA9860" stroke-width="1.500" stroke-dasharray="2 4" />
                    </pattern>
                </defs>
                <rect width="100%" height="46" fill="url(#tr)" />
            </svg>
        </section>
        <div class="wrap">
            <nav class="crumb" aria-label="breadcrumb">
                <NuxtLink to="/">หน้าหลัก</NuxtLink> › <NuxtLink to="/other-product">สินค้าอื่น ๆ</NuxtLink> › รับผลิตผ้าโพกหัว
            </nav>
            <div class="trust">
                <h2 style="font-size: 24px">แบรนด์และองค์กรที่เคยผลิตกับสมศรี</h2>
                <div class="logos">
                    <img
                        v-for="item in clients"
                        :key="item.src"
                        :src="item.src"
                        :alt="item.alt"
                        :width="item.width"
                        :height="item.height"
                        loading="lazy"
                    >
                </div>
            </div>
        </div>

        <HeadbandDesigner />

        <section class="sec tint" aria-labelledby="u">
            <div class="wrap">
                <div class="head">
                    <h2 id="u">ไอเดียการใช้งานผ้าโพกหัวและผ้าพันคอ</h2>
                    <p>ผ้าโพกศีรษะอเนกประสงค์ผืนเดียวใช้ได้หลายแบบ คนรับหยิบไปใช้ต่อได้จริง โลโก้ของคุณจึงถูกเห็นบ่อยกว่าของแจกที่ใช้ครั้งเดียว</p>
                </div>
                <div class="uses">
                    <figure v-for="item in uses" :key="item.src">
                        <img :src="item.src" :alt="item.alt" :width="item.width" :height="item.height" loading="lazy" >
                        <figcaption>{{ item.caption }}</figcaption>
                    </figure>
                </div>
                <ul class="for">
                    <li>
                        <h3>งานอีเวนต์และองค์กร</h3>
                        <p>คอนเสิร์ต รับน้อง สัมมนา แยกสีตามทีมหรือโซนได้ง่าย</p>
                    </li>
                    <li>
                        <h3>งานวิ่งและกลางแจ้ง</h3>
                        <p>ใส่ใน Race Pack หรือให้ทีมสตาฟผูกเป็นสัญลักษณ์เดียวกัน</p>
                    </li>
                    <li>
                        <h3>สินค้าแบรนด์และศิลปิน</h3>
                        <p>ออกคอลเลกชันลายพิเศษขายคู่กับเสื้อ ในราคาที่แฟน ๆ ซื้อง่าย</p>
                    </li>
                </ul>
            </div>
        </section>

        <section id="fabric" class="sec fabric-section" aria-labelledby="f">
            <div class="wrap">
                <div class="head">
                    <h2 id="f">เนื้อผ้ายอดนิยมสำหรับทำผ้าโพกหัว</h2>
                    <p>ทั้งสามผ้ารองรับงานพิมพ์ลายเต็มผืน ต่างกันที่ความเงา ความหนา และราคา</p>
                </div>
                <div class="fabs">
                    <article v-for="(item, index) in fabrics" :key="item.src">
                        <img :src="item.src" :alt="item.alt" :width="item.width" :height="item.height" loading="lazy" >
                        <h3>{{ item.name }}</h3>
                        <span class="g">{{ headbandFabricWeights[index] }} แกรม</span>
                        <span v-if="item.caption" class="note"> · {{ item.caption }}</span>
                        <p>{{ item.description }}</p>
                        <dl>
                            <dt>เหมาะกับ</dt>
                            <dd>{{ item.suitableFor }}</dd>
                            <dt>ราคา</dt>
                            <dd>เริ่ม {{ headbandStartingPrices[index] }} บาท/ชิ้น (30 × 30 ซม. 1,000 ชิ้นขึ้นไป)</dd>
                        </dl>
                    </article>
                </div>
            </div>
        </section>

        <section class="sec sizes" aria-labelledby="s">
            <div class="wrap">
                <div class="head"><h2 id="s">เทียบขนาดผ้าโพกหัว 3 แบบ ตามสัดส่วนจริง</h2></div>
                <svg
                    viewBox="0 0 330 90"
                    role="img"
                    aria-label="ภาพเทียบขนาดผ้า 30×30, 38×76 และ 75×150 เซนติเมตรตามสัดส่วนจริง"
                    font-family="DB Helvethaica X,sans-serif"
                    font-weight="700"
                    text-anchor="middle"
                >
                    <g stroke-width=".7" stroke-dasharray="2 1.500">
                        <rect x="4" y="53" width="30" height="30" fill="#EA9860" />
                        <rect x="6" y="55" width="26" height="26" fill="none" stroke="#fff" />
                        <rect x="62" y="45" width="76" height="38" fill="#AE6437" />
                        <rect x="64" y="47" width="72" height="34" fill="none" stroke="#fff" />
                        <rect x="166" y="8" width="150" height="75" fill="#A52241" />
                        <rect x="168" y="10" width="146" height="71" fill="none" stroke="#fff" />
                    </g>
                    <g fill="#fff">
                        <text x="100" y="67" font-size="10">38 × 76</text>
                        <text x="241" y="50" font-size="14">75 × 150</text>
                    </g>
                    <text x="19" y="48" font-size="8" fill="#2E3440">30 × 30</text>
                </svg>
                <div class="szl">
                    <div>
                        <h3>30 × 30 ซม.</h3>
                        <p>ผ้าเช็ดหน้า ผูกข้อมือ ผูกหูกระเป๋า ใส่ซองแจกง่าย</p>
                    </div>
                    <div>
                        <h3>38 × 76 ซม.</h3>
                        <p>พับคาดผม ผูกคอ ผูกเอว เป็นขนาดที่ใช้โพกหัวได้คล่อง</p>
                    </div>
                    <div>
                        <h3>75 × 150 ซม.</h3>
                        <p>คลุมผม คลุมไหล่ พันเป็นเสื้อ มีพื้นที่วางลายมากที่สุด</p>
                    </div>
                </div>
                <p class="note" style="margin-top: 18px">อยากได้ขนาดอื่น ทรงสามเหลี่ยม หรือผ้าบัฟ ทักไลน์ให้ทีมงานประเมินราคาได้</p>
            </div>
        </section>

        <HeadbandPricing />

        <section class="sec tint" aria-labelledby="t">
            <div class="wrap two">
                <img
                    src="/headband/images/pattern.webp"
                    alt="ตัวอย่างการนำโลโก้มาเรียงเป็นลายซ้ำบนผ้าและผูกกับกระเป๋า"
                    width="1200"
                    height="800"
                    loading="lazy"
                >
                <div>
                    <h2 id="t">เทคนิคการพิมพ์ผ้าโพกหัว สีเข้าเส้นใย ไม่หลุดลอก</h2>
                    <ul class="ck">
                        <li><b>ไม่จำกัดสี</b> พิมพ์ระบบดิจิทัลแบบซับลิเมชัน ไล่เฉด กราฟิกซับซ้อน หรือภาพถ่ายก็พิมพ์ได้</li>
                        <li><b>ทนซักทนรีด</b> ความร้อนเปลี่ยนหมึกเป็นไอแล้วซึมเข้าเส้นใย ไม่ได้เคลือบอยู่บนผิวผ้า</li>
                        <li><b>ไฟล์ที่แนะนำ</b> AI, EPS หรือ PDF แบบเวกเตอร์ พร้อมรหัสสีแบรนด์</li>
                        <li><b>ยังไม่มีไฟล์</b> ส่งโลโก้หรือรูปที่ชอบมา ทีม Artwork จัดลายให้ฟรี แก้ได้ 3 ครั้ง</li>
                    </ul>
                </div>
            </div>
        </section>

        <section id="steps" class="sec" aria-labelledby="st">
            <div class="wrap">
                <div class="head"><h2 id="st">ขั้นตอนการสั่งทำผ้าโพกหัว</h2></div>
                <ol class="steps">
                    <li>
                        <h3>ทักไลน์ บอกโจทย์</h3>
                        <p>ส่งสเปกหรือรูปตัวอย่าง บอกจำนวนและวันที่ต้องใช้</p>
                    </li>
                    <li>
                        <h3>รับแบบและใบเสนอราคา</h3>
                        <p>มัดจำ 50% เพื่อเริ่มงาน ยอดต่ำกว่า 50,000 บาทชำระเต็มจำนวน</p>
                    </li>
                    <li>
                        <h3>ดูตัวอย่างก่อนผลิต</h3>
                        <p>เราส่งตัวอย่างให้อนุมัติก่อนทุกครั้ง แล้วจึงผลิตจริง</p>
                    </li>
                    <li>
                        <h3>ผลิต ตรวจ และจัดส่ง</h3>
                        <p>ตรวจคุณภาพก่อนแพ็ก ส่งได้ทั่วประเทศ รับประกัน 90 วัน</p>
                    </li>
                </ol>
                <p style="margin-top: 26px"><NuxtLink to="/how-to-order">ดูขั้นตอนแบบละเอียด</NuxtLink></p>
            </div>
        </section>

        <section class="sec" aria-labelledby="r" style="padding-top: 0">
            <div class="wrap">
                <div class="head">
                    <h2 id="r">ลูกค้าพูดถึงสมศรีว่าอย่างไร</h2>
                    <p>รีวิวจริงจากลูกค้าที่สั่งผลิตเสื้อกับเรา</p>
                </div>
                <div class="revs" tabindex="0" aria-label="รีวิวลูกค้า เลื่อนดูด้านข้าง">
                    <figure v-for="item in reviews" :key="item.src">
                        <img :src="item.src" :alt="item.alt" :width="item.width" :height="item.height" loading="lazy" >
                    </figure>
                </div>
            </div>
        </section>

        <section id="faq" class="sec tint" aria-labelledby="q1">
            <div class="wrap">
                <div class="head"><h2 id="q1">คำถามที่พบบ่อย</h2></div>
                <div class="faq">
                    <details v-for="(faq, index) in faqs" :key="faq.question" :open="index === 0">
                        <summary>{{ faq.question }}</summary>
                        <div>{{ faq.answer }}</div>
                    </details>
                </div>
                <p style="margin-top: 24px">
                    อ่านต่อ: <NuxtLink to="/how-to-design-custom-printed-bandanas">ออกแบบผ้าโพกหัวพิมพ์ลายให้สวยและใช้ได้จริง</NuxtLink>
                </p>
            </div>
        </section>

        <section class="end" aria-labelledby="e">
            <svg class="trim" aria-hidden="true"><rect width="100%" height="46" fill="url(#tr)" /></svg>
            <div class="wrap">
                <div class="in">
                    <h2 id="e">ส่งโลโก้มา เดี๋ยวเราจัดลายให้ดู</h2>
                    <p>บอกแค่ใช้งานอะไร กี่ชิ้น และต้องใช้วันไหน ทีมงานช่วยเลือกผ้าและขนาดให้ ปรึกษาฟรี</p>
                    <a class="btn btn-line xl" :href="lineLink" target="_blank" rel="noopener">
                        <svg aria-hidden="true"><use href="#i-line" /></svg>
                        แอดไลน์ @somsritshirt
                    </a>
                    <p class="tel">
                        หรือโทร <a href="tel:0839088853">083-908-8853</a> (คุณเม) · <a href="tel:0839088854">083-908-8854</a> (คุณเบล) ·
                        <a href="tel:0634216521">063-421-6521</a> (คุณการีม) · <a href="tel:0954546693">095-454-6693</a> (คุณแนน)
                    </p>
                </div>
            </div>
        </section>
    </div>
</template>

<style src="~/assets/css/headband.css"></style>
