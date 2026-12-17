export const headbandSizes = ['30x30', '38x76', '75x150'] as const;
export const headbandFabrics = ['ไหมอิตาลี', 'ซาติน', 'โพลีเอสเตอร์'] as const;
export const headbandFabricWeights = ['105–110', '100', '250'] as const;
export const headbandTiers = [100, 200, 500, 1000] as const;
export const headbandProductionDays = 20;
export const headbandPriceNote = 'ราคารวมพิมพ์ลายเต็มผืนแล้ว ยังไม่รวม VAT 7% และค่าจัดส่ง';

export type HeadbandSize = (typeof headbandSizes)[number];
type FabricRates = readonly [number, number, number, number];

// Each size lists fabrics in headbandFabrics order, with one price per quantity tier.
export const headbandPrices = {
    '30x30': [
        [85, 85, 75, 60],
        [90, 90, 80, 65],
        [68, 67, 61, 50],
    ],
    '38x76': [
        [115, 115, 105, 90],
        [120, 120, 110, 95],
        [105, 100, 90, 75],
    ],
    '75x150': [
        [275, 275, 260, 240],
        [290, 290, 275, 255],
        [220, 215, 200, 185],
    ],
} as const satisfies Record<HeadbandSize, readonly [FabricRates, FabricRates, FabricRates]>;

const allPrices = Object.values(headbandPrices).flat(2);
export const headbandLowPrice = Math.min(...allPrices);
export const headbandHighPrice = Math.max(...allPrices);
export const headbandStartingPrices = headbandFabrics.map((_, index) =>
    Math.min(...headbandSizes.flatMap((size) => headbandPrices[size][index]!)),
);

export function headbandSizeLabel(size: HeadbandSize) {
    return size.replace('x', ' × ');
}
