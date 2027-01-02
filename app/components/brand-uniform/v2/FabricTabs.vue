<script setup lang="ts">
import LineContact from './LineContact.vue';
import { defaultTee, defaultPolo, lacoste } from './estimate';

const emit = defineEmits<{ select: [fabric: string, polo: boolean] }>();
const recommendations = [
    { use: 'เสื้อยืดใส่ทุกวัน', name: defaultTee, rate: defaultTee, polo: false, image: 'cotton-comb-20-32', feel: 'นุ่ม ใส่สบาย ไม่ร้อน' },
    { use: 'เสื้อยืดโอเวอร์ไซซ์', name: 'Cotton 25 Heavy', rate: 'Cotton 25 Heavy', polo: false, image: 'cotton-25-heavy', feel: 'เนื้อหนา ทิ้งตัวสวย' },
    { use: 'โปโลยูนิฟอร์ม', name: lacoste, rate: lacoste, polo: true, image: 'tc-lacoste', feel: 'อยู่ทรง ไม่ย้วยง่าย' },
    { use: 'โปโลใส่กลางแจ้ง', name: 'Dry Tech', rate: defaultPolo, polo: true, image: 'dry-tech', feel: 'ระบายเหงื่อดี แห้งไว' },
];
</script>

<template>
    <div class="bu-fabric-picks">
        <ul>
            <li v-for="item in recommendations" :key="item.name">
                <button type="button" @click="emit('select', item.rate, item.polo)">
                    <img :src="'/brand-uniform-v2/images/fabric-' + item.image + '.jpg'" :alt="'เนื้อผ้า ' + item.name" loading="lazy" width="84" height="84" >
                    <span>
                        <small>{{ item.use }}</small>
                        <strong>{{ item.name }}</strong>
                        {{ item.feel }}
                        <b>ลองดูราคา <span aria-hidden="true">→</span></b>
                    </span>
                </button>
            </li>
        </ul>
        <p>อยากลองสัมผัสเนื้อผ้าก่อนเลือก <LineContact target="_blank" rel="noopener noreferrer">ขอตัวอย่างผ้าทาง LINE</LineContact></p>
    </div>
</template>

<style scoped>
.bu-fabric-picks ul {
    list-style: none;
    padding: 0;
    margin: 4px 0 16px;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
}
.bu-fabric-picks button {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px;
    color: #59414a;
    font: inherit;
    font-size: 20px;
    line-height: 1.15;
    text-align: left;
    background: white;
    border: 1px solid #eadad4;
    border-radius: 16px;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    cursor: pointer;
}
.bu-fabric-picks button:hover,
.bu-fabric-picks button:focus-visible {
    border-color: #a52241;
    background: #fffaf7;
}
.bu-fabric-picks img {
    display: block;
    border-radius: 12px;
    object-fit: cover;
    flex: none;
}
.bu-fabric-picks strong,
.bu-fabric-picks b,
.bu-fabric-picks small {
    display: block;
}
.bu-fabric-picks small {
    font-size: 19px;
}
.bu-fabric-picks strong {
    font-size: 24px;
    color: #29151a;
    margin: 3px 0;
}
.bu-fabric-picks b {
    color: #a52241;
    margin-top: 8px;
}
.bu-fabric-picks p {
    font-size: 21px;
    margin: 0;
}
.bu-fabric-picks a {
    font-weight: 700;
    text-underline-offset: 4px;
    white-space: nowrap;
}
@media (max-width: 1140px) {
    .bu-fabric-picks ul {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .bu-fabric-picks img {
        width: 98px;
        height: 98px;
    }
}
@media (max-width: 600px) {
    .bu-fabric-picks ul {
        gap: 10px;
    }
    .bu-fabric-picks button {
        flex-direction: column;
        gap: 10px;
        text-align: center;
        padding: 10px 6px 12px;
        font-size: 18px;
    }
    .bu-fabric-picks img {
        width: calc(100% - 8px);
        height: clamp(65px, 20vw, 108px);
        border-radius: 9px;
    }
    .bu-fabric-picks small {
        font-size: 18px;
    }
    .bu-fabric-picks strong {
        font-size: clamp(18px, 5.45vw, 22px);
    }
    .bu-fabric-picks b {
        font-size: 20px;
    }
    .bu-fabric-picks p {
        font-size: 20px;
    }
}
</style>
