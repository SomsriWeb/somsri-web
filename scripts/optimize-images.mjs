// Resize images in public/ that are wider than MAX_WIDTH (default 2560px).
//
// - Keeps the file name and format, so no path in content/ or components needs to change.
// - Uses the displayed width (EXIF orientation applied), and bakes the orientation into the pixels.
// - Skips animated images and files that are already narrow enough, so re-running is a no-op.
//
// Usage: bun scripts/optimize-images.mjs [--dry-run] [dir]
import { readdir, rename, stat, unlink } from 'node:fs/promises';
import { appendFileSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import sharp from 'sharp';

const MAX_WIDTH = Number(process.env.MAX_IMAGE_WIDTH) || 2560;
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const root = args.find((a) => !a.startsWith('--')) || 'public';

const ENCODERS = {
    '.jpg': (img) => img.jpeg({ quality: 85, mozjpeg: true }),
    '.jpeg': (img) => img.jpeg({ quality: 85, mozjpeg: true }),
    '.png': (img) => img.png({ compressionLevel: 9, adaptiveFiltering: true }),
    '.webp': (img) => img.webp({ quality: 85 }),
    '.avif': (img) => img.avif({ quality: 60 }),
};

sharp.cache(false);

async function* walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) yield* walk(path);
        else if (entry.isFile()) yield path;
    }
}

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;
const resized = [];
const failed = [];

for await (const file of walk(root)) {
    const encode = ENCODERS[extname(file).toLowerCase()];
    if (!encode) continue;

    try {
        const meta = await sharp(file).metadata();
        if ((meta.pages ?? 1) > 1) continue; // animated
        const rotated = (meta.orientation ?? 1) >= 5;
        const width = rotated ? meta.height : meta.width;
        const height = rotated ? meta.width : meta.height;
        if (!width || width <= MAX_WIDTH) continue;

        const before = (await stat(file)).size;
        const newHeight = Math.round((height * MAX_WIDTH) / width);
        let after = before;

        if (!dryRun) {
            const tmp = `${file}.tmp-resize`;
            try {
                await encode(sharp(file).autoOrient().resize({ width: MAX_WIDTH }).keepIccProfile()).toFile(tmp);
                after = (await stat(tmp)).size;
                await rename(tmp, file);
            } catch (error) {
                await unlink(tmp).catch(() => {});
                throw error;
            }
        }

        resized.push({ file: relative('.', file), from: `${width}x${height}`, to: `${MAX_WIDTH}x${newHeight}`, before, after });
        console.log(`${dryRun ? '[dry-run] ' : ''}${relative('.', file)}  ${width}x${height} -> ${MAX_WIDTH}x${newHeight}  ${mb(before)}${dryRun ? '' : ` -> ${mb(after)}`}`);
    } catch (error) {
        failed.push(file);
        console.error(`Failed: ${file}: ${error.message}`);
    }
}

const totalBefore = resized.reduce((sum, r) => sum + r.before, 0);
const totalAfter = resized.reduce((sum, r) => sum + r.after, 0);
const summary = resized.length
    ? `${dryRun ? 'Would resize' : 'Resized'} ${resized.length} image(s) wider than ${MAX_WIDTH}px` +
      (dryRun ? ` (${mb(totalBefore)})` : `: ${mb(totalBefore)} -> ${mb(totalAfter)}`)
    : `No images wider than ${MAX_WIDTH}px`;
console.log(`\n${summary}`);

if (process.env.GITHUB_STEP_SUMMARY) {
    const rows = resized.map((r) => `| \`${r.file}\` | ${r.from} | ${r.to} | ${mb(r.before)} | ${dryRun ? '-' : mb(r.after)} |`);
    const table = rows.length ? ['| File | Before | After | Size before | Size after |', '|---|---|---|---|---|', ...rows].join('\n') : '';
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${summary}\n\n${table}\n`);
}

if (failed.length) {
    console.error(`${failed.length} image(s) failed`);
    process.exitCode = 1;
}
