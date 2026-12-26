<script setup lang="ts">
const steps = [
    {
        title: 'บอกว่าอยากได้อะไร',
        description: 'บอกจำนวนและวันที่ต้องใช้มาด้วยได้เลย',
        icon: 'M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9l-5 3v-3.8A3 3 0 0 1 3 15V7a3 3 0 0 1 3-3ZM8 9h8m-8 4h5',
    },
    {
        title: 'ทีม Artwork จัดแบบ',
        description: 'จัด layout ให้พร้อมผลิต ไม่มีค่าใช้จ่ายเพิ่ม',
        icon: 'M14.5 5.5l4 4M5 15l11-11a2.83 2.83 0 0 1 4 4L9 19l-5 1 1-5Zm0 0 4 4m5 1h7',
    },
    {
        title: 'รับใบเสนอราคา',
        description: 'ตัวเลขที่เห็นคือตัวเลขที่จ่ายจริง',
        icon: 'M6 3h9l4 4v14H5V3h1Zm8 0v5h5M9 12h6m-6 4h4',
    },
    {
        title: 'ชำระเงินเริ่มงาน',
        description: 'มัดจำ 50% หรือเต็มจำนวนถ้ายอดต่ำกว่า 50,000 บาท',
        icon: 'M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3ZM2 10h20M6 15h4',
    },
    {
        title: 'ดูตัวอย่างและอนุมัติ',
        description: 'ยังไม่ผลิตจริงจนกว่าคุณจะอนุมัติ',
        icon: 'M8.5 3a3.5 3.5 0 0 0 7 0l6 2.5-1.5 5-3-1V21H7V9.5l-3 1-1.5-5L8.5 3ZM9.5 13l2 2 3.5-4',
    },
    {
        title: 'ผลิตจริง',
        description: 'ใช้เวลา 14–21 วันทำการ',
        icon: 'M3 21V10l6 3V9l6 3V6h4l2 15H3Zm4-4h1m3 0h1m3 0h1',
    },
    {
        title: 'ตรวจ QC ก่อนแพ็กส่ง',
        description: 'ชำระส่วนที่เหลือก่อนส่ง แล้วเราแพ็กให้เรียบร้อย',
        icon: 'M3 7l9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10M7.5 5l9 4v4',
    },
    {
        title: 'รับของ มีเราดูแลต่อ',
        description: 'งานผลิตไม่ตรงแบบ เราแก้ให้',
        icon: 'M2 17V5h12v12H9m-7 0h2m10-9h4l4 5v4h-2m-6 0h1m-6 1a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm11 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM5 10l2 2 4-4',
    },
];
</script>

<template>
    <!-- โรงงาน -->
    <section id="factory" class="sec fac">
        <div class="fph">
            <figure class="big"
                ><img
                    src="/brand-uniform-v2/images/factory-sewing.jpg"
                    alt="พนักงานเย็บเสื้อด้วยจักรอุตสาหกรรม"
                    loading="lazy"
                    style="aspect-ratio: 16 / 9"
                ><figcaption>ตัดเย็บ</figcaption></figure
            >
            <figure class=""
                ><img
                    src="/brand-uniform-v2/images/factory-fabric-spreading.jpg"
                    alt="พนักงานสองคนปูผ้าสีม่วงบนโต๊ะตัด"
                    loading="lazy"
                    style="aspect-ratio: 4 / 3"
                ><figcaption>ปูผ้าเตรียมตัด</figcaption></figure
            >
            <figure class=""
                ><img
                    src="/brand-uniform-v2/images/factory-quality-packing.jpg"
                    alt="พนักงานตรวจและพับเสื้อก่อนใส่ถุง"
                    loading="lazy"
                    style="aspect-ratio: 4 / 3"
                ><figcaption>ตรวจและแพ็ก</figcaption></figure
            >
        </div>
        <div class="ftx">
            <div style="display: flex; flex-direction: column; gap: 10px"
                ><h2 style="margin: 0; font-size: clamp(28px, 3.1vw, 38px); line-height: 1.3; font-weight: 700">โรงงานผลิตเสื้อ<wbr >ตัวจริง</h2>
                <p style="margin: 0; color: #5c4f54">บริษัท สมศรีการ์เมนท์ จำกัด ดูแลตั้งแต่ออกแบบ ผลิต สกรีน ไปจนถึงงานปัก</p></div
            >
            <dl class="fst"
                ><div><dt>ปีที่ก่อตั้ง</dt><dd>2017</dd></div
                ><div><dt>ออเดอร์ที่สำเร็จ</dt><dd>100,000+</dd></div
                ><div><dt>กำลังผลิตต่อเดือน</dt><dd>50,000</dd></div></dl
            >
            <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 12px">
                <li style="display: flex; gap: 10px"
                    ><svg
                        aria-hidden="true"
                        width="22"
                        height="22"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="#A52241"
                        stroke-width="2.4"
                        style="flex: none; margin-top: 4px"
                    >
                        <path d="M4 10.500l4 4 8-9"/></svg
                    ><span>ตรวจผ้าและงานพิมพ์ทุกล็อตก่อนตัดเย็บ</span></li
                ><li style="display: flex; gap: 10px"
                    ><svg
                        aria-hidden="true"
                        width="22"
                        height="22"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="#A52241"
                        stroke-width="2.4"
                        style="flex: none; margin-top: 4px"
                    >
                        <path d="M4 10.500l4 4 8-9"/></svg
                    ><span>ตรวจขนาดและตะเข็บก่อนแพ็ก พบตำหนิแก้ทันที</span></li
                ><li style="display: flex; gap: 10px"
                    ><svg
                        aria-hidden="true"
                        width="22"
                        height="22"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="#A52241"
                        stroke-width="2.4"
                        style="flex: none; margin-top: 4px"
                    >
                        <path d="M4 10.500l4 4 8-9"/></svg
                    ><span>ใช้ระบบ ERP ที่ทีมงานพัฒนาเอง ติดตามงานได้แบบ real-time</span></li
                ><li style="display: flex; gap: 10px"
                    ><svg
                        aria-hidden="true"
                        width="22"
                        height="22"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="#A52241"
                        stroke-width="2.4"
                        style="flex: none; margin-top: 4px"
                    >
                        <path d="M4 10.500l4 4 8-9"/></svg
                    ><span>รางวัลเหรียญทอง Peer Recognition ปี 2023 จาก Happily.ai</span></li
                >
            </ul>
        </div>
    </section>

    <!-- 8 ขั้นตอน -->
    <section id="steps" aria-labelledby="steps-title">
        <div class="sec">
            <h2 id="steps-title">8 ขั้นตอน <span>จากไอเดียถึงเสื้อในมือคุณ</span></h2>
            <ol class="stp" role="list">
                <li v-for="(step, index) in steps" :key="step.title">
                    <span class="step-icon" aria-hidden="true">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                            <path :d="step.icon" />
                        </svg>
                        <span class="sn">{{ index + 1 }}</span>
                    </span>
                    <div>
                        <h3>{{ step.title }}</h3>
                        <p>{{ step.description }}</p>
                    </div>
                </li>
            </ol>
        </div>
    </section>
</template>
