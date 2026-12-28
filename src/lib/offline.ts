// Internetsiz ishlash: xizmatchi skript (service worker) faqat shu yerda ro‘yxatdan o‘tadi.
// Lovable ko‘rib chiqish oynasida va ishlab chiqish rejimida u hech qachon yoqilmaydi.
import { ALL_IMAGE_URLS } from "@/data/content";

const SW_URL = "/sw.js";
const PAGES = [
  "/",
  "/biletlar",
  "/real-imtihon",
  "/xatolar",
  "/belgilar",
  "/trenajor",
  "/organish",
  "/kartochka",
  "/test",
];
const IMAGE_CACHE = "sign-images";

function isPreviewHost(host: string): boolean {
  const first = host.split(".")[0] ?? "";
  const lovableDomain = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"].some((d) => host.endsWith(d));
  if (lovableDomain && /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(first)) return true;
  if (lovableDomain && /^project--.+-dev$/.test(first)) return true;
  return ["lovableproject.com", "lovableproject-dev.com", "beta.lovable.dev"].some(
    (d) => host === d || host.endsWith(`.${d}`),
  );
}

function refused(): boolean {
  if (!import.meta.env.PROD) return true;
  let framed = true;
  try {
    framed = window.self !== window.top;
  } catch {
    framed = true;
  }
  if (framed) return true;
  if (isPreviewHost(window.location.hostname.toLowerCase())) return true;
  return new URLSearchParams(window.location.search).get("sw") === "off";
}

async function unregisterAppWorkers(): Promise<void> {
  const regs = await navigator.serviceWorker.getRegistrations();
  await Promise.allSettled(
    regs
      .filter((r) => [r.active, r.waiting, r.installing].some((w) => w && new URL(w.scriptURL).pathname === SW_URL))
      .map((r) => r.unregister()),
  );
}

async function addMissing(cacheName: string, urls: string[]): Promise<void> {
  const cache = await caches.open(cacheName);
  await Promise.allSettled(
    urls.map(async (u) => {
      if (!(await cache.match(u))) await cache.add(u);
    }),
  );
}

export async function setupOffline(): Promise<void> {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    if (refused()) {
      await unregisterAppWorkers();
      return;
    }
    await navigator.serviceWorker.register(SW_URL);
    const registration = await navigator.serviceWorker.ready;
    // Hali ochilmagan sahifalar va rasmlar ham oldindan saqlab qo‘yiladi.
    const pages = PAGES.includes(window.location.pathname) ? PAGES : [...PAGES, window.location.pathname];
    await addMissing(`workbox-runtime-${registration.scope}`, pages);
    await addMissing(IMAGE_CACHE, ALL_IMAGE_URLS);
  } catch {
    // Internetsiz rejim yoqilmasa ham sayt odatdagidek ishlayveradi.
  }
}
