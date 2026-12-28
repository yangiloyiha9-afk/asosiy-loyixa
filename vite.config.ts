// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

// Belgilar rasmlari Lovable'da saqlanadi. Vercelda yig'ilganda shu manzildan olib ko'rsatiladi.
const LOVABLE_SITE = "https://pravauzb.lovable.app";
const ATB_SITE = "https://avtotestbaza.uz";
const onVercel = Boolean(process.env["VERCEL"]);

const vercelNitro = {
  preset: "vercel",
  routeRules: {
    "/__l5e/**": { proxy: `${LOVABLE_SITE}/__l5e/**` },
    "/q-img/**": { proxy: `${ATB_SITE}/q-img/**` },
  },
};

const nodeNitro = {
  preset: "node-server",
  routeRules: {
    "/__l5e/**": { proxy: `${LOVABLE_SITE}/__l5e/**` },
    "/q-img/**": { proxy: `${ATB_SITE}/q-img/**` },
  },
};

// Internetsiz rejim: sahifa fayllari oldindan saqlanadi, sahifalar avval tarmoqdan olinadi.
const offline = VitePWA({
  registerType: "autoUpdate",
  injectRegister: null,
  filename: "sw.js",
  manifest: false,
  outDir: onVercel ? ".vercel/output/static" : ".output/public",
  devOptions: { enabled: false },
  workbox: {
    navigateFallback: null,
    globPatterns: ["**/*.{js,css,svg,png,webmanifest}"],
    runtimeCaching: [
      {
        urlPattern: ({ request, url }) => request.mode === "navigate" && !url.pathname.startsWith("/~oauth"),
        handler: "NetworkFirst",
        options: { networkTimeoutSeconds: 4, matchOptions: { ignoreSearch: true } },
      },
      {
        urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/__l5e/"),
        handler: "CacheFirst",
        options: { cacheName: "sign-images" },
      },
      {
        urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/signs/"),
        handler: "CacheFirst",
        options: { cacheName: "catalog-sign-images" },
      },
      {
        urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/q-img/"),
        handler: "CacheFirst",
        options: { cacheName: "ticket-images" },
      },
      {
        urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/biletlar/"),
        handler: "StaleWhileRevalidate",
        options: { cacheName: "ticket-data" },
      },
      {
        urlPattern: ({ url }) => url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com",
        handler: "StaleWhileRevalidate",
        options: { cacheName: "web-fonts" },
      },
    ],
  },
});

export default defineConfig({
  plugins: [offline],
  nitro: onVercel ? vercelNitro : nodeNitro,
  vite: {
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
      proxy: {
        "/__l5e": {
          target: LOVABLE_SITE,
          changeOrigin: true,
        },
        "/q-img": {
          target: ATB_SITE,
          changeOrigin: true,
        },
      },
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
