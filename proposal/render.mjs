import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("proposal/assets/preview");
fs.mkdirSync(OUT, { recursive: true });
const PAGE_URL = "file:///C:/Users/kavishka/Desktop/copy/ayulankamedical/proposal/proposal.html";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function findTarget() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch("http://[::1]:9222/json/list");
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(300);
  }
  throw new Error("Edge debugging target not found");
}

const ws = new WebSocket(await findTarget());
await new Promise((resolve, reject) => {
  ws.addEventListener("open", resolve, { once: true });
  ws.addEventListener("error", reject, { once: true });
});

let nextId = 0;
const pending = new Map();
const events = new Map();
ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id) {
    const entry = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) entry.reject(new Error(JSON.stringify(msg.error)));
    else entry.resolve(msg.result);
    return;
  }
  events.get(msg.method)?.forEach((fn) => fn(msg.params));
});

function send(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

function once(method, timeoutMs = 25000) {
  return new Promise((resolve, reject) => {
    const fn = (params) => {
      clearTimeout(timer);
      events.get(method)?.delete(fn);
      resolve(params);
    };
    if (!events.has(method)) events.set(method, new Set());
    events.get(method).add(fn);
    const timer = setTimeout(() => {
      events.get(method)?.delete(fn);
      reject(new Error(`Timeout waiting for ${method}`));
    }, timeoutMs);
  });
}

async function evaluate(expression, awaitPromise = false) {
  const res = await send("Runtime.evaluate", { expression, awaitPromise, returnByValue: true });
  if (res.exceptionDetails) throw new Error(res.exceptionDetails.text ?? "Evaluation failed");
  return res.result?.value;
}

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 1400,
  height: 1200,
  deviceScaleFactor: 1,
  mobile: false,
  screenWidth: 1400,
  screenHeight: 1200,
});

const loaded = once("Page.loadEventFired", 25000).catch(() => null);
await send("Page.navigate", { url: PAGE_URL });
await loaded;
await evaluate("document.fonts.ready.then(() => true)", true);
await sleep(1200);

const pageCount = await evaluate("document.querySelectorAll('.page').length");
console.log(`pages: ${pageCount}`);

for (let i = 0; i < pageCount; i++) {
  const rect = await evaluate(`(() => {
    const el = document.querySelectorAll('.page')[${i}];
    const r = el.getBoundingClientRect();
    return { x: r.left + window.scrollX, y: r.top + window.scrollY, width: r.width, height: r.height };
  })()`);
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { ...rect, scale: 1 },
  });
  fs.writeFileSync(path.join(OUT, `page-${String(i + 1).padStart(2, "0")}.png`), Buffer.from(shot.data, "base64"));
  console.log(`preview ${i + 1}`);
}

const pdf = await send("Page.printToPDF", {
  printBackground: true,
  preferCSSPageSize: true,
  displayHeaderFooter: false,
  marginTop: 0,
  marginBottom: 0,
  marginLeft: 0,
  marginRight: 0,
  paperWidth: 8.2677,
  paperHeight: 11.6929,
});
const pdfPath = path.resolve("proposal/Ayu-Lanka-Website-Proposal.pdf");
fs.writeFileSync(pdfPath, Buffer.from(pdf.data, "base64"));
console.log(`pdf: ${pdfPath} (${(fs.statSync(pdfPath).size / 1024 / 1024).toFixed(2)} MB)`);

const raw = fs.readFileSync(pdfPath, "latin1");
const count = (raw.match(/\/Type\s*\/Page[^s]/g) || []).length;
console.log(`pdf page objects: ${count}`);

ws.close();
