import { readdir } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';
import { addTemplate, defineNuxtModule } from 'nuxt/kit';
import sharp from 'sharp';

/** ความกว้างต่ำสุดที่คุ้มจะทำหลายขนาด (ตรงกับขนาดเล็กสุดใน app/components/AppImg.vue) */
const MIN_RESPONSIVE_WIDTH = 828;
const IMAGE = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif']);
// ภาพเสื้อใน /shop มีหลายร้อยรูปและไม่ได้แสดงผ่าน AppImg
const IGNORED = '/image/mockup/';

async function* walk(dir: string): AsyncGenerator<string> {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) yield* walk(path);
        else if (IMAGE.has(extname(entry.name).toLowerCase())) yield path;
    }
}

async function readSizes(root: string) {
    const sizes: Record<string, [width: number, height: number]> = {};
    for await (const file of walk(root)) {
        const url = '/' + relative(root, file).split(sep).join('/').normalize('NFC');
        if (url.startsWith(IGNORED)) continue;
        // ข้ามไฟล์ที่อ่านไม่ได้ (AppImg จะถือว่าเป็นรูปใหญ่)
        const meta = await sharp(file).metadata().catch(() => null);
        if (!meta?.width || !meta.height) continue;
        const rotated = (meta.orientation ?? 1) >= 5;
        sizes[url] = rotated ? [meta.height, meta.width] : [meta.width, meta.height];
    }
    return sizes;
}

/**
 * อ่านขนาดรูปใน public/ ตอน build
 * - `#build/small-images.mjs` (ใช้ใน AppImg): รูปที่แคบกว่า 828px ส่งขนาดเดียวพอ
 * - `#image-sizes` (ใช้ใน server/plugins/page-speed.ts): กว้าง/สูงของทุกรูป ไว้จองพื้นที่ก่อนรูปโหลด
 */
export default defineNuxtModule({
    meta: { name: 'image-sizes' },
    setup(_options, nuxt) {
        let sizes: ReturnType<typeof readSizes> | undefined;
        const getSizes = () => (sizes ??= readSizes(join(nuxt.options.rootDir, 'public')));

        addTemplate({
            filename: 'small-images.mjs',
            getContents: async () => {
                const small = Object.entries(await getSizes()).filter(([, [width]]) => width < MIN_RESPONSIVE_WIDTH);
                return `export default new Set(${JSON.stringify(small.map(([url]) => url).sort())})\n`;
            },
        });

        nuxt.hook('nitro:config', (config) => {
            config.virtual ||= {};
            config.virtual['#image-sizes'] = async () => `export default ${JSON.stringify(await getSizes())}`;
        });
    },
});
