<script setup lang="ts">
import {
    headbandFabrics,
    headbandFabricWeights,
    headbandPriceNote,
    headbandPrices,
    headbandProductionDays,
    headbandSizeLabel,
    headbandSizes,
    headbandTiers,
    type HeadbandSize,
} from '~/lib/headbandPricing';
import { LINE_LINK } from '~/lib/lineLink';

const lineLink = inject<string>(LINE_LINK, 'https://contact.somsritshirt.com/0d6d8');
const size = ref<HeadbandSize>(headbandSizes[1]);
const fabricIndex = ref(0);
const inputQuantity = ref<number | ''>(200);
const minimum = headbandTiers[0];
const quantity = computed(() => Math.max(minimum, Math.floor(Number(inputQuantity.value))));
const formatter = new Intl.NumberFormat('th-TH');
const format = formatter.format;

const quote = computed(() => {
    const rates = headbandPrices[size.value][fabricIndex.value]!;
    const tier = headbandTiers.findLastIndex((threshold) => threshold <= quantity.value);
    const unit = rates[tier]!;
    const next = headbandTiers.findIndex((threshold, index) => threshold > quantity.value && rates[index] !== unit);

    let hint = 'ได้ราคาต่อชิ้นที่ดีที่สุดของสเปกนี้แล้ว';
    if (Number(inputQuantity.value) < minimum) {
        hint = `ขั้นต่ำ ${format(minimum)} ชิ้น`;
    } else if (next >= 0) {
        hint = `สั่งครบ ${format(headbandTiers[next]!)} ชิ้น เหลือชิ้นละ ${format(rates[next]!)} บาท`;
    }
    return { unit, total: unit * quantity.value, hint };
});

const specification = computed(() =>
    [
        'สนใจสั่งทำผ้าโพกหัว',
        `ขนาด: ${headbandSizeLabel(size.value)} ซม.`,
        `เนื้อผ้า: ${headbandFabrics[fabricIndex.value]}`,
        `จำนวน: ${format(quantity.value)} ชิ้น`,
        `ราคาเบื้องต้นบนเว็บ: ${format(quote.value.unit)} บาท/ชิ้น`,
        headbandPriceNote,
        `ระยะเวลาผลิต ${headbandProductionDays} วัน`,
    ].join('\n'),
);

const defaultCopyLabel = 'คัดลอกสเปกนี้';
const copyLabel = ref(defaultCopyLabel);
watch([size, fabricIndex, inputQuantity], () => {
    copyLabel.value = defaultCopyLabel;
});

function copyWithSelection(text: string) {
    const previousFocus = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position: fixed; top: 0; left: 0; opacity: 0';
    document.body.append(field);
    try {
        field.select();
        return document.execCommand('copy');
    } catch {
        return false;
    } finally {
        field.remove();
        if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    }
}

async function copySpecification() {
    const text = specification.value;
    let copied = true;
    try {
        await navigator.clipboard.writeText(text);
    } catch {
        copied = copyWithSelection(text);
    }
    if (text === specification.value) {
        copyLabel.value = copied ? 'คัดลอกแล้ว วางในแชทไลน์ได้เลย' : 'คัดลอกไม่สำเร็จ ลองอีกครั้ง';
    }
}
</script>

<template>
    <section id="price" class="sec" aria-labelledby="p" style="padding-top: 0">
        <div class="wrap">
            <div class="head">
                <h2 id="p">เรทราคารับทำผ้าโพกหัว</h2>
                <p>เลือกสเปกแล้วเห็นราคาเบื้องต้นทันที คัดลอกไปวางในไลน์เพื่อขอใบเสนอราคาได้เลย</p>
                <p>ขั้นต่ำ {{ minimum }} ชิ้นทุกขนาดและทุกเนื้อผ้า ระยะเวลาผลิต {{ headbandProductionDays }} วัน</p>
            </div>
            <div class="calc">
                <div class="ctl">
                    <fieldset>
                        <legend>ขนาด</legend>
                        <div class="pills">
                            <label v-for="option in headbandSizes" :key="option">
                                <input v-model="size" type="radio" name="sz" :value="option" >
                                <span>{{ headbandSizeLabel(option) }} ซม.</span>
                            </label>
                        </div>
                    </fieldset>
                    <fieldset>
                        <legend>เนื้อผ้า</legend>
                        <div class="pills">
                            <label v-for="(fabric, index) in headbandFabrics" :key="fabric">
                                <input v-model="fabricIndex" type="radio" name="fb" :value="index" >
                                <span>{{ fabric }}</span>
                            </label>
                        </div>
                    </fieldset>
                    <div>
                        <label class="lab" for="q">จำนวน (ชิ้น)</label>
                        <div class="qty">
                            <input
                                id="q"
                                v-model.number="inputQuantity"
                                type="number"
                                :min="minimum"
                                step="10"
                                inputmode="numeric"
                                @blur="inputQuantity = quantity"
                            >
                            <input
                                id="qr"
                                v-model.number="inputQuantity"
                                type="range"
                                :min="minimum"
                                max="1500"
                                step="50"
                                aria-label="เลื่อนเลือกจำนวน"
                            >
                        </div>
                    </div>
                </div>
                <div class="out" aria-live="polite">
                    <span>ราคาต่อชิ้น</span>
                    <span class="u"
                        ><span id="unit">{{ format(quote.unit) }}</span> <small>บาท</small></span
                    >
                    <span id="tot" class="t">รวม {{ format(quantity) }} ชิ้น = {{ format(quote.total) }} บาท</span>
                    <span>{{ headbandPriceNote }}</span>
                    <span id="sv" class="sv">{{ quote.hint }}</span>
                    <button id="copy" type="button" class="btn btn-w" @click="copySpecification">{{ copyLabel }}</button>
                    <a class="btn btn-line" :href="lineLink" target="_blank" rel="noopener">
                        <svg aria-hidden="true"><use href="#i-line" /></svg>
                        เปิดไลน์ ขอใบเสนอราคา
                    </a>
                </div>
            </div>
            <div class="tw">
                <table>
                    <caption>
                        ตารางราคา (บาท/ชิ้น)
                    </caption>
                    <thead>
                        <tr>
                            <th scope="col">ขนาด</th>
                            <th scope="col">เนื้อผ้า</th>
                            <th v-for="tier in headbandTiers" :key="tier" scope="col">{{ format(tier) }}+</th>
                        </tr>
                    </thead>
                    <tbody>
                        <template v-for="option in headbandSizes" :key="option">
                            <tr v-for="(fabric, index) in headbandFabrics" :key="fabric" :class="{ first: index === 0 }">
                                <th v-if="index === 0" scope="rowgroup" :rowspan="headbandFabrics.length" class="sz">
                                    {{ headbandSizeLabel(option) }} ซม.
                                </th>
                                <th scope="row">
                                    {{ fabric }}<small>{{ headbandFabricWeights[index] }} แกรม</small>
                                </th>
                                <td v-for="(price, column) in headbandPrices[option][index]" :key="column">{{ price }}</td>
                            </tr>
                        </template>
                    </tbody>
                </table>
            </div>
            <ul class="notes">
                <li>{{ headbandPriceNote }}</li>
                <li>เป็นราคาเบื้องต้น ยืนยันราคาจริงในใบเสนอราคา</li>
            </ul>
        </div>
    </section>
</template>
