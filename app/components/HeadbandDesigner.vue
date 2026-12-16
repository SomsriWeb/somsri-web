<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';

const layouts = {
    corner: { label: 'มุมผ้า', tip: 'โลโก้ที่มุมผ้าเอียง 45° พอพับแล้วจะตั้งตรงอยู่ที่ปลายสามเหลี่ยมพอดี เหมาะกับงานที่อยากให้เห็นแบรนด์ชัด' },
    repeat: { label: 'ซ้ำทั้งผืน', tip: 'ลายซ้ำทั้งผืนเห็นแบรนด์ทุกมุม ไม่ว่าจะพับ ผูกคอ หรือผูกกระเป๋า เหมาะกับสินค้าแฟชั่น' },
    center: { label: 'กลางผืน', tip: 'โลโก้กลางผืนจะโดนรอยพับผ่ากลางตอนโพกหัว ถ้าเน้นใช้โพกหัว แนะนำตำแหน่งมุมผ้าหรือลายซ้ำแทน' },
    border: { label: 'กรอบลายบันดานา', tip: 'กรอบลายบันดานาช่วยให้ผ้าดูเป็นสินค้าแฟชั่น พับแล้วกรอบจะวิ่งตามขอบสามเหลี่ยม และมีโลโก้ที่มุม' },
};
const colors = [
    { name: 'แดงสมศรี', bg: '#A52241', fg: '#FFF4EA' },
    { name: 'กรมท่า', bg: '#17305C', fg: '#F6E9D2' },
    { name: 'ดำ', bg: '#111111', fg: '#FFFFFF' },
    { name: 'ครีม', bg: '#F3E7D3', fg: '#8A3B1E' },
    { name: 'เขียวเข้ม', bg: '#0F5A4B', fg: '#F2E6C9' },
    { name: 'เหลืองส้ม', bg: '#F2A33A', fg: '#4A1420' },
] as const;

const layout = ref<keyof typeof layouts>('corner');
const color = ref<(typeof colors)[number]>(colors[0]);
const brand = ref('BRAND');
const displayName = computed(() => brand.value.trim() || 'BRAND');
const nameLength = computed(() => [...displayName.value].length);
const fileInput = ref<HTMLInputElement | null>(null);
const logoUrl = ref<string | null>(null);

function setLogo(file?: File) {
    if (logoUrl.value) URL.revokeObjectURL(logoUrl.value);
    logoUrl.value = file ? URL.createObjectURL(file) : null;
    if (!file && fileInput.value) fileInput.value.value = '';
}

function selectLogo() {
    const file = fileInput.value?.files?.[0];
    if (file) setLogo(file);
}

onBeforeUnmount(() => setLogo());

type Motif = { kind: 'logo'; transform: string; width: number } | { kind: 'paisley'; transform: string };

// Lay out one 400 × 400 panel. The folded preview reuses it, rotated and clipped.
const motifs = computed(() => {
    const items: Motif[] = [];
    function logo(x: number, y: number, width: number, angle = 0) {
        items.push({ kind: 'logo', transform: `translate(${x} ${y}) rotate(${angle})`, width });
    }
    function paisley(x: number, y: number, angle: number, scale = 1) {
        items.push({ kind: 'paisley', transform: `translate(${x} ${y}) rotate(${angle}) scale(${scale})` });
    }
    function corners(inset: number, width: number) {
        logo(400 - inset, 400 - inset, width, -45);
        logo(inset, 400 - inset, width, 45);
        logo(inset, inset, width, 135);
        logo(400 - inset, inset, width, -135);
    }
    function ring(count: number, radius: number, scale: number) {
        for (let i = 0; i < count; i++) {
            const angle = (i * 2 * Math.PI) / count;
            paisley(200 + radius * Math.cos(angle), 200 + radius * Math.sin(angle), (i * 360) / count + 90, scale);
        }
    }

    switch (layout.value) {
        case 'corner':
            corners(82, 104);
            for (let row = 0; row < 3; row++) {
                for (let col = 0; col < 3; col++) {
                    if (row === 1 || col === 1) paisley(110 + col * 90, 110 + row * 90, 45 * (row + col), 1.7);
                }
            }
            break;
        case 'repeat':
            for (let row = 0; row < 7; row++) {
                for (let col = 0; col < 5; col++) {
                    const x = 52 + col * 74 + (row % 2) * 37;
                    const y = 44 + row * 52;
                    if (x >= 370) continue;
                    if ((row + col) % 2 && !logoUrl.value) paisley(x, y, col * 60, 0.75);
                    else logo(x, y, 54);
                }
            }
            break;
        case 'center':
            logo(200, 200, 190);
            ring(16, 128, 0.8);
            break;
        case 'border':
            for (let i = 0; i < 8; i++) {
                const p = 60 + i * 40;
                paisley(p, 36, 90);
                paisley(p, 364, -90);
                paisley(36, p, 0);
                paisley(364, p, 180);
            }
            corners(112, 82);
            ring(8, 34, 1);
            break;
    }
    return items;
});
</script>

