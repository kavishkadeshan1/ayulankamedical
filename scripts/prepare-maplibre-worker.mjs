import { copyFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const packageJsonPath = require.resolve("maplibre-gl/package.json");
const workerPath = path.join(
  path.dirname(packageJsonPath),
  "dist",
  "maplibre-gl-worker.mjs"
);
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDirectory = path.join(projectRoot, "public");

await mkdir(publicDirectory, { recursive: true });
await copyFile(workerPath, path.join(publicDirectory, "maplibre-gl-worker.mjs"));
