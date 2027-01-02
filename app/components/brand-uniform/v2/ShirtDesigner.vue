<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref, watch, onMounted, nextTick } from 'vue';
import shapes from './shapes.json';
import LineContact from './LineContact.vue';

import { shirts, polos, defaultPolo, defaultTee, cottonChoices, poloChoices, featured, lacoste, money, quote, volumeOffer } from './estimate';
import { createEstimateCard, downloadEstimateCard } from './estimateCard';

const colorNames = [
    'ขาว',
    'ครีม',
    'เทา',
    'เทาเข้ม',
    'เทาถ่าน',
    'เขียวเข้ม',
    'กรมเข้ม',
    'กรมท่า',
    'ดำ',
    'แดงกุหลาบ',
    'แดงส้ม',
    'แดงสด',
    'แดงอิฐ',
    'แดงเลือดหมู',
    'แดงไวน์',
    'น้ำตาลเข้ม',
    'น้ำตาลกาแฟ',
    'เหลืองส้ม',
    'เหลือง',
    'คาราเมล',
    'กากี',
    'เขียวมะกอก',
    'น้ำตาล',
    'เขียวมะนาว',
    'เขียวขี้ม้า',
    'เขียวป่า',
    'เขียวมิ้นต์',
    'เขียวหม่น',
    'ฟ้าอ่อน',
    'ฟ้าพาสเทล',
    'ฟ้าสด',
    'ฟ้าทะเล',
    'ฟ้าเข้ม',
    'น้ำเงิน',
    'น้ำเงินเข้ม',
    'น้ำเงินกรม',
    'ม่วงเข้ม',
    'ชมพู',
    'ชมพูตุ่น',
    'ชมพูเข้ม',
];
const fabricColors = [
    '#ffffff',
    '#eee3ce',
    '#747b7c',
    '#595959',
    '#484a4f',
    '#0a2424',
    '#111422',
    '#080d19',
    '#020101',
    '#e03c4e',
    '#dd3e29',
    '#b72430',
    '#b33f3b',
    '#660207',
    '#490008',
    '#302724',
    '#2e1f17',
    '#f4af34',
    '#e8d359',
    '#d0944f',
    '#9f907c',
    '#4e4a32',
    '#322d26',
    '#bbd04b',
    '#41591e',
    '#395c3e',
    '#57b59a',
    '#7eaaa1',
    '#9adbea',
    '#8fb2d5',
    '#60acd2',
    '#56b3cc',
    '#1d7eae',
    '#052472',
    '#1b344d',
    '#0d1e57',
    '#27113b',
    '#ed96c2',
    '#dfa3b2',
    '#d8305c',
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
        color: '',
        text: '',
        ink: '#a52241',
        textSize: 66,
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
const fabric = ref(defaultTee);
const quantityInput = ref(String(shirts.minimum));
const quantity = computed(() => (/^\d+$/.test(quantityInput.value.trim()) ? Number(quantityInput.value) : NaN));
const step = ref(0);
const expanded = ref(false);
const autoInk = ref(true);
const busy = ref(false);
const uploading = ref(false);
const upload = ref<HTMLInputElement>();
const inkDraft = ref<string | null>(null);

// Keep partial HEX input out of the shirt preview and the exported PNG.
function editInk(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    autoInk.value = false;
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
const printedText = computed(() => design.text.trim());
const fontSize = computed(() => {
    const text = printedText.value || 'แบรนด์ของคุณ';
    const ems = Array.from(text).reduce((width, c) => width + (/\p{M}/u.test(c) ? 0 : /[MW@]/.test(c) ? 0.71 : 0.43), 0);
    return Math.min(design.textSize, Math.floor(320 / Math.max(1, ems)));
});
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

const shirtColor = computed(() => design.color || '#ffffff');
const brightness = computed(() => {
    const rgb = parseInt(shirtColor.value.slice(1), 16);
    return (rgb >> 16) * 0.299 + ((rgb >> 8) & 255) * 0.587 + (rgb & 255) * 0.114;
});
const dark = computed(() => brightness.value < 150);
const lineColor = computed(() => (brightness.value < 54 ? '#ffffff' : '#1d1418'));
const inkColor = computed(() => (autoInk.value ? (dark.value ? '#ffffff' : '#a52241') : design.ink));
const colorName = computed(() => colorNames[fabricColors.indexOf(design.color)] || '');
const group = computed(() => (shape.value.polo ? polos : shirts));
const name = computed(() => (shape.value.polo ? shape.value.name : 'เสื้อยืด ' + shape.value.name.replace(/^เสื้อยืด/, '').replace('Sleeveless', 'แขนกุด')));
const choices = computed(() => {
    if (shape.value.polo) return poloChoices;
    if (expanded.value) return cottonChoices;
    return cottonChoices.filter(([label], index) => index < featured.length || label === fabric.value);
});
const valid = computed(() => Number.isSafeInteger(quantity.value) && quantity.value >= group.value.minimum && quantity.value <= 999999);
const special = computed(() => valid.value && quantity.value > group.value.maximum);
const price = computed(() => quote(group.value, fabric.value, quantity.value, design.color));
const range = computed(() => fabric.value === lacoste && !design.color);
const tiers = computed(() => group.value.tiers.map(({ min }) => ({ min, unit: quote(group.value, fabric.value, min, design.color)?.unit })));
const offer = computed(() => volumeOffer(group.value, fabric.value, quantity.value, design.color));
const terms = computed(() => (shape.value.polo ? 'ราคาเสื้อเปล่า ไม่รวมปัก สกรีน และ VAT 7% • ไซซ์ S–XL' : 'รวมสกรีน 1 สี 1 จุด ยังไม่รวม VAT 7% • ไซซ์ S–XL'));
const note = computed(() => (special.value ? 'มากกว่า 700 ตัว ขอราคาพิเศษกับทีมสมศรีทาง LINE' : 'ราคาประเมินเบื้องต้น ทีมสมศรียืนยันราคาตามทรงและลายจริงทาง LINE'));
const rate = (label: string) => quote(group.value, label, price.value ? quantity.value : group.value.minimum, design.color)?.unit;
const inputError = computed(() =>
    Number.isSafeInteger(quantity.value) && quantity.value < group.value.minimum ? 'ขั้นต่ำ ' + group.value.minimum + ' ตัวต่อสีต่อแบบ' : 'ระบุจำนวนเต็มไม่เกิน 999,999 ตัว',
);

function selectType(polo: boolean) {
    if (shape.value.polo === polo) return;
    const min = group.value.minimum;
    emit('product', polo);
    design.shape = polo ? 'polo' : 'oversize';
    fabric.value = polo ? defaultPolo : defaultTee;
    expanded.value = false;
    if (quantity.value === min || !valid.value) quantityInput.value = String(group.value.minimum);
    if (design.textPos.y === (polo ? 0.32 : 0.55)) design.textPos.y = polo ? 0.55 : 0.32;
    step.value = 0;
}

async function selectFabric(label: string, polo: boolean) {
    selectType(polo);
    step.value = 0;
    expanded.value = false;
    fabric.value = label;
    await nextTick();
    const selected = editor.value?.querySelector<HTMLButtonElement>('.bu-fabrics [aria-pressed="true"]');
    selected?.focus({ preventScroll: true });
    editor.value?.scrollIntoView({ block: 'start' });
}
defineExpose({ selectFabric });

function spin(by: number) {
    const index = options.value.findIndex((option) => option.id === design.shape);
    design.shape = options.value[(index + by + options.value.length) % options.value.length]!.id;
}

function pickInk(hex: string) {
    inkDraft.value = null;
    autoInk.value = false;
    design.ink = hex;
}

function align(index: number) {
    const position = design.image ? design.imagePos : design.textPos;
    place(position, index === 0 ? 89 : 0, index === 0 ? 0.33 : shape.value.polo ? 0.55 : index === 1 ? 0.32 : 0.46);
    if (design.image) design.imageSize = [78, 152, 288][index]!;
    else design.textSize = [31, 66, 78][index]!;
}

let pendingFile: FileReader | null = null;

function cancelUpload() {
    pendingFile?.abort();
    pendingFile = null;
    uploading.value = false;
}

function readLogo(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    cancelUpload();

    design.note = '';
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 15 * 1024 * 1024) {
        design.note = 'กรุณาเลือกไฟล์ PNG, JPG หรือ WebP ไม่เกิน 15 MB';
        return;
    }
    uploading.value = true;
    const reader = new FileReader();
    pendingFile = reader;
    function failed() {
        if (pendingFile !== reader) return;
        pendingFile = null;
        uploading.value = false;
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
        uploading.value = false;
        if (!design.image) {
            design.imagePos = shape.value.polo ? { x: 85, y: 0.36 } : { x: 0, y: printedText.value ? 0.57 : 0.36 };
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
    design.note = '';
}

onBeforeUnmount(cancelUpload);

// X is measured from the center of the viewBox. Y is a fraction of the selected shirt's height.
function place(position: Position, x: number, y: number) {
    position.x = Math.max(-122, Math.min(122, x));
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
    emit('product', false);
    step.value = 0;
    fabric.value = defaultTee;
    quantityInput.value = String(shirts.minimum);
    expanded.value = false;
    autoInk.value = true;
}

const editor = ref<HTMLElement>();
const dialog = ref<HTMLDialogElement>();
const downloadUrl = ref('');
const canShare = ref(false);
let generated: File | undefined;
let observer: IntersectionObserver | undefined;
const emit = defineEmits<{ visible: [visible: boolean]; product: [polo: boolean] }>();

function release() {
    if (downloadUrl.value) URL.revokeObjectURL(downloadUrl.value);
    downloadUrl.value = '';
    generated = undefined;
}
onMounted(() => {
    observer = new IntersectionObserver(([entry]) => emit('visible', !!entry?.isIntersecting), { rootMargin: '-8% 0px 0px' });
    if (editor.value) observer.observe(editor.value);
});
onBeforeUnmount(() => {
    release();
    observer?.disconnect();
});
watch([step, fabric, quantityInput, () => design.color, () => design.text, () => design.shape, () => design.image], () => {
    design.message = '';
});

async function saveDesign(send: boolean) {
    if (!preview.value || !valid.value || busy.value || uploading.value) return;
    busy.value = true;
    design.message = '';
    try {
        const blob = await createEstimateCard({
            svg: preview.value,
            shape: name.value,
            brand: printedText.value,
            color: colorName.value || 'ยังไม่เลือกสี',
            hex: design.color,
            fabric: fabric.value,
            quantity: quantity.value,
            unit: price.value?.unit || 'รอประเมิน',
            total: price.value?.total || 'รอประเมิน',
            terms: terms.value,
            note: note.value,
            text: printedText.value,
            ink: inkColor.value,
            fontSize: fontSize.value,
            x: labelX.value,
            y: labelY.value,
        });
        if (send) {
            // Share from a second, explicit tap so user activation survives async SVG/font rendering on iOS.
            release();
            generated = new File([blob], 'somsri-design.png', { type: 'image/png' });
            downloadUrl.value = URL.createObjectURL(blob);
            canShare.value = !!navigator.canShare?.({ files: [generated] });
            dialog.value?.showModal();
        } else {
            downloadEstimateCard(blob);
            design.message = 'หากรูปเปิดในหน้าต่างใหม่ ให้กดค้างที่ภาพเพื่อบันทึก';
        }
    } catch {
        design.message = 'สร้างรูปไม่ได้ กรุณาลองใหม่ หรือแคปหน้าจอส่งให้ทีมสมศรีทาง LINE';
    } finally {
        busy.value = false;
    }
}

async function shareFile() {
    if (!generated) return;
    try {
        await navigator.share({ files: [generated] });
    } catch (e) {
        if (!(e instanceof Error && e.name === 'AbortError')) canShare.value = false;
    }
}
const steps = ['ผ้าและจำนวน', 'สีเสื้อ', 'ชื่อและโลโก้'];
const placements = ['อกซ้าย', 'กลางอก', 'เต็มหน้า'];
</script>

<template>
    <div id="make" ref="editor" class="bu-editor">
        <div class="bu-stage">
            <div class="bu-sticky">
                <div class="bu-type" role="group" aria-label="สินค้า">
                    <button id="dz-tee" type="button" :aria-pressed="!shape.polo" @click="selectType(false)">เสื้อยืด</button>
                    <button id="dz-polo" type="button" :aria-pressed="shape.polo" @click="selectType(true)">เสื้อโปโล</button>
                </div>
                <div class="bu-visual">
                    <button type="button" class="bu-arrow" aria-label="ทรงก่อนหน้า" @click="spin(-1)"><span aria-hidden="true" /></button>
                    <svg id="dsvg" ref="preview" viewBox="20 20 680 680" role="img" :aria-label="'ตัวอย่างเสื้อทรง ' + shape.name">
                        <defs>
                            <linearGradient id="dz-sh" x1="0" x2="1" y1="0" y2="0">
                                <stop offset="0" stop-color="#000000" stop-opacity="0.13" />
                                <stop offset="0.32" stop-color="#000000" stop-opacity="0" />
                                <stop offset="0.68" stop-color="#000000" stop-opacity="0" />
                                <stop offset="1" stop-color="#000000" stop-opacity="0.13" />
                            </linearGradient>
                            <clipPath id="dz-cl"><path id="dz-clip" :d="shape.outline" :transform="shape.transform" /></clipPath>
                            <radialGradient id="dz-fold">
                                <stop stop-color="#32151c" stop-opacity=".16" />
                                <stop offset="1" stop-color="#32151c" stop-opacity="0" />
                            </radialGradient>
                        </defs>
                        <g id="dz-body" :transform="shape.transform">
                            <path id="dz-fill" :d="shape.outline" :fill="shirtColor" />
                            <path id="dz-shade" :d="shape.outline" fill="url(#dz-sh)" />
                            <path id="dz-neck" :d="shape.neck" fill="#000000" fill-opacity="0.28" />
                            <path id="dz-lines" :d="shape.lines" :fill="lineColor" fill-opacity="0.38" />
                        </g>
                        <g clip-path="url(#dz-cl)" pointer-events="none" fill="url(#dz-fold)">
                            <ellipse cx="182" cy="338" rx="16" ry="103" transform="rotate(-11 182 338)" />
                            <ellipse cx="538" cy="338" rx="16" ry="103" transform="rotate(11 538 338)" />
                            <ellipse cx="230" cy="552" rx="14" ry="108" transform="rotate(17 230 552)" />
                            <ellipse cx="490" cy="552" rx="14" ry="108" transform="rotate(-17 490 552)" />
                        </g>
                        <path id="dz-seams" :d="shape.seams" fill="none" :stroke="lineColor" stroke-opacity="0.44" stroke-width="2.4" stroke-linejoin="round" />
                        <path id="dz-stitch" :d="shape.stitch" fill="none" :stroke="lineColor" stroke-opacity="0.44" stroke-width="1.8" stroke-dasharray="6 5" />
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
                                v-show="printedText || !design.image"
                                id="dz-label"
                                class="dz-it dz-tx"
                                :x="labelX"
                                :y="labelY"
                                :fill="inkColor"
                                :font-size="fontSize"
                                font-weight="700"
                                text-anchor="middle"
                                dominant-baseline="central"
                                tabindex="0"
                                role="img"
                                aria-label="ข้อความบนเสื้อ ลากหรือกดปุ่มลูกศรเพื่อย้าย"
                                @pointerdown="startDrag($event, design.textPos)"
                                @keydown="moveWithKey($event, design.textPos)"
                            >
                                {{ printedText || 'แบรนด์ของคุณ' }}
                            </text>
                        </g>
                    </svg>
                    <button type="button" class="bu-arrow" aria-label="ทรงถัดไป" @click="spin(1)"><span aria-hidden="true" /></button>
                </div>
                <div class="bu-shape">
                    <strong aria-live="polite">{{ name }}</strong>
                    <div class="bu-dots" role="group" aria-label="เปลี่ยนทรงเสื้อ">
                        <button
                            v-for="option in options"
                            :key="option.id"
                            type="button"
                            :title="option.name"
                            :aria-label="option.name"
                            :aria-pressed="shape.id === option.id"
                            @click="design.shape = option.id"
                        />
                    </div>
                    <small>{{ printedText || design.image ? 'ลากข้อความหรือรูปเพื่อย้ายตำแหน่ง' : 'มี ' + options.length + ' ทรง กดดูได้เลย ยังไม่เลือกก็ได้' }}</small>
                </div>
            </div>
        </div>
        <div class="bu-config">
            <div class="bu-tabs" role="group" aria-label="ปรับแบบเสื้อ">
                <button v-for="(label, i) of steps" :key="label" type="button" :aria-pressed="step === i" @click="step = i">
                    {{ label }} <small>{{ i === 0 ? 'ดูราคาได้เลย' : 'ไม่เลือกก็ได้' }}</small>
                </button>
            </div>
            <div class="bu-controls">
                <div v-if="step === 0" class="bu-order">
                    <div class="bu-between">
                        <h3>เนื้อผ้า</h3>
                        <small>ราคาต่อตัวที่ {{ price ? money(quantity) : group.minimum }} ตัว</small>
                    </div>
                    <div class="bu-fabrics" role="group" aria-label="เลือกเนื้อผ้า">
                        <button v-for="[label, caption] in choices" :key="label" type="button" :aria-pressed="fabric === label" @click="fabric = label">
                            <span
                                ><b>{{ label }}</b> <small v-if="caption">{{ caption }}</small></span
                            >
                            <strong>{{ rate(label) }} บาท</strong>
                        </button>
                    </div>
                    <button v-if="!shape.polo" type="button" class="bu-link" :aria-expanded="expanded" @click="expanded = !expanded">
                        {{ expanded ? 'แสดงเฉพาะผ้าแนะนำ' : 'ดูผ้าเสื้อยืดเพิ่มเติม' }}
                    </button>
                    <div class="bu-amount">
                        <div class="bu-quantity">
                            <label for="quote-quantity">จำนวน</label>
                            <span>ขั้นต่ำ {{ group.minimum }} ตัว</span>
                            <small>ต่อสีต่อแบบ</small>
                            <input
                                id="quote-quantity"
                                v-model="quantityInput"
                                inputmode="numeric"
                                type="text"
                                autocomplete="off"
                                :aria-invalid="!valid"
                                @focus="($event.target as HTMLInputElement).select()"
                            >
                            ตัว
                        </div>
                        <p v-if="!valid" role="alert" class="bu-warn">{{ inputError }}</p>
                    </div>
                    <div role="group" class="bu-tiers" aria-label="จำนวนสั่งผลิตและราคาต่อหน่วย">
                        <button v-for="(tier, i) in tiers" :key="tier.min" type="button" :aria-pressed="price?.tier === i" @click="quantityInput = String(tier.min)">
                            {{ tier.min }}–{{ group.tiers[i]!.max }} ตัว
                            <b>{{ tier.unit }} บาท</b>
                        </button>
                    </div>
                </div>
                <div v-else-if="step === 1">
                    <div class="bu-between">
                        <h3>{{ fabric.startsWith('Cotton Comb') ? 'สีผ้าของโรงงาน 40 สี' : 'เลือกสีตัวอย่าง' }}</h3>
                        <span class="bu-swatch-label"><i :style="{ background: shirtColor }" />{{ colorName || 'ยังไม่เลือก' }}</span>
                    </div>
                    <div id="dz-colors" class="bu-palette" role="group" aria-label="สีเสื้อ">
                        <button
                            v-for="(hex, i) in fabricColors"
                            :key="hex"
                            type="button"
                            :aria-pressed="hex === design.color"
                            :class="{ 'bu-offset': Math.floor(i / 8) % 2 }"
                            :style="{ '--swatch': hex }"
                            :aria-label="colorNames[i]"
                            :title="colorNames[i]"
                            @click="design.color = hex"
                        >
                            <span v-if="hex === design.color" :style="{ color: dark ? 'white' : '#29151a' }">✓</span>
                        </button>
                    </div>
                    <div class="bu-between">
                        <button type="button" class="bu-link" @click="design.color = ''">ยังไม่แน่ใจเรื่องสี</button>
                        <LineContact target="_blank" rel="noopener" class="bu-link">อยากได้สีอื่น</LineContact>
                    </div>
                    <small>สีบนจอเป็นภาพจำลอง กรุณายืนยันสีที่มีสำหรับ {{ fabric }} กับทีมงานก่อนผลิต</small>
                </div>
                <div v-else>
                    <div class="bu-art">
                        <div>
                            <label for="dz-text">ชื่อแบรนด์</label>
                            <input id="dz-text" v-model="design.text" type="text" maxlength="24" placeholder="พิมพ์แล้วดูบนเสื้อ" >
                            <input v-if="printedText" v-model.number="design.textSize" type="range" aria-label="ขนาดข้อความ" min="18" max="94" >
                        </div>
                        <div>
                            <label for="dz-file">โลโก้หรือลาย</label>
                            <input id="dz-file" ref="upload" hidden type="file" accept="image/png,image/jpeg,image/webp" @change="readLogo" >
                            <button type="button" class="bu-upload" @click="upload?.click()">{{ uploading ? 'กำลังเปิดรูป…' : design.image ? 'เปลี่ยนโลโก้' : 'ใส่โลโก้' }}</button>
                            <template v-if="design.image">
                                <input v-model.number="design.imageSize" type="range" min="40" max="420" aria-label="ขนาดโลโก้" >
                                <button type="button" class="bu-link" @click="removeLogo">ลบรูป</button>
                            </template>
                            <small role="status">{{ design.note || 'รูปอยู่ในเครื่องคุณเท่านั้น' }}</small>
                        </div>
                    </div>
                    <template v-if="design.image || printedText">
                        <div class="bu-positions" role="group" :aria-label="design.image ? 'จัดตำแหน่งรูป' : 'จัดตำแหน่งข้อความ'">
                            <button v-for="(item, index) in placements" :key="item" type="button" @click="align(index)">{{ item }}</button>
                        </div>
                    </template>
                    <template v-if="printedText || !design.image">
                        <div class="bu-between">
                            <h3>สีชื่อแบรนด์</h3>
                            <button
                                class="bu-swatch-label"
                                type="button"
                                :aria-pressed="autoInk"
                                @click="
                                    autoInk = true;
                                    inkDraft = null;
                                "
                            >
                                <i :style="{ background: inkColor }" />สีอัตโนมัติ
                            </button>
                        </div>
                        <div class="bu-inks" role="group" aria-label="สีตัวอักษร">
                            <button
                                v-for="ink in inks"
                                :key="ink.hex"
                                type="button"
                                :aria-label="ink.name"
                                :title="ink.name"
                                :aria-pressed="!autoInk && ink.hex === design.ink"
                                :style="{ '--swatch': ink.hex }"
                                @click="pickInk(ink.hex)"
                            />
                        </div>
                        <div class="bu-hex">
                            <input id="dz-ink-custom" type="color" aria-label="เลือกสีข้อความเอง" :value="inkColor" @input="pickInk(($event.target as HTMLInputElement).value)" >
                            <input id="dz-ink-hex" maxlength="7" aria-label="รหัสสีข้อความ" :value="inkDraft ?? inkColor" @input="editInk" @blur="finishInk" @keydown.enter="finishInk" >
                            <small>เลือกสีเองได้</small>
                        </div>
                    </template>
                    <small>ยังไม่มีโลโก้ก็สั่งได้ ทีม Artwork ช่วยออกแบบให้ฟรี</small>
                </div>
            </div>
        </div>
        <div class="bu-total" aria-label="สรุปราคา">
            <div class="bu-summary" aria-live="polite">
                <span>{{ fabric }} · {{ valid ? money(quantity) + ' ตัว' : 'ขั้นต่ำ ' + group.minimum + ' ตัว' }}</span>
                <div v-if="price" class="bu-values" :class="{ 'bu-range': range }">
                    <div>
                        <small>ประมาณตัวละ</small><strong id="quote-unit">{{ price.unit }} <em>บาท</em></strong>
                    </div>
                    <div>
                        <small>รวมประมาณ</small><strong id="quote-total">{{ price.total }} <em>บาท</em></strong>
                    </div>
                </div>
                <b v-else>{{ special ? 'มากกว่า 700 ตัว ขอราคาพิเศษทาง LINE' : inputError }}</b>
                <small v-if="range && price">เลือกสีขาวหรือสีอื่นเพื่อดูราคาตามสี</small>
                <small>{{ terms }}</small>
            </div>
            <div v-if="offer" class="bu-upgrade">
                <div class="bu-offer">
                    <div aria-live="polite" aria-atomic="true">
                        <b>สั่งเพิ่มอีก {{ offer.extra }} ตัว</b>
                        <div class="bu-new-rate">
                            <strong>เหลือตัวละ {{ offer.unit }} บาท</strong>
                            <s :aria-label="'เดิมตัวละ ' + offer.previous + ' บาท'">{{ offer.previous }}</s>
                        </div>
                        <span
                            >ประหยัดรวม {{ offer.savings }} บาท <span class="bu-discount">(ตัวละ {{ offer.perShirt }} บาท)</span></span
                        >
                    </div>
                    <button type="button" @click="quantityInput = String(offer.target)">เปลี่ยนเป็น {{ offer.target }} ตัว</button>
                </div>
            </div>
            <div class="bu-save-row">
                <button id="dz-send" type="button" :disabled="!valid || busy || uploading" @click="saveDesign(true)">
                    <Icon name="simple-icons:line" mode="svg" size="22" aria-hidden="true" /> บันทึกรูปและส่งทาง LINE
                </button>
                <button id="dz-save" type="button" :disabled="!valid || busy || uploading" @click="saveDesign(false)">บันทึกรูปไว้ก่อน</button>
            </div>
            <small v-if="design.message || busy" role="status">{{ busy ? 'กำลังสร้างรูป…' : design.message }}</small>
        </div>
        <dialog ref="dialog" class="bu-share" aria-labelledby="bu-share-title" @close="release">
            <div class="bu-between">
                <h3 id="bu-share-title">สรุปแบบและราคา</h3>
                <button type="button" aria-label="ปิด" @click="dialog?.close()">×</button>
            </div>
            <img v-if="downloadUrl" :src="downloadUrl" alt="ภาพสรุปแบบเสื้อและราคาสำหรับส่งให้ฝ่ายขาย" width="360" height="480" >
            <button v-if="canShare" type="button" class="bu-share-main" @click="shareFile">แชร์รูปแล้วเลือก LINE</button>
            <a v-if="downloadUrl" :href="downloadUrl" download="somsri-design.png" class="bu-share-main">บันทึกรูปลงเครื่อง</a>
            <LineContact target="_blank" rel="noopener">เปิด LINE สมศรีเพื่อแนบรูป</LineContact>
            <small>บันทึกรูปแล้วแนบในแชทเพื่อให้ฝ่ายขายยืนยันราคา</small>
        </dialog>
    </div>
    <div class="bu-post">
        <span>ราคาเบื้องต้นสำหรับคละไซซ์ S–XL ยอดจริงขึ้นอยู่กับทรง ลาย และไซซ์ <LineContact target="_blank" rel="noopener">ขอราคาพิเศษทาง LINE</LineContact></span>
        <button id="dz-reset" type="button" class="bu-link" @click="reset">เริ่มใหม่</button>
    </div>
</template>

<style scoped src="./designer.css"></style>
