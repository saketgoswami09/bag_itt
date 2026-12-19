import sharp from "sharp";
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";

const inputRoot = path.resolve("public/assets");
const outputRoot = path.resolve("public/optimized");
let converted = 0;
let inputBytes = 0;
let outputBytes = 0;

async function convertFolder(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const input = path.join(folder, entry.name);
    if (entry.isDirectory()) {
      await convertFolder(input);
      continue;
    }
    if (path.extname(entry.name).toLowerCase() !== ".png") continue;

    const relativePath = path.relative(inputRoot, input);
    const output = path.join(outputRoot, relativePath.replace(/\.png$/i, ".webp"));
    await mkdir(path.dirname(output), { recursive: true });
    const result = await sharp(input)
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(output);

    const { size } = await stat(input);
    converted += 1;
    inputBytes += size;
    outputBytes += result.size;
    console.log(`${relativePath} → ${path.relative(outputRoot, output)} (${(size / 1024).toFixed(0)} KB → ${(result.size / 1024).toFixed(0)} KB)`);
  }
}

await mkdir(inputRoot, { recursive: true });
await convertFolder(inputRoot);
console.log(`Converted ${converted} images: ${(inputBytes / 1024 / 1024).toFixed(1)} MB → ${(outputBytes / 1024 / 1024).toFixed(1)} MB`);
