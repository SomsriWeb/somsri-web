<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref } from 'vue';
import shapes from './shapes.json';
import LineContact from './LineContact.vue';

const fabricColors = [
    '#ffffff', '#eee3ce', '#747b7c', '#595959', '#484a4f', '#0a2424', '#111422', '#080d19', '#020101', '#e03c4e',
    '#dd3e29', '#b72430', '#b33f3b', '#660207', '#490008', '#302724', '#2e1f17', '#f4af34', '#e8d359', '#d0944f',
    '#9f907c', '#4e4a32', '#322d26', '#bbd04b', '#41591e', '#395c3e', '#57b59a', '#7eaaa1', '#9adbea', '#8fb2d5',
    '#60acd2', '#56b3cc', '#1d7eae', '#052472', '#1b344d', '#0d1e57', '#27113b', '#ed96c2', '#dfa3b2', '#d8305c',
];
const inks = [
    { name: 'ขาว', hex: '#ffffff' },
    { name: 'ดำ', hex: '#1d1418' },
    { name: 'แดงไวน์', hex: '#a52241' },
    { name: 'เหลืองทอง', hex: '#f4af34' },
    { name: 'ฟ้าเข้ม', hex: '#1d7eae' },
    { name: 'เขียวเข้ม', hex: '#395c3e' },

    { name: 'แดงสด', hex: '#ef3038' },
    { name: 'ส้ม', hex: '#ff7a1a' },
    { name: 'เหลืองสด', hex: '#ffe22e' },
    { name: 'เขียวสด', hex: '#24bc63' },
    { name: 'น้ำเงินสด', hex: '#2659ee' },
    { name: 'ม่วง', hex: '#873de4' },

    { name: 'ชมพูอ่อน', hex: '#ffa8cc' },
    { name: 'พีช', hex: '#ffc5a1' },
    { name: 'ครีม', hex: '#fff0b8' },
    { name: 'เขียวมิ้นต์', hex: '#94efd2' },
    { name: 'ฟ้าอ่อน', hex: '#9adfff' },
    { name: 'ลาเวนเดอร์', hex: '#d0b7ff' },

    { name: 'ชมพูสด', hex: '#e51687' },
    { name: 'น้ำตาล', hex: '#89502e' },
    { name: 'เทา', hex: '#8a919e' },
    { name: 'เขียวน้ำทะเล', hex: '#008b88' },
    { name: 'กรมท่า', hex: '#142754' },
    { name: 'ม่วงเข้ม', hex: '#542268' },
];

type Position = { x: number; y: number };
type Logo = { src: string; width: number; height: number };

function initialDesign() {
    return {
        shape: 'oversize',
        color: '#660207',
        text: 'แบรนด์ของคุณ',
        ink: '#ffffff',
        textSize: 46,
        textPos: { x: 0, y: 0.32 },
        image: null as Logo | null,
        imageSize: 150,
        imagePos: { x: 0, y: 0.5 },
        note: '',
        message: '',
    };
}

const preview = ref<SVGSVGElement | null>(null);
const design = reactive(initialDesign());
const inkDraft = ref<string | null>(null);

