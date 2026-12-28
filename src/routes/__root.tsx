import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AppShell } from "../components/app-shell";
import { setupOffline } from "../lib/offline";
import { RELOAD_ROUTE_KEY, consumeReloadRoute, saveReloadRoute } from "../lib/session-state";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Sahifa topilmadi</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Bu sahifa mavjud emas yoki ko‘chirilgan.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="btn-press inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Bosh sahifa
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Sahifa ochilmadi
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Xatolik yuz berdi. Qayta urinib ko‘ring yoki bosh sahifaga qayting.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-press inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Qayta urinish
          </button>
          <a
            href="/"
            className="btn-press inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent"
          >
            Bosh sahifa
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Prava Dars — yo‘l belgilari va YHQ raqamlari" },
      { name: "description", content: "Yo‘l belgilari, kalit so‘zlar va muhim raqamlarni o‘rganish, kartochkalar va test." },
      { name: "author", content: "Prava Dars" },
      { name: "theme-color", content: "#1f2433" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "Prava Dars" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { property: "og:title", content: "Prava Dars — yo‘l belgilari va YHQ raqamlari" },
      { property: "og:description", content: "Yo‘l belgilari, kalit so‘zlar va muhim raqamlarni o‘rganish, kartochkalar va test." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Onest:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const THEME_INIT_SCRIPT = `(function(){try{var k="prava_dars_theme_v1";var v=localStorage.getItem(k);var d=v==="dark"||(v!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#111622");}var sk="prava_dars_season_v1";var sv=localStorage.getItem(sk)||"auto";var s=null;if(sv==="winter"||sv==="spring"||sv==="summer"||sv==="autumn"){s=sv;}else if(sv!=="off"){var mo=0;try{var pts=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Tashkent",month:"numeric"}).formatToParts(new Date());for(var i=0;i<pts.length;i++){if(pts[i].type==="month")mo=parseInt(pts[i].value,10);}}catch(err){}if(!(mo>=1&&mo<=12)){mo=new Date(Date.now()+18000000).getUTCMonth()+1;}s=(mo===12||mo===1||mo===2)?"winter":(mo>=3&&mo<=5)?"spring":(mo>=6&&mo<=8)?"summer":"autumn";}if(s)document.documentElement.dataset.season=s;}catch(e){}})();`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  useEffect(() => {
    void setupOffline();
  }, []);

  // F5 bosilganda (hatto iframe ichida ham) foydalanuvchi oxirgi ochiq sahifasidan davom etadi.
  useEffect(() => {
    const persistCurrentRoute = () => {
      const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (currentHref && currentHref !== "/") {
        saveReloadRoute(currentHref);
      } else {
        try {
          window.sessionStorage.removeItem(RELOAD_ROUTE_KEY);
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener("beforeunload", persistCurrentRoute);
    window.addEventListener("pagehide", persistCurrentRoute);

    const saved = consumeReloadRoute();
    if (saved && window.location.pathname === "/" && saved !== "/") {
      void router.navigate({ href: saved, replace: true });
    }

    return () => {
      window.removeEventListener("beforeunload", persistCurrentRoute);
      window.removeEventListener("pagehide", persistCurrentRoute);
    };
  }, [router]);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <AppShell>
        <Outlet />
      </AppShell>
    </QueryClientProvider>
  );
}
