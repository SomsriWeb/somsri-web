<script setup lang="ts">
import SampleGallery from './SampleGallery.vue';

// Dedicated detail shots from Somsri's screen, pin and polo technique galleries.
const techniques = [
    { image: 'tech-dtf', title: 'รีดร้อน DTF', detail: 'พิมพ์หลายสีบนฟิล์มแล้วรีดลงผ้า', alt: 'ลายลูกเจี๊ยบสีเหลืองกับขนมหลายสีบนผ้าขาว' },
    { image: 'tech-embroidery', title: 'ปักด้าย', detail: 'ปักโลโก้ลงบนผ้าโดยตรง', alt: 'ฝีเข็มปักตราโรงเรียนหลายสีบนผ้าสีเขียว' },
    { image: 'tech-foil', title: 'สกรีนฟอยล์', detail: 'ผิวเงาสะท้อนแสงแบบโลหะ', alt: 'ผิวฟอยล์สีทองบนตัวอักษรที่สกรีนลงผ้าดำ' },
    { image: 'tech-high-density', title: 'สกรีนไฮเดน', detail: 'เนื้อสกรีนหนานูน ขอบคม', alt: 'ตัวอักษรหนานูนสีขาวบนผ้าสีน้ำเงินเข้ม' },
    { image: 'tech-dtg', title: 'พิมพ์ DTG', detail: 'พิมพ์ภาพลงบนผ้าโดยตรง', alt: 'ภาพใบหน้าสีทองพร้อมตัวอักษรสีขาวบนผ้าดำ' },
    { image: 'tech-puff', title: 'ปักนูน', detail: 'เพิ่มความนูนให้ตัวอักษรและโลโก้', alt: 'ตัวอักษรสีน้ำเงินปักนูนบนผ้าขาว' },
    { image: 'tech-gradient', title: 'สกรีนไล่สี', detail: 'ไล่เฉดสีต่อเนื่องในลายเดียว', alt: 'ลายดวงอาทิตย์ไล่สีเหลือง ส้ม และแดง' },
    { image: 'tech-sublimation', title: 'พิมพ์ Sublimation', detail: 'ให้สีซึมเข้าเส้นใยโพลีเอสเตอร์', alt: 'ลายวงรีสีแดงบนผ้ากีฬาสีน้ำเงินลายทาง' },
    { image: 'tech-cmyk', title: 'สกรีน CMYK', detail: 'ผสมสีจากเม็ดสกรีน 4 สี', alt: 'ภาพทีม Bacon Time พร้อมตัวอักษรสีชมพูบนผ้าดำ' },
    { image: 'tech-patch', title: 'ปักแพตช์', detail: 'ปักลายแยกชิ้นแล้วติดบนเสื้อ', alt: 'แพตช์รูปอะโวคาโดสีเขียวอ่านหนังสือ' },
    { image: 'tech-hologram', title: 'สกรีนโฮโลแกรม', detail: 'สีเหลือบเปลี่ยนตามมุมมอง', alt: 'ตัวอักษรเอียงสีเงินเหลือบบนผ้าดำ' },
    { image: 'tech-halftone', title: 'สกรีนฮาล์ฟโทน', detail: 'ใช้เม็ดสกรีนไล่น้ำหนักแสงเงา', alt: 'ภาพขาวดำลาย Greasy Cafe บนผ้าสีดำ' },
    { image: 'tech-applique', title: 'ปักแอปพลิเก้', detail: 'วางชิ้นผ้าซ้อนแล้วปักเก็บขอบ', alt: 'ลายตัวอักษรสีน้ำเงินและส้มอิฐบนพื้นขาว' },
    { image: 'tech-reflective', title: 'สกรีนสีสะท้อนแสง', detail: 'เห็นลายเด่นเมื่อมีแสงส่อง', alt: 'ตัวอักษรสีส้มแดงบนผ้าสีดำ' },
    { image: 'tech-embroidered-transfer', title: 'ปักทรานส์เฟอร์', detail: 'รีดชิ้นงานปักติดลงบนผ้า', alt: 'งานปักวงกลมหลากสีติดหน้าอกเสื้อโปโลสีดำ' },
    { image: 'tech-glitter', title: 'สกรีนกากเพชร', detail: 'เติมประกายระยิบระยับให้ลาย', alt: 'ลายกากเพชรสีทองรูปนักมวยบนผ้าสีเข้ม' },
    { image: 'tech-glow', title: 'สกรีนสีเรืองแสง', detail: 'เก็บแสงแล้วเรืองในที่มืด', alt: 'ตัวอักษรสีอ่อนบนผ้าสีดำก่อนเรืองแสง' },
    { image: 'tech-badge', title: 'ปักอาร์ม', detail: 'ทำตราสัญลักษณ์แยกชิ้น', alt: 'อาร์มทรงสี่เหลี่ยมปักแถบสีน้ำเงินและส้ม' },
    { image: 'tech-screen', title: 'สกรีนธรรมดา', detail: 'เหมาะกับลายสีพื้นและตัวอักษร', alt: 'ตัวอักษรสีขาวล้อมเป็นวงกลมบนผ้าแดง' },
];
</script>

<template>
    <SampleGallery id="techniques" heading="เทคนิคสกรีน พิมพ์ และปักผ้า" row-id="techs" :items="techniques" />
</template>