// Keep partial HEX input out of the shirt preview and the exported PNG.
function editInk(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    inkDraft.value = value;
    const hex = value.trim().replace(/^#/, '');
    if (/^[0-9a-f]{6}$/i.test(hex)) design.ink = '#' + hex.toLowerCase();
}

function finishInk() {
    const hex = inkDraft.value?.trim().replace(/^#/, '');
    if (hex && /^[0-9a-f]{3}$/i.test(hex)) design.ink = '#' + hex.toLowerCase().replace(/./g, '$&$&');
    inkDraft.value = null;
}

const shape = computed(() => shapes.find((item) => item.id === design.shape)!);
const options = computed(() => shapes.filter((item) => item.polo === shape.value.polo));
const shirtHeight = computed(() => shape.value.bottom - shape.value.top);
const fontSize = computed(() => Math.min(design.textSize, Math.round(620 / Math.max(1, design.text.length))));
const labelX = computed(() => 360 + design.textPos.x);
const labelY = computed(() => shape.value.top + design.textPos.y * shirtHeight.value);
const imageBounds = computed(() => {
    const image = design.image;
    if (!image) return {};
    const scale = design.imageSize / Math.max(image.width, image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    return {
        href: image.src,
        x: 360 + design.imagePos.x - width / 2,
        y: shape.value.top + design.imagePos.y * shirtHeight.value - height / 2,
        width,
        height,
    };
});

// On dark fabrics, blend the fabric with 58% white to make the seams visible.
const lineColor = computed(() => {
    const channel = (i: number) => parseInt(design.color.slice(i, i + 2), 16);
    const r = channel(1);
    const g = channel(3);
    const b = channel(5);
    if (r * 0.299 + g * 0.587 + b * 0.114 >= 105) return '#1D1418';
    return '#' + [r, g, b].map((n) => Math.round(n * 0.42 + 255 * 0.58).toString(16).padStart(2, '0')).join('');
});

function selectType(polo: boolean) {
    if (shape.value.polo === polo) return;
    design.shape = polo ? 'polo' : 'oversize';
    if (design.textPos.y === (polo ? 0.32 : 0.55)) design.textPos.y = polo ? 0.55 : 0.32;
}

let pendingFile: FileReader | null = null;

function cancelUpload() {
    pendingFile?.abort();
    pendingFile = null;
}

function readLogo(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    cancelUpload();

    const reader = new FileReader();
    pendingFile = reader;
    function failed() {
        if (pendingFile !== reader) return;
        pendingFile = null;
        design.note = 'เปิดรูปนี้ไม่ได้ ลองใช้ไฟล์ PNG หรือ JPG';
    }

    reader.onerror = failed;
    reader.onload = async () => {
        const image = new Image();
        image.src = reader.result as string;
        try {
            await image.decode();
        } catch {
            failed();
            return;
        }
        if (pendingFile !== reader) return;
        pendingFile = null;
        if (!design.image) {
            design.imagePos = shape.value.polo ? { x: 85, y: 0.36 } : { x: 0, y: 0.56 };
            design.imageSize = shape.value.polo ? 80 : 150;
        }
        design.image = { src: image.src, width: image.naturalWidth || 1, height: image.naturalHeight || 1 };
        design.note = '';
    };
    reader.readAsDataURL(file);
}

function removeLogo() {
    cancelUpload();
    design.image = null;
}

onBeforeUnmount(cancelUpload);

// X is measured from the center of the viewBox. Y is a fraction of the selected shirt's height.
function place(position: Position, x: number, y: number) {
    position.x = Math.max(-240, Math.min(240, x));
    position.y = Math.max(0.1, Math.min(0.95, y));
    design.message = '';
}

function pointerPosition(event: PointerEvent) {
    const rect = preview.value!.getBoundingClientRect();
    return {
        x: ((event.clientX - rect.left) * 680) / rect.width,
        y: ((event.clientY - rect.top) * 680) / rect.height / shirtHeight.value,
    };
}

let drag: { id: number; position: Position; dx: number; dy: number } | null = null;

function startDrag(event: PointerEvent, position: Position) {
    const point = pointerPosition(event);
    drag = { id: event.pointerId, position, dx: position.x - point.x, dy: position.y - point.y };
    (event.currentTarget as SVGElement).setPointerCapture(event.pointerId);
}

function moveDrag(event: PointerEvent) {
    if (drag?.id !== event.pointerId) return;
    const point = pointerPosition(event);
    place(drag.position, point.x + drag.dx, point.y + drag.dy);
}

function stopDrag(event: PointerEvent) {
    if (drag?.id === event.pointerId) drag = null;
}

function moveWithKey(event: KeyboardEvent, position: Position) {
    const offsets: Record<string, Position> = {
        ArrowLeft: { x: -6, y: 0 },
        ArrowRight: { x: 6, y: 0 },
        ArrowUp: { x: 0, y: -0.01 },
        ArrowDown: { x: 0, y: 0.01 },
    };
    const offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    place(position, position.x + offset.x, position.y + offset.y);
}

function reset() {
    cancelUpload();
    drag = null;
    inkDraft.value = null;
    Object.assign(design, initialDesign());
}

async function saveDesign() {
    if (!preview.value) return;
    try {
        // Draw the text separately so the PNG uses the same Thai webfont as the page.
        const svg = preview.value.cloneNode(true) as SVGSVGElement;
        svg.querySelector('text')?.remove();
        if (!design.image) svg.querySelector('image')?.remove();
        svg.setAttribute('width', '1360');
        svg.setAttribute('height', '1360');
        svg.removeAttribute('style');
        const image = new Image();
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));

        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1360;
        const context = canvas.getContext('2d')!;
        const { text, ink } = design;
        const x = (labelX.value - 20) * 2;
        const y = (labelY.value - 20) * 2;
        const font = '700 ' + fontSize.value * 2 + 'px Anuphan, sans-serif';
        await Promise.all([image.decode(), document.fonts.ready]);
        context.fillStyle = '#EFE6E8';
        context.fillRect(0, 0, 1360, 1360);
        context.drawImage(image, 0, 0, 1360, 1360);
        context.font = font;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillStyle = ink;
        context.fillText(text, x, y);
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
        if (!blob || !preview.value) throw new Error('PNG export unavailable');
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'somsri-design.png';
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        design.message = 'ถ้าไม่เห็นไฟล์รูปในเครื่อง';
    } catch {
        design.message = 'บันทึกรูปไม่ได้';
    }
}
</script>

<template>
    <div id="design" style="display: flex; flex-direction: column; gap: 32px">
        <div style="display: flex; flex-direction: column; gap: 10px">
            <h2 style="margin: 0; font-size: clamp(28px, 3.1vw, 38px); line-height: 1.3; font-weight: 700">ลองออกแบบเสื้อของคุณ</h2>
            <p style="margin: 0; font-size: 18px; line-height: 1.6; color: #5C4F54">เลือกทรง เลือกสีผ้า แล้ววางโลโก้หรือข้อความลงบนเสื้อได้เลย</p>
        </div>
        <div class="dz">
            <div class="dz-stage">
                <div class="dz-view">
                    <svg id="dsvg" ref="preview" viewBox="20 20 680 680" role="img" :aria-label="'ตัวอย่างเสื้อทรง ' + shape.name" style="width: 100%; max-width: 580px; display: block; margin: 0 auto">
                        <defs>
                            <linearGradient id="dz-sh" x1="0" x2="1" y1="0" y2="0">
                                <stop offset="0" stop-color="#000000" stop-opacity="0.16" />
                                <stop offset="0.32" stop-color="#000000" stop-opacity="0" />
                                <stop offset="0.68" stop-color="#000000" stop-opacity="0" />
                                <stop offset="1" stop-color="#000000" stop-opacity="0.16" />
                            </linearGradient>
                            <clipPath id="dz-cl"><path id="dz-clip" :d="shape.outline" :transform="shape.transform" /></clipPath>
                        </defs>
                        <g id="dz-body" :transform="shape.transform">
                            <path id="dz-fill" :d="shape.outline" :fill="design.color" />
                            <path id="dz-shade" :d="shape.outline" fill="url(#dz-sh)" />
                            <path id="dz-neck" :d="shape.neck" fill="#000000" fill-opacity="0.28" />
                            <path id="dz-lines" :d="shape.lines" :fill="lineColor" />
                        </g>
                        <path id="dz-seams" :d="shape.seams" fill="none" :stroke="lineColor" stroke-width="2.4" stroke-linejoin="round" />
                        <path id="dz-stitch" :d="shape.stitch" fill="none" :stroke="lineColor" stroke-width="1.8" stroke-dasharray="6 5" />
                        <g clip-path="url(#dz-cl)" @pointermove="moveDrag" @pointerup="stopDrag" @pointercancel="stopDrag" @lostpointercapture="stopDrag">
                            <image
                                v-show="design.image"
                                id="dz-image"
                                v-bind="imageBounds"
                                class="dz-it"
                                tabindex="0"
                                role="img"
                                aria-label="รูปบนเสื้อ ลากหรือกดปุ่มลูกศรเพื่อย้าย"
                                @touchstart.prevent
                                @pointerdown="startDrag($event, design.imagePos)"
                                @keydown="moveWithKey($event, design.imagePos)"
                            />
                            <text
                                id="dz-label"
                                class="dz-it dz-tx"
                                :x="labelX"
                                :y="labelY"
                                :fill="design.ink"
                                :font-size="fontSize"
                                font-weight="700"
                                text-anchor="middle"
                                dominant-baseline="central"
                                tabindex="0"
                                role="img"
                                aria-label="ข้อความบนเสื้อ ลากหรือกดปุ่มลูกศรเพื่อย้าย"
                                @pointerdown="startDrag($event, design.textPos)"
                                @keydown="moveWithKey($event, design.textPos)"
                            >{{ design.text }}</text>
                        </g>
                    </svg>
                    <p style="margin: 0; text-align: center; font-size: 16px; line-height: 1.5; color: #5C4F54">ลากข้อความหรือรูปเพื่อย้ายตำแหน่ง</p>
                </div>
            </div>
            <div class="dz-ctl">
                <div class="dz-b">
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap">
                        <h3 style="margin: 0; font-size: 18px; font-weight: 700; line-height: 1.4">ทรงเสื้อ</h3>
                        <div role="group" aria-label="ประเภทเสื้อ" style="display: flex; gap: 8px">
                            <button id="dz-tee" type="button" class="dz-tab" :aria-pressed="!shape.polo" @click="selectType(false)">เสื้อยืด</button>
                            <button id="dz-polo" type="button" class="dz-tab" :aria-pressed="shape.polo" @click="selectType(true)">เสื้อโปโล</button>
                        </div>
                    </div>
                    <div id="dz-shapes" class="dz-shapes">
                        <button
                            v-for="option in options"
                            :key="option.id"
                            type="button"
                            class="dz-th"
                            :data-shape="option.id"
                            :aria-pressed="design.shape === option.id"
                            @click="design.shape = option.id"
                        >
                            <svg aria-hidden="true" viewBox="20 20 680 680" style="width: 100%; max-width: 84px; display: block">
                                <g :transform="option.transform">
                                    <path :d="option.outline" fill="#FFFFFF" />
                                    <path :d="option.neck" fill="#000000" fill-opacity="0.28" />
                                    <path :d="option.lines" fill="#1D1418" />
                                </g>
                                <path :d="option.seams" fill="none" stroke="#1D1418" stroke-width="2.4" stroke-linejoin="round" />
                                <path :d="option.stitch" fill="none" stroke="#1D1418" stroke-width="1.8" stroke-dasharray="6 5" />
                            </svg>
                            <span>{{ option.name }}</span>
                        </button>
                    </div>
                </div>
                <div class="dz-b">
                    <h3 style="margin: 0; font-size: 18px; font-weight: 700; line-height: 1.4">สีผ้า Cotton Comb</h3>
                    <div id="dz-colors" role="group" aria-label="สีผ้า Cotton Comb 40 สี" class="dz-cols dz-40">
                        <button
                            v-for="(hex, i) in fabricColors"
                            :key="hex"
                            type="button"
                            class="dz-c"
                            :data-hex="hex"
                            :aria-label="'สีผ้า ' + (i + 1)"
                            :aria-pressed="design.color === hex"
                            :style="{ background: hex }"
                            @click="design.color = hex"
                        />
                    </div>
                </div>
                <div class="dz-2">
                    <div class="dz-b">
                        <label for="dz-text" style="margin: 0; font-size: 18px; font-weight: 700; line-height: 1.4">ข้อความ</label>
                        <input id="dz-text" v-model="design.text" class="dz-in" type="text" maxlength="24" autocomplete="off" placeholder="พิมพ์ชื่อแบรนด์" >
                        <div id="dz-inks" role="group" aria-label="สีข้อความ" class="dz-cols">
                            <button
                                v-for="{ name, hex } in inks"
                                :key="hex"
                                type="button"
                                class="dz-c"
                                :data-hex="hex"
                                :title="name"
                                :aria-label="'สีข้อความ ' + name"
                                :aria-pressed="design.ink === hex"
                                :style="{ background: hex }"
                                @click="design.ink = hex"
                            />
                        </div>
                        <div class="dz-ink-custom">
                            <label class="dz-picker">
                                <span aria-hidden="true" :style="{ color: design.ink }" />
                                เลือกสีเอง
                                <input id="dz-ink-custom" v-model="design.ink" type="color" aria-label="เลือกสีข้อความเอง" >
                            </label>
                            <input
                                id="dz-ink-hex"
                                type="text"
                                :value="inkDraft ?? design.ink.toUpperCase()"
                                aria-label="รหัสสีข้อความ HEX"
                                placeholder="#A52241"
                                autocomplete="off"
                                spellcheck="false"
                                @focus="($event.target as HTMLInputElement).select()"
                                @input="editInk"
                                @blur="finishInk"
                                @keydown.enter.prevent="($event.target as HTMLInputElement).blur()"
                            >
                        </div>
                        <label class="dz-r">
                            <span>ขนาด</span>
                            <input id="dz-text-size" v-model.number="design.textSize" type="range" min="18" max="110" aria-label="ขนาดข้อความ" >
                        </label>
                    </div>
                    <div class="dz-b">
                        <h3 style="margin: 0; font-size: 18px; font-weight: 700; line-height: 1.4">โลโก้หรือรูปภาพ</h3>
                        <label class="dz-up">
                            <input id="dz-file" type="file" accept="image/png,image/jpeg,image/webp" @change="readLogo" >
                            <span id="dz-file-label">{{ design.image ? 'เปลี่ยนรูป' : 'เพิ่มรูปภาพ' }}</span>
                        </label>
                        <label v-show="design.image" id="dz-image-size-row" class="dz-r">
                            <span>ขนาด</span>
                            <input id="dz-image-size" v-model.number="design.imageSize" type="range" min="40" max="420" aria-label="ขนาดรูป" >
                        </label>
                        <button v-show="design.image" id="dz-image-remove" type="button" class="dz-x" @click="removeLogo">ลบรูป</button>
                        <p id="dz-image-note" role="status" style="margin: 0; font-size: 16px; line-height: 1.5; color: #5C4F54">{{ design.note || 'รูปอยู่ในเครื่องของคุณ ไม่ถูกส่งไปที่ไหน' }}</p>
                    </div>
                </div>
                <div class="dz-act">
                    <LineContact class="dz-line" target="_blank" rel="noopener">ทัก LINE เพื่อส่งแบบ</LineContact>
                    <button id="dz-save" type="button" class="dz-save" @click="saveDesign">บันทึกรูป</button>
                    <button id="dz-reset" type="button" class="dz-x" @click="reset">เริ่มใหม่</button>
                </div>
                <p id="dz-message" role="status" style="margin: 0; font-size: 16px; line-height: 1.6; color: #5C4F54">
                    <template v-if="design.message">
                        {{ design.message }} แคปหน้าจอแล้วส่งทาง <LineContact target="_blank" rel="noopener">LINE</LineContact> ได้เลย
                    </template>
                    <template v-else>ภาพนี้เป็นตัวอย่างคร่าว ๆ สีบนหน้าจออาจต่างจากผ้าจริง ทีมกราฟิกจะทำภาพตัวอย่างให้ตรวจก่อนผลิต</template>
                </p>
            </div>
        </div>
    </div>
</template>
