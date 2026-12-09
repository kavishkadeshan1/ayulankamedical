import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "public", "images");
const research = path.join(root, "research");

await mkdir(out, { recursive: true });

async function cropWatermark(input, output, width = 1600, quality = 82) {
  const image = sharp(input);
  const meta = await image.metadata();
  const height = Math.round((meta.height ?? 0) * 0.88);
  await image
    .extract({ left: 0, top: 0, width: meta.width, height })
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality, mozjpeg: true })
    .toFile(path.join(out, output));
  console.log(`watermark crop: ${output}`);
}

async function resize(input, output, width = 1600, quality = 82, height) {
  await sharp(input)
    .resize({ width, height, fit: height ? "cover" : "inside", withoutEnlargement: true })
    .jpeg({ quality, mozjpeg: true })
    .toFile(path.join(out, output));
  console.log(`resize: ${output}`);
}

async function og(input, output) {
  await sharp(input)
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(out, output));
  console.log(`og: ${output}`);
}

await resize(
  path.join(research, "Sigiriya-Rock-Fortress-View-from-Pidurangala-Rock.jpg"),
  "hero-sigiriya.jpg",
  2200,
  84
);
await resize(
  path.join(research, "Landscape-view-of-Sigiriya-Fortress.jpg"),
  "sigiriya-fortress.jpg",
  1800,
  82
);
await resize(
  path.join(research, "Sigiriya-Luftbild--29781064900-.jpg"),
  "sigiriya-aerial.jpg",
  1600,
  82
);
await og(
  path.join(research, "Sigiriya-Rock-Fortress-View-from-Pidurangala-Rock.jpg"),
  "og-ayulanka.jpg"
);

await cropWatermark(path.join(research, "photos", "sigiriya1"), "sigiriya-corridor.jpg");
await cropWatermark(path.join(research, "photos", "sigiriya2"), "sigiriya-treatment-room.jpg", 1400);
await cropWatermark(path.join(research, "photos", "sigiriya3"), "sigiriya-reception.jpg");
await cropWatermark(path.join(research, "photos", "sigiriya4"), "herbal-pharmacy.jpg", 1400);
await cropWatermark(path.join(research, "photos", "clinic1"), "clinic-consultation.jpg");
await cropWatermark(path.join(research, "photos", "clinic2"), "foot-therapy.jpg");
await cropWatermark(path.join(research, "photos", "clinic3"), "clinic-reception.jpg");
await cropWatermark(path.join(research, "photos", "clinic4"), "clinic-pharmacy.jpg");
await cropWatermark(path.join(research, "photos", "clinic5"), "clinic-detail.jpg");
await cropWatermark(path.join(research, "photos", "therapy1"), "oil-massage.jpg");
await resize(path.join(research, "photos", "therapy2"), "facial-therapy.jpg", 1200);
await resize(path.join(research, "photos", "therapy3"), "head-therapy.jpg", 1200);
await resize(path.join(research, "photos", "kottawa"), "hospital-exterior.jpg", 1600);
await resize(path.join(research, "images", "chairman"), "dr-chamila-nishadari.jpg", 900);
await resize(path.join(research, "images", "about2"), "team.jpg", 1400);
await resize(path.join(research, "images", "hero2"), "herbal-flatlay.jpg", 1600);