<template>
    <section id="design" class="sec" aria-labelledby="d">
        <div class="wrap">
            <div class="head">
                <h2 id="d">ลองวางโลโก้บนผ้า แล้วดูตอนพับโพกหัว</h2>
                <p>โลโก้ที่สวยตอนกางผืน อาจหายไปตอนพับ ลองเลือกตำแหน่งดูก่อนส่งแบบให้เราได้</p>
            </div>
            <div class="tool">
                <div class="ctl">
                    <fieldset>
                        <legend>ตำแหน่งโลโก้</legend>
                        <div class="pills">
                            <label v-for="(option, key) in layouts" :key="key">
                                <input v-model="layout" type="radio" name="lay" :value="key" >
                                <span>{{ option.label }}</span>
                            </label>
                        </div>
                    </fieldset>
                    <fieldset>
                        <legend>สีผ้าและสีลาย</legend>
                        <div class="pills">
                            <label v-for="swatch in colors" :key="swatch.bg" class="sw" :title="swatch.name">
                                <input
                                    type="radio"
                                    name="col"
                                    :value="`${swatch.bg},${swatch.fg}`"
                                    :checked="color.bg === swatch.bg"
                                    :aria-label="swatch.name"
                                    @change="color = swatch"
                                >
                                <span :style="{ background: swatch.bg, color: swatch.fg }">ก</span>
                            </label>
                        </div>
                    </fieldset>
                    <div>
                        <label class="lab" for="brand">ชื่อแบรนด์ หรือใส่รูปโลโก้</label>
                        <input id="brand" v-model="brand" type="text" maxlength="12" autocomplete="off" >
                        <div class="up">
                            <input
                                id="file"
                                ref="fileInput"
                                type="file"
                                accept="image/png,image/jpeg,image/svg+xml,image/webp"
                                hidden
                                @change="selectLogo"
                            >
                            <button id="pick" type="button" class="btn btn-o" @click="fileInput?.click()">เลือกรูปโลโก้</button>
                            <button id="clr" type="button" class="btn btn-o" :hidden="!logoUrl" @click="setLogo()">เอารูปออก</button>
                        </div>
                        <p class="note" style="margin-top: 8px">รูปแสดงในเครื่องของคุณเท่านั้น ไม่ได้อัปโหลดขึ้นเว็บ</p>
                    </div>
                </div>
                <div class="stage">
                    <figure>
                        <svg viewBox="-6 -6 412 412" role="img" aria-label="ภาพจำลองผ้าตอนกางผืน">
                            <rect x="3" y="6" width="400" height="400" fill="#000" opacity=".14" />
                            <g id="art">
                                <rect width="400" height="400" :fill="color.bg" />
                                <g fill="none" :stroke="color.fg">
                                    <rect x="10" y="10" width="380" height="380" stroke-width="2" />
                                    <rect x="16" y="16" width="368" height="368" stroke-width="3" stroke-dasharray=".1 8" stroke-linecap="round" />
                                </g>
                                <rect
                                    v-if="layout === 'border'"
                                    x="58"
                                    y="58"
                                    width="284"
                                    height="284"
                                    fill="none"
                                    :stroke="color.fg"
                                    stroke-width="2"
                                />
                                <g v-for="motif in motifs" :key="motif.transform" :transform="motif.transform">
                                    <template v-if="motif.kind === 'paisley'">
                                        <use href="#pz" :fill="color.fg" />
                                        <circle cx="0" cy="4" r="4" :fill="color.bg" />
                                    </template>
                                    <image
                                        v-else-if="logoUrl"
                                        :href="logoUrl"
                                        :x="-motif.width / 2"
                                        :y="-motif.width / 3"
                                        :width="motif.width"
                                        :height="motif.width / 1.5"
                                        preserveAspectRatio="xMidYMid meet"
                                    />
                                    <text
                                        v-else
                                        text-anchor="middle"
                                        dominant-baseline="central"
                                        font-family="DB Helvethaica X,sans-serif"
                                        font-weight="700"
                                        :font-size="Math.min(motif.width / (nameLength * 0.52), motif.width * 0.5)"
                                        :fill="color.fg"
                                    >
                                        {{ displayName }}
                                    </text>
                                </g>
                            </g>
                        </svg>
                        <figcaption>กางผืน</figcaption>
                    </figure>
                    <figure>
                        <svg viewBox="-90 120 580 412" role="img" aria-label="ภาพจำลองผ้าตอนพับเป็นสามเหลี่ยม">
                            <defs>
                                <clipPath id="half"><path d="M-83 200H483L200 483Z" /></clipPath>
                                <linearGradient id="fold" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0" stop-color="#000" stop-opacity=".3" />
                                    <stop offset=".12" stop-color="#000" stop-opacity="0" />
                                </linearGradient>
                            </defs>
                            <path d="M-78 208H488L203 490Z" fill="#000" opacity=".14" />
                            <g clip-path="url(#half)">
                                <use href="#art" transform="rotate(45 200 200)" />
                                <rect x="-90" y="200" width="580" height="290" fill="url(#fold)" />
                            </g>
                        </svg>
                        <figcaption>พับโพกหัว</figcaption>
                    </figure>
                    <p id="tip" class="tip" aria-live="polite">{{ layouts[layout].tip }}</p>
                </div>
            </div>
            <p class="note" style="margin-top: 14px">ภาพจำลองเพื่อช่วยเลือกตำแหน่งลาย ทีมออกแบบจะทำไฟล์จริงให้ตรวจก่อนผลิต</p>
        </div>
    </section>
</template>
