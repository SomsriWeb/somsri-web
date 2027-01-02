export type EstimateCard = {
    svg: SVGSVGElement;
    shape: string;
    brand: string;
    color: string;
    hex: string;
    fabric: string;
    quantity: number;
    unit: string;
    total: string;
    terms: string;
    note: string;
    text: string;
    ink: string;
    fontSize: number;
    x: number;
    y: number;
};

const face = '"DB Helvethaica X", sans-serif';
const white = '#ffffff';
const cream = '#f9dec9';
const wordmark = '/brand-uniform-v2/wordmark/somsri.svg';

function loadImage(src: string) {
    return new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Image unavailable for PNG export'));
        image.src = src;
    });
}

// Capture the same SVG the customer sees. Draw their local logo and the Thai type
// separately so that exported images need no external resources inside the SVG.
async function prepareShirt(data: EstimateCard) {
    const svg = data.svg.cloneNode(true) as SVGSVGElement;
    const label = data.svg.querySelector('text');
    const family = label ? getComputedStyle(label).fontFamily : face;
    const image = svg.querySelector('image');
    const src = image?.getAttribute('href');
    const outline = svg.querySelector<SVGPathElement>('clipPath path');
    const { x, y, width, height } = data.svg.viewBox.baseVal;
    svg.querySelector('text')?.remove();
    image?.remove();
    svg.removeAttribute('style');
    svg.setAttribute('width', '1350');
    svg.setAttribute('height', '1350');
    const font = '700 ' + data.fontSize + 'px ' + family;
    const [shirt, logo] = await Promise.all([
        loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg))),
        src && image?.style.display !== 'none' ? loadImage(src) : null,
        data.text ? document.fonts.load(font, data.text) : null,
    ]);

    return (ctx: CanvasRenderingContext2D) => {
        ctx.save();
        ctx.shadowColor = '#46161b38';
        ctx.shadowBlur = 37;
        ctx.shadowOffsetY = 15;
        ctx.drawImage(shirt, 75, 74, 450, 450);
        ctx.restore();

        ctx.save();
        ctx.translate(75, 74);
        ctx.scale(450 / width, 450 / height);
        ctx.translate(-x, -y);
        if (outline) {
            const clip = new Path2D();
            clip.addPath(new Path2D(outline.getAttribute('d')!), outline.transform.baseVal.consolidate()?.matrix);
            ctx.clip(clip);
        }
        if (logo && image) {
            ctx.drawImage(logo, image.x.baseVal.value, image.y.baseVal.value, image.width.baseVal.value, image.height.baseVal.value);
        }
        if (data.text) {
            ctx.font = font;
            ctx.textBaseline = 'middle';
            ctx.textAlign = 'center';
            ctx.fillStyle = data.ink;
            ctx.fillText(data.text, data.x, data.y);
        }
        ctx.restore();
    };
}

function drawBackdrop(ctx: CanvasRenderingContext2D, mark: HTMLImageElement) {
    ctx.fillStyle = '#f4e4da';
    ctx.fillRect(0, 0, 600, 540);
    const ratio = mark.naturalHeight / mark.naturalWidth;
    ctx.save();
    ctx.globalAlpha = 0.14;
    for (let row = 0; row < 7; row++) {
        for (let x = row % 2 ? -10 : 64; x < 650; x += 148) {
            if (row === 0 && (x < 160 || x > 310)) continue;
            ctx.save();
            ctx.translate(x, 34 + row * 81);
            ctx.rotate(-Math.PI / 7);
            ctx.drawImage(mark, -49, -49 * ratio, 98, 98 * ratio);
            ctx.restore();
        }
    }
    ctx.restore();
    ctx.drawImage(mark, 32, 24, 112, 112 * ratio);
}

function drawSummary(ctx: CanvasRenderingContext2D, data: EstimateCard) {
    const amount = (value: string) => (/^\d/.test(value) ? value + ' บาท' : value);
    function line(value: string, x: number, y: number, size: number, max: number, color = white, weight = 500, align: CanvasTextAlign = 'left') {
        ctx.fillStyle = color;
        ctx.textAlign = align;
        ctx.textBaseline = 'middle';
        ctx.font = weight + ' ' + size + 'px ' + face;
        const width = ctx.measureText(value).width;
        if (width > max) ctx.font = weight + ' ' + (size * max) / width + 'px ' + face;
        ctx.fillText(value, x, y);
    }

    ctx.fillStyle = '#590d23';
    ctx.fillRect(0, 540, 600, 260);
    line(data.shape, 32, 573, 39, data.brand ? 257 : 536, white, 700);
    if (data.brand) line('แบรนด์ ' + data.brand, 568, 576, 27, 265, cream, 700, 'right');

    if (data.hex) {
        ctx.fillStyle = data.hex;
        ctx.strokeStyle = white;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(42, 611, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }
    const color = data.color || 'ยังไม่เลือกสี';
    const details = [color, 'ผ้า ' + data.fabric, data.quantity.toLocaleString('en-US') + ' ตัว'].join('   ·   ');
    line(details, data.hex ? 60 : 32, 612, 26, data.hex ? 508 : 536);
    ctx.fillStyle = '#ffffff4d';
    ctx.fillRect(32, 636, 536, 1);
    line('ประมาณตัวละ', 32, 664, 24, 233, cream);
    line('รวมประมาณ', 296, 664, 24, 272, cream);
    line(amount(data.unit), 32, 701, 59, 250, white, 700);
    line(amount(data.total), 296, 701, 59, 272, white, 700);
    line(data.terms, 32, 742, 21, 536, cream);
    line(data.note, 32, 767, 21, 536, cream);
}

export async function createEstimateCard(data: EstimateCard): Promise<Blob> {
    const canvas = document.createElement('canvas');
    canvas.width = 1800;
    canvas.height = 2400;
    try {
        const ctx = canvas.getContext('2d')!;
        ctx.scale(3, 3);
        const [mark, drawShirt] = await Promise.all([loadImage(wordmark), prepareShirt(data), document.fonts.load('700 39px ' + face, 'เสื้อ'), document.fonts.load('500 24px ' + face, 'บาท')]);
        drawBackdrop(ctx, mark);
        drawShirt(ctx);
        drawSummary(ctx, data);
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
        if (!blob) throw new Error('PNG export unavailable');
        return blob;
    } finally {
        // Release the large backing store promptly on phones with a low canvas memory limit.
        canvas.width = canvas.height = 0;
    }
}

export function downloadEstimateCard(blob: Blob) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'somsri-estimate.png';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
}
