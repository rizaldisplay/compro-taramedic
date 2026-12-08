import { Suspense, lazy, useEffect, type ComponentType, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Switch, useLocation, Router as WouterRouter } from "wouter";
import { ErrorBoundary } from "@/components/error-boundary";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import { LocaleProvider, type Locale, localizedHref } from "@/lib/i18n";

const SolusiPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.SolusiPage })));
const SolusiDetailPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.SolusiDetailPage })));
const ProdukPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.ProdukPage })));
const ProdukDetailPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.ProdukDetailPage })));
const ItInfrastructurePage = lazy(() => import("@/pages/it-infrastructure"));
const KustomisasiPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.KustomisasiPage })));
const ImplementasiPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.ImplementasiPage })));
const HargaPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.HargaPage })));
const TentangPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.TentangPage })));
const ArtikelPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.ArtikelPage })));
const ArtikelDetailPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.ArtikelDetailPage })));
const HubungiPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.HubungiPage })));
const RequestDemoPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.RequestDemoPage })));
const FaqPage = lazy(() => import("@/pages/public").then((m) => ({ default: m.FaqPage })));
const LegalPage = lazy(() => import("@/pages/legal-center").then((m) => ({ default: m.LegalCenterPage })));
const NotFoundPublic = lazy(() => import("@/pages/public").then((m) => ({ default: m.NotFoundPublic })));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false, staleTime: 30_000 },
    mutations: { retry: 0 },
  },
});

type PublicRoute = { idPath: string; enPath: string; component?: ComponentType; render?: () => ReactNode };
const publicRoutes: PublicRoute[] = [
  { idPath: "/solusi", enPath: "/solutions", component: SolusiPage },
  { idPath: "/solusi/:slug", enPath: "/solutions/:slug", component: SolusiDetailPage },
  { idPath: "/produk", enPath: "/products", component: ProdukPage },
  { idPath: "/produk/:slug", enPath: "/products/:slug", component: ProdukDetailPage },
  { idPath: "/layanan/it-infrastructure", enPath: "/services/it-infrastructure", component: ItInfrastructurePage },
  { idPath: "/kustomisasi", enPath: "/customization", component: KustomisasiPage },
  { idPath: "/implementasi", enPath: "/implementation", component: ImplementasiPage },
  { idPath: "/harga", enPath: "/pricing", component: HargaPage },
  { idPath: "/tentang-kami", enPath: "/about-us", component: TentangPage },
  { idPath: "/artikel", enPath: "/insights", component: ArtikelPage },
  { idPath: "/artikel/:slug", enPath: "/insights/:slug", component: ArtikelDetailPage },
  { idPath: "/hubungi-kami", enPath: "/contact", component: HubungiPage },
  { idPath: "/request-demo", enPath: "/request-demo", component: RequestDemoPage },
  { idPath: "/faq", enPath: "/faq", component: FaqPage },
  { idPath: "/kebijakan-privasi", enPath: "/privacy-policy", render: () => <LegalPage slug="kebijakan-privasi" /> },
  { idPath: "/syarat-ketentuan", enPath: "/terms-and-conditions", render: () => <LegalPage slug="syarat-ketentuan" /> },
  { idPath: "/disclaimer", enPath: "/disclaimer", render: () => <LegalPage slug="disclaimer" /> },
];

function StoredLanguageRedirect() {
  const [, setLocation] = useLocation();
  useEffect(() => {
    const preferred = window.localStorage.getItem("taramedic-locale");
    setLocation(preferred === "en" ? "/en" : "/id", { replace: true });
  }, [setLocation]);
  return null;
}

function LegacyUrlRedirect() {
  const [location, setLocation] = useLocation();
  useEffect(() => {
    setLocation(localizedHref(location, "id"), { replace: true });
  }, [location, setLocation]);
  return null;
}

function LocaleRoutes({ locale }: { locale: Locale }) {
  const prefix = `/${locale}`;
  return (
    <Switch>
      <Route path={prefix} component={Home} />
      {publicRoutes.map((route) => {
        const path = `${prefix}${locale === "id" ? route.idPath : route.enPath}`;
        if (route.render) return <Route key={route.idPath} path={path}>{route.render}</Route>;
        return route.component ? <Route key={route.idPath} path={path} component={route.component} /> : null;
      })}
      <Route component={NotFoundPublic} />
    </Switch>
  );
}

function PublicRoutes() {
  const [location] = useLocation();
  const pathname = location.split(/[?#]/, 1)[0] || "/";
  if (pathname === "/" || pathname === "") return <StoredLanguageRedirect />;

  const locale: Locale = pathname === "/en" || pathname.startsWith("/en/")
    ? "en"
    : pathname === "/id" || pathname.startsWith("/id/")
      ? "id"
      : "id";
  const hasLocalePrefix = pathname === "/en" || pathname.startsWith("/en/") || pathname === "/id" || pathname.startsWith("/id/");
  const isKnownLegacyPath = publicRoutes.some((route) => {
    const pattern = new RegExp(`^${route.idPath.replace(/:[^/]+/g, "[^/]+")}/?$`);
    return pattern.test(pathname);
  });

  if (!hasLocalePrefix && isKnownLegacyPath) return <LegacyUrlRedirect />;

  return (
    <LocaleProvider locale={locale}>
      {hasLocalePrefix
        ? <LocaleRoutes locale={locale} />
        : <NotFoundPublic />}
    </LocaleProvider>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter>
          <RoutedErrorBoundary>
            <Suspense fallback={<div className="grid min-h-[60vh] place-items-center text-sm text-[#5B7187]">Memuat halaman…</div>}>
              <PublicRoutes />
            </Suspense>
          </RoutedErrorBoundary>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
