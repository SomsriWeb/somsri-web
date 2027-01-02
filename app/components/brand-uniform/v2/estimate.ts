import tables from './tables.json';

// Keep the calculator and the published price sheets on the same tiers.
function group(sheet: (typeof tables)[number]) {
    const tiers = sheet.columns.slice(1).map((label) => {
        const [min, max] = label.split('–').map(Number);
        return { min: min!, max: max! };
    });
    return { tiers, minimum: tiers[0]!.min, maximum: tiers[tiers.length - 1]!.max, rows: sheet.rows };
}

export const shirts = group(tables[0]!);
export const polos = group(tables[2]!);
export const defaultTee = 'Cotton Comb 32';
export const defaultPolo = 'Dry Tech / Dry Feel';
export const lacoste = 'TC Lacoste';
export const featured = [
    [defaultTee, 'ใส่สบาย เหมาะกับเสื้อแบรนด์'],
    ['Cotton Comb 20', 'เนื้อหนา อยู่ทรง'],
    ['Supersoff 30', 'นุ่มพิเศษ'],
    ['Cotton 25 Heavy', 'หนา ทิ้งตัวสวย'],
    ['Cotton Comb 40 Interlock', 'เนื้อแน่น เรียบลื่น'],
    ['TC', 'ดูแลง่าย ราคาประหยัด'],
] as const;
export const cottonChoices = [...featured, ...shirts.rows.filter(([name]) => !featured.some(([label]) => label === name)).map(([name]) => [name!, ''] as const)];
export const poloChoices = [...new Set(polos.rows.map(([name]) => (name!.startsWith(lacoste) ? lacoste : name!)))].map((name) => [name, name === lacoste ? 'ราคาขึ้นกับสี' : ''] as const);

export function money(value: number) {
    return value.toLocaleString('en-US');
}

function priceRange(values: number[]) {
    const low = Math.min(...values);
    const high = Math.max(...values);
    return low === high ? money(low) : money(low) + '–' + money(high);
}

export function quote(product: typeof shirts, fabric: string, quantity: number, hex: string) {
    const tier = product.tiers.findIndex(({ min, max }) => quantity >= min && quantity <= max);
    if (!Number.isSafeInteger(quantity) || tier < 0) return null;
    // No color choice is required. Show both possible prices until white or a color is chosen.
    const names = fabric === lacoste ? [!hex || hex === '#ffffff' ? 'TC Lacoste สีขาว' : '', hex !== '#ffffff' ? 'TC Lacoste สีอื่น' : ''] : [fabric];
    const prices = product.rows.filter(([name]) => names.includes(name!)).map((row) => Number(row[tier + 1]));
    if (!prices.length || prices.some((p) => !Number.isFinite(p) || p <= 0)) return null;
    return { unit: priceRange(prices), total: priceRange(prices.map((price) => price * quantity)), prices, tier };
}

// Compare the same larger order at both rates, matching color variants by row.
export function volumeOffer(product: typeof shirts, fabric: string, quantity: number, hex: string) {
    const current = quote(product, fabric, quantity, hex);
    if (!current) return null;
    const target = product.tiers[current.tier + 1]?.min;
    if (!target) return null;
    const next = quote(product, fabric, target, hex);
    if (!next || next.prices.length !== current.prices.length) return null;
    const discounts = current.prices.map((unit, i) => unit - next.prices[i]!);
    if (discounts.some((value) => value <= 0)) return null;
    return {
        target,
        extra: target - quantity,
        unit: next.unit,
        previous: current.unit,
        perShirt: priceRange(discounts),
        savings: priceRange(discounts.map((value) => value * target)),
    };
}
