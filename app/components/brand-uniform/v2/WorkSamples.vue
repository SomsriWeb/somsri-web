<script setup lang="ts">
import SampleGallery from './SampleGallery.vue';

// Customer projects from Somsri's portfolio, custom polo and sportswear pages.
// Where a process isn't documented, describe the garment instead.
const projects = [
    { image: 'work-foodland', title: '30 ปี PR Foodland', detail: 'สกรีนสียาง', alt: 'เสื้อยืดสีครีมสกรีนด้านหลังฉลอง 30 ปี PR Foodland' },
    { image: 'work-tattoo-colour', title: 'Tattoo Colour', detail: 'รีดร้อน DTF', alt: 'เสื้อยืดวง Tattoo Colour สีดำ ลายแผ่นเสียงและภาพสี' },
    { image: 'work-ptt-or', title: 'PTT Oil & Retail', detail: 'พิมพ์ Sublimation', alt: 'เสื้อโปโลสีขาวแขนกรมท่า ขลิบปลายแขนสีฟ้าและขาว' },
    { image: 'work-bonnadol', title: 'Bonnadol', detail: 'สกรีนฮาล์ฟโทน', alt: 'เสื้อยืดสีม่วงอ่อนสกรีนภาพศิลปิน Bonnadol' },
    { image: 'work-spicydisc', title: 'Spicydisc', detail: 'ปักโลโก้', alt: 'เสื้อแขนยาวสีเขียวปักโลโก้สีแดงและเหลืองกลางอก' },
    { image: 'work-bbasjtr', title: 'BBASJTR', detail: 'เสื้อเจอร์ซีย์คอปก', alt: 'เสื้อเจอร์ซีย์สีชมพูลายทาง ปกขาวและตัวอักษร BBASJTR' },
    { image: 'work-cariva', title: 'CARIVA', detail: 'รีดร้อน DTF', alt: 'เสื้อยืดสีดำพิมพ์กราฟิกสีขาวเต็มหลัง' },
    { image: 'work-mr-diy', title: 'MR.D.I.Y.', detail: 'พิมพ์ Sublimation', alt: 'เสื้อโปโลสีกรมท่าตัดสีเหลือง พิมพ์โลโก้ MR.D.I.Y.' },
    { image: 'work-flower', title: 'Flower', detail: 'รีดร้อน DTF', alt: 'เสื้อครอปสีขาวพิมพ์ลายดอกไม้สีส้มและดำ' },
    { image: 'work-leao-tire', title: 'LEAO TIRE', detail: 'พิมพ์ Sublimation', alt: 'เสื้อกีฬาโทนดำเหลืองพิมพ์รูปสิงโตและชื่อ LEAO TIRE' },
    { image: 'work-haters-fine', title: 'Haters Fine', detail: 'เสื้อเชิ้ตแขนสั้น', alt: 'ด้านหลังเสื้อเชิ้ตลายทางแต่งตัวอักษรสีชมพู' },
    { image: 'work-the', title: 'THE', detail: 'สกรีน', alt: 'เสื้อแขนกุดสีขาวสกรีนลายเส้นสีดำพาดตัวเสื้อ' },
    { image: 'work-flash-express', title: 'Flash Express', detail: 'พิมพ์ Sublimation', alt: 'เสื้อโปโลขาวดำพิมพ์ลายสายฟ้าด้านหน้า' },
    { image: 'work-hello-babybird', title: 'Hello Babybird', detail: 'สกรีน', alt: 'เสื้อยืดสีดำสกรีนตัวการ์ตูนสีเหลืองกลางอก' },
    { image: 'work-tum-chill', title: 'TUM Chill', detail: 'ปักโลโก้', alt: 'เสื้อโปโลสีส้มปักโลโก้ทรงกลมที่อกซ้าย' },
    { image: 'work-the-zign', title: 'The Zign', detail: 'ปักลาย', alt: 'เสื้อยืดสีดำปักลายนกกางปีกหลายสี' },
    { image: 'work-chevron', title: 'Chevron', detail: 'เสื้อยืดแต่งแถบแขน', alt: 'เสื้อยืดสีน้ำเงินแต่งแถบแดงขาวจากคอถึงปลายแขน' },
    { image: 'work-benco', title: 'benco V90', detail: 'สกรีน', alt: 'เสื้อยืดสีขาวสกรีนโลโก้ benco V90 สีส้ม' },
    { image: 'work-central-retail', title: 'Central Retail', detail: 'สกรีนโลโก้', alt: 'เสื้อโปโลสีดำขลิบแดง มีโลโก้ Central Retail ที่อกซ้าย' },
    { image: 'work-thailand', title: 'ไทยแลนด์', detail: 'รีดร้อน DTF', alt: 'เสื้อยืดสีดำพิมพ์คำว่าไทยแลนด์ไล่สีรุ้ง' },
    { image: 'work-byd', title: 'BYD', detail: 'เสื้อโปโลพนักงาน', alt: 'เสื้อโปโลสีกรมท่าแต่งโลโก้ BYD ที่อกซ้าย' },
    { image: 'work-quasar', title: 'QUASAR', detail: 'ปักทรานส์เฟอร์', alt: 'เสื้อโปโลสีขาวปกน้ำเงินปักคำว่า QUASAR' },
    { image: 'work-juicy-kid', title: 'JUICY KID', detail: 'สกรีน', alt: 'เสื้อยืดสีขาวสกรีนตัวอักษร JUICY KID สีแดงที่อกซ้าย' },
    { image: 'work-sompo', title: 'Sompo Insurance', detail: 'ปักโลโก้', alt: 'เสื้อโปโลสีขาวปักโลโก้ Sompo สีแดงและดำ' },
    { image: 'work-sumpawesin', title: 'SUMPHAWESIN', detail: 'เสื้อยืดลายกราฟิก', alt: 'เสื้อยืดสีดำลายกราฟิกโทนเขียวแดงด้านหน้า' },
    { image: 'work-peta', title: 'Peta', detail: 'ปักโลโก้', alt: 'เสื้อโปโลสีแดง ปกและสาบลายทาง ปักโลโก้สีขาว' },
    { image: 'work-yuckk', title: 'YUCKK!', detail: 'สกรีน', alt: 'เสื้อยืดสีขาวสกรีนคำว่า YUCKK! สีดำที่หน้าอก' },
    { image: 'work-builder-smart', title: 'Builder Smart', detail: 'สกรีนโลโก้', alt: 'เสื้อยืดคอกลมโทนสีอ่อน สกรีนโลโก้ Builder Smart' },
    { image: 'work-bunny', title: 'เสื้อกีฬาลายทาง', detail: 'เสื้อคอปก', alt: 'เสื้อกีฬาลายทางสีม่วงขาว มีตรากระต่ายที่อกเสื้อ' },
    { image: 'work-big-dragon', title: 'Big Dragon', detail: 'สกรีน', alt: 'เสื้อสีขาวและสีดำพิมพ์ตัวอักษรสีแดงกับลายเซ็น' },
];
</script>

<template>
    <SampleGallery id="works" heading="งานจริงที่ผลิตให้ลูกค้า" row-id="samples" :items="projects" />
</template>
