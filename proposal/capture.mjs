import fs from "node:fs";
import path from "node:path";

const BASE = "http://localhost:3100";
const OUT = path.resolve("proposal/assets/shots");
fs.mkdirSync(OUT, { recursive: true });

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

const wsUrl = await findTarget();
const ws = new WebSocket(wsUrl);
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
  const handlers = events.get(msg.method);
  if (handlers) handlers.forEach((fn) => fn(msg.params));
});

function send(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

function once(method, timeoutMs = 20000) {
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
  const res = await send("Runtime.evaluate", {
    expression,
    awaitPromise,
    returnByValue: true,
  });
  if (res.exceptionDetails) {
    throw new Error(res.exceptionDetails.text ?? "Evaluation failed");
  }
  return res.result?.value;
}

async function setViewport(width, height, mobile) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile,
    screenWidth: width,
    screenHeight: height,
  });
}

async function hideChrome() {
  await evaluate(`(() => {
    let style = document.getElementById("proposal-clean-shot");
    if (!style) {
      style = document.createElement("style");
      style.id = "proposal-clean-shot";
      style.textContent = ".gradual-blur,.snowfall{display:none!important}";
      document.head.appendChild(style);
    }
    const whatsapp = document.querySelector('a[aria-label="Chat with Ayu Lanka on WhatsApp"]');
    whatsapp?.parentElement?.remove();
    return true;
  })()`);
}

async function load(url) {
  const loaded = once("Page.loadEventFired", 25000).catch(() => null);
  await send("Page.navigate", { url });
  await loaded;
  await evaluate(
    "new Promise((resolve) => { if (document.readyState === 'complete') resolve(true); else window.addEventListener('load', () => resolve(true), { once: true }); })",
    true
  );
  await evaluate("document.fonts.ready.then(() => true)", true);
  await sleep(900);
  await hideChrome();
}

async function capture(name) {
  const res = await send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    captureBeyondViewport: false,
  });
  fs.writeFileSync(path.join(OUT, `${name}.png`), Buffer.from(res.data, "base64"));
  console.log(`captured ${name}.png`);
}

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", {
  features: [{ name: "prefers-reduced-motion", value: "reduce" }],
});

// --- Home: desktop, then advance to the second slide for a cleaner backdrop
await setViewport(1440, 1000, false);
await load(`${BASE}/`);
await evaluate("document.querySelector('button[aria-label=\"Next image\"]')?.click(); true");
await sleep(1500);
await capture("home-desktop");

// --- Home mobile keeps the selected slide
await setViewport(390, 844, true);
await sleep(900);
await evaluate("window.scrollTo(0, 0); true");
await capture("home-mobile");

// --- Inner pages, desktop
const desktopPages = [
  ["about", "/about/"],
  ["doctors", "/doctors/"],
  ["treatments", "/treatments/"],
  ["programmes", "/programmes/"],
  ["gallery", "/about/gallery/"],
  ["locations", "/locations/"],
  ["contact", "/contact/"],
];

await setViewport(1440, 1000, false);
for (const [name, route] of desktopPages) {
  await load(`${BASE}${route}`);
  await capture(`${name}-desktop`);
}

// Contact form and map, scrolled into view
await load(`${BASE}/contact/`);
await evaluate(
  "(() => { const f = document.querySelector('form'); if (f) { f.scrollIntoView({ block: 'center' }); return true; } return false; })()"
);
await sleep(700);
await capture("contact-form-desktop");

await load(`${BASE}/locations/`);
await evaluate(
  "(() => { const m = document.querySelector('.maplibregl-map') || document.querySelector('[class*=\"maplibregl\"]'); if (m) { m.scrollIntoView({ block: 'center' }); return true; } const h = [...document.querySelectorAll('h2')].find(x => /map|find us|branch/i.test(x.textContent)); h?.scrollIntoView({ block: 'start' }); return Boolean(m || h); })()"
);
await sleep(1500);
await capture("locations-map-desktop");

// --- Mobile inner pages
const mobilePages = [
  ["about", "/about/"],
  ["doctors", "/doctors/"],
  ["appointments", "/appointments/"],
  ["gallery", "/about/gallery/"],
];

await setViewport(390, 844, true);
for (const [name, route] of mobilePages) {
  await load(`${BASE}${route}`);
  await evaluate("window.scrollTo(0, 0); true");
  await capture(`${name}-mobile`);
}

ws.close();
console.log("done");
