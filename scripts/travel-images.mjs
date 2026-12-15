import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = "public/images/travel";
const photos = (await readdir(root)).filter(file => file.endsWith(".webp"));
for (const width of [192, 480, 960]) {
  const out = join(root, String(width));
  await mkdir(out, { recursive: true });
  for (const photo of photos) {
    await sharp(join(root, photo))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: width === 192 ? 72 : 80 })
      .toFile(join(out, photo));
  }
}
await sharp("public/images/logo.webp").resize({ width: 256 }).webp({ quality: 90 })
  .toFile("public/images/logo-256.webp");
