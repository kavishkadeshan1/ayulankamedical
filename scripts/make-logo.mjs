import sharp from "sharp";
import { writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const brandDir = path.join(root, "public", "images", "brand");
await mkdir(brandDir, { recursive: true });

const whiteLogo = path.join(brandDir, "logo-white.webp");
const colorLogo = path.join(brandDir, "logo-color.png");
const forest = [0x17, 0x3f, 0x35];

// ---------------------------------------------------------------------------
// High-resolution colour logo.
// The live site only supplies a 250x100 colour logo and a 781x186 white
// logo. The white logo has enough resolution for modern screens, so we
// recolour its white lettering to forest green and trim the transparent
// padding. The green and grey pulse mark is preserved as supplied.
// ---------------------------------------------------------------------------
const { data: white, info: whiteInfo } = await sharp(whiteLogo)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let i = 0; i < white.length; i += 4) {
  const r = white[i];
  const g = white[i + 1];
  const b = white[i + 2];
  const alpha = white[i + 3];

  if (alpha <= 8 || r <= 195 || g <= 195 || b <= 195) continue;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max - min >= 16) continue;

  const t = Math.min(1, (r - 195) / 60);
  white[i] = Math.round(forest[0] * t + r * (1 - t));
  white[i + 1] = Math.round(forest[1] * t + g * (1 - t));
  white[i + 2] = Math.round(forest[2] * t + b * (1 - t));
}

const recoloured = await sharp(white, {
  raw: { width: whiteInfo.width, height: whiteInfo.height, channels: 4 },
})
  .png()
  .toBuffer();

const { data: hiResColor, info: hiResInfo } = await sharp(recoloured)
  .trim()
  .toBuffer({ resolveWithObject: true });

await writeFile(path.join(brandDir, "logo-color-hires.png"), hiResColor);
console.log("colour logo:", hiResInfo.width, "x", hiResInfo.height);

// ---------------------------------------------------------------------------
// Trimmed white logo for dark backgrounds such as the footer.
// ---------------------------------------------------------------------------
const { data: trimmedWhite, info: trimmedWhiteInfo } = await sharp(whiteLogo)
  .trim()
  .toBuffer({ resolveWithObject: true });

await writeFile(
  path.join(brandDir, "logo-white-trimmed.webp"),
  trimmedWhite
);
console.log("white logo:", trimmedWhiteInfo.width, "x", trimmedWhiteInfo.height);

// ---------------------------------------------------------------------------
// Mark and app icons.
// Isolate the pulse mark from the supplied colour logo, then place it on a
// warm ivory tile for browser tabs and social profiles.
// ---------------------------------------------------------------------------
const { data: keyed } = await sharp(colorLogo)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })
  .then(async ({ data, info }) => {
    for (let i = 0; i < data.length; i += 4) {
      if (data[i] >= 245 && data[i + 1] >= 245 && data[i + 2] >= 245) {
        data[i + 3] = 0;
      }
    }
    return {
      data: await sharp(data, {
        raw: { width: info.width, height: info.height, channels: 4 },
      })
        .png()
        .toBuffer(),
    };
  });

await writeFile(path.join(brandDir, "logo-color-transparent.png"), keyed);

const croppedIcon = await sharp(keyed)
  .extract({ left: 0, top: 0, width: 82, height: 100 })
  .png()
  .toBuffer();

const { data: iconBuffer, info: iconInfo } = await sharp(croppedIcon)
  .trim()
  .toBuffer({ resolveWithObject: true });

console.log("logo mark:", iconInfo.width, "x", iconInfo.height);

const mark = await sharp(iconBuffer)
  .resize(430, 430, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .extend({
    top: 41,
    bottom: 41,
    left: 41,
    right: 41,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toBuffer();

await writeFile(path.join(brandDir, "mark.png"), mark);

const tile = await sharp(mark)
  .flatten({ background: "#F4EDE1" })
  .png()
  .toBuffer();

await sharp(tile).resize(512, 512).png().toFile(path.join(root, "src", "app", "icon.png"));
await sharp(tile).resize(180, 180).png().toFile(path.join(root, "src", "app", "apple-icon.png"));

// ---------------------------------------------------------------------------
// Remove working files and superseded placeholders.
// ---------------------------------------------------------------------------
const working = [
  "logo-color-hires-raw.png",
  "hires-preview.png",
  "white-on-ivory-preview.png",
  "logo-transparent-preview.png",
  "crop1.png",
  "crop2.png",
  "icon-preview.png",
  "icon-preview2.png",
  "icon-preview3.png",
  "logo-white-preview.png",
  "logo-white-trim.png",
];

for (const file of working) {
  await rm(path.join(brandDir, file), { force: true });
}

await rm(path.join(root, "src", "app", "icon.svg"), { force: true });
await rm(path.join(root, "public", "images", "logo.png"), { force: true });

console.log("real logo assets and app icons created");
