import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Globe,
  LogIn,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  X,
} from "lucide-react";
import { useRecordVisit } from "@/lib/api-client";
import { Logo } from "./brand";
import { AiChatWidget } from "./ai-chat-widget";
import { CookieConsentBanner, readCookieConsent } from "./cookie-consent-banner";
import { NAV, PRODUCT_CATEGORIES, SOLUTIONS, type NavDropdown } from "@/lib/site-data";
import { usePublicContent, metaStr } from "@/lib/content";
import type { Content } from "@/lib/api-client";
import { LocalizedLink, LocalizedTree, pathForLocale, stripTerminalHeadingPeriod, translateCopy, useLocale, type Locale } from "@/lib/i18n";

const DROPDOWN_LINKS: Record<NavDropdown, { label: string; href: string }[]> = {
  solutions: [
    { label: "Semua Solusi", href: "/solusi" },
    ...SOLUTIONS.map((solution) => ({ label: solution.title, href: `/solusi/${solution.slug}` })),
    { label: "Kustomisasi", href: "/kustomisasi" },
    { label: "Implementasi", href: "/implementasi" },
  ],
  products: [
    { label: "Semua Produk", href: "/produk" },
    ...PRODUCT_CATEGORIES.map((product) => ({ label: product.title, href: `/produk/${product.slug}` })),
    { label: "Skema Pengadaan", href: "/harga" },
  ],
};

type FooterLinkItem = {
  label: string;
  href: string;
};

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLinkItem[];
}) {
  const [expanded, setExpanded] = useState(false);
  const locale = useLocale();
  const panelId = `footer-links-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className={`min-w-0 ${title === "Menu" ? "" : "border-t border-white/15 sm:border-t-0"}`}>
      <h4 className="mb-5 hidden text-[13px] font-semibold leading-[1.15] tracking-[-0.3px] text-white/95 sm:block">
        {translateCopy(title, locale)}
      </h4>
      <h4 className="sm:hidden">
        <button
          type="button"
          aria-controls={panelId}
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className="flex min-h-[40px] w-full items-center justify-between gap-4 rounded-sm py-[10px] text-left text-[13px] font-semibold leading-[1.15] tracking-[-0.3px] text-white/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {translateCopy(title, locale)}
          <span className="grid h-6 w-6 shrink-0 place-items-center">
            <ChevronDown
              aria-hidden="true"
              className={`h-[18px] w-[18px] transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
              strokeWidth={2}
            />
          </span>
        </button>
      </h4>
      <ul
        id={panelId}
        className={`${expanded ? "flex" : "hidden sm:flex"} mt-2 flex-col gap-0 sm:mt-0 sm:gap-[10px]`}
      >
        {links.map(({ label, href }) => (
          <li key={`${href}-${label}`}>
            <LocalizedLink
              href={href}
              className="group flex min-h-[26px] w-full min-w-0 items-center justify-start gap-2 rounded-sm text-[13px] leading-[1.15] tracking-[-0.2px] text-white/95 transition-[color,transform] duration-200 ease-out hover:translate-x-[3px] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-0"
            >
              <ChevronRight
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-white/75 transition-[color,transform] duration-200 ease-out group-hover:translate-x-[2px] group-hover:text-white"
                strokeWidth={2}
              />
              <span className="min-w-0">{translateCopy(label, locale)}</span>
            </LocalizedLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Header() {
  const [loc] = useLocation();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<NavDropdown | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const desktopNavRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    setOpen(false);
    setDropdown(null);
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    let attempts = 20;
    let frame = 0;
    const scrollWhenReady = () => {
      const target = document.getElementById(decodeURIComponent(hash));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (attempts-- > 0) frame = window.requestAnimationFrame(scrollWhenReady);
    };
    frame = window.requestAnimationFrame(scrollWhenReady);
    return () => window.cancelAnimationFrame(frame);
  }, [loc]);
  useEffect(() => {
    if (!dropdown) return;
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (window.matchMedia("(min-width: 1024px)").matches && event.target instanceof Node && !desktopNavRef.current?.contains(event.target)) setDropdown(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdown(null);
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [dropdown]);
  const active = (h: string) => {
    if (h.startsWith("/#")) return loc === "/" && window.location.hash === h.slice(1);
    const localized = pathForLocale(h, locale);
    return localized === `/${locale}` ? loc === localized && !window.location.hash : loc === localized || loc.startsWith(`${localized}/`);
  };
  const toggleDropdown = (key: NavDropdown) => setDropdown((current) => current === key ? null : key);
  const scrollToNavAnchor = (href: string) => {
    if (loc !== "/" || !href.startsWith("/#")) return;
    const id = decodeURIComponent(href.slice(2));
    let attempts = 20;
    const scrollWhenReady = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (attempts-- > 0) window.requestAnimationFrame(scrollWhenReady);
    };
    window.requestAnimationFrame(scrollWhenReady);
  };
  const dropdownItems = (key: NavDropdown, onNavigate?: () => void) => (
    <div className="grid max-h-[65vh] min-w-[260px] grid-cols-1 gap-0.5 overflow-y-auto p-2 sm:min-w-[300px] sm:grid-cols-2" role="menu">
      {DROPDOWN_LINKS[key].map((item) => (
        <LocalizedLink key={item.href} href={item.href} role="menuitem" onClick={onNavigate}
          className="rounded-md px-3 py-2.5 text-[13px] leading-snug text-[#526A83] transition hover:bg-[#F5FAFC] hover:text-[#01A5D0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01A5D0]">
          {translateCopy(item.label, locale)}
        </LocalizedLink>
      ))}
    </div>
  );
  return (
    <LocalizedTree>
      <header className={`tm-public-header sticky top-0 z-50 border-b border-[#DCEAF1] bg-white transition-shadow ${scrolled ? "shadow-[0_2px_10px_-7px_rgba(16,45,73,.24)]" : ""}`}>
        <div className="tm-container !max-w-[1500px] flex h-[76px] items-center justify-between gap-3 lg:h-[68px] xl:h-[76px]">
          <Logo />
          <nav ref={desktopNavRef} className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Navigasi utama">
            {NAV.map((n) => (
              <div key={n.href} className="relative flex items-center gap-0.5">
                <LocalizedLink href={n.href} onClick={() => scrollToNavAnchor(n.href)} aria-current={active(n.href) ? "page" : undefined} data-testid={`link-nav-${n.href.slice(1).replaceAll("/", "-").replaceAll("#", "-") || "home"}`}
                  className={`relative py-6 text-[14px] font-medium transition-colors ${active(n.href) ? "text-[#01A5D0]" : "text-[#102D49] hover:text-[#01A5D0]"}`}>
                  {translateCopy(n.label, locale)}
                  <span className={`absolute bottom-[17px] left-0 right-0 h-[2px] origin-left bg-[#01A5D0] transition-transform ${active(n.href) ? "scale-x-100" : "scale-x-0"}`} />
                </LocalizedLink>
                {n.dropdown && <>
                  <button type="button" aria-label={`Buka menu ${n.label}`} aria-haspopup="menu" aria-expanded={dropdown === n.dropdown}
                    onClick={() => toggleDropdown(n.dropdown!)} className="rounded p-1 text-[#102D49] hover:bg-[#F5FAFC] hover:text-[#01A5D0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#01A5D0]">
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${dropdown === n.dropdown ? "rotate-180" : ""}`} />
                  </button>
                  {dropdown === n.dropdown && <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 rounded-xl border border-[#DCEAF1] bg-white shadow-[0_12px_32px_-18px_rgba(16,45,73,.36)]">
                    {dropdownItems(n.dropdown)}
                  </div>}
                </>}
              </div>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <a href="/cms/login" data-testid="link-header-cms" className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-[14px] font-medium text-[#102D49] hover:text-[#01A5D0] transition">
              <LogIn className="h-4 w-4" /> Masuk CMS
            </a>
            <LocalizedLink href="/request-demo" data-testid="link-header-demo" className="inline-flex items-center gap-2 rounded-[9px] bg-[#01A5D0] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#078FB4] transition">
              <CalendarDays className="h-4 w-4" /> {translateCopy("Jadwalkan Demo", locale)}
            </LocalizedLink>
            <LanguageSwitcher />
          </div>
          <div className="shrink-0 lg:hidden">
            <LanguageSwitcher />
          </div>
          <button className="p-2 text-[#102D49] lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} data-testid="button-menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="border-t border-[#DCEAF1] bg-white tm-rise lg:hidden">
            <nav className="tm-container grid gap-1 py-4" aria-label="Navigasi mobile">
              {NAV.map((n) => <div key={n.href}>
                <div className="flex items-center">
                  <LocalizedLink href={n.href} onClick={() => { scrollToNavAnchor(n.href); setOpen(false); }} aria-current={active(n.href) ? "page" : undefined}
                    className={`flex-1 rounded-md px-3 py-2.5 text-[15px] font-medium ${active(n.href) ? "bg-[#F5FAFC] text-[#01A5D0]" : "text-[#102D49]"}`}>
                    {translateCopy(n.label, locale)}
                  </LocalizedLink>
                  {n.dropdown && <button type="button" aria-label={`Tampilkan submenu ${n.label}`} aria-expanded={dropdown === n.dropdown}
                    onClick={() => toggleDropdown(n.dropdown!)} className="rounded-md p-2.5 text-[#102D49] hover:bg-[#F5FAFC]">
                    <ChevronDown className={`h-4 w-4 transition-transform ${dropdown === n.dropdown ? "rotate-180" : ""}`} />
                  </button>}
                </div>
                {n.dropdown && dropdown === n.dropdown && <div className="ml-4 border-l border-[#DCEAF1] pl-2">{dropdownItems(n.dropdown, () => { setDropdown(null); setOpen(false); })}</div>}
              </div>)}
              <a href="/cms/login" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-[14px] font-medium text-[#102D49]"><LogIn className="h-4 w-4" /> Masuk CMS</a>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <LocalizedLink href="/hubungi-kami" onClick={() => setOpen(false)} className="rounded-[9px] border border-[#01A5D0] py-2.5 text-center text-[14px] font-medium text-[#102D49]">{translateCopy("Konsultasi", locale)}</LocalizedLink>
                <LocalizedLink href="/request-demo" onClick={() => setOpen(false)} className="rounded-[9px] bg-[#01A5D0] py-2.5 text-center text-[14px] font-semibold text-white">{translateCopy("Jadwalkan Demo", locale)}</LocalizedLink>
              </div>
              <div className="pt-3"><LanguageSwitcher /></div>
            </nav>
          </div>
        )}
      </header>
    </LocalizedTree>
  );
}

function LanguageSwitcher() {
  const locale = useLocale();
  const [location, setLocation] = useLocation();
  const select = (next: Locale) => {
    window.localStorage.setItem("taramedic-locale", next);
    setLocation(pathForLocale(location, next));
  };
  return (
    <div className="inline-flex items-center rounded-md border border-[#DCEAF1] bg-white p-0.5" aria-label={locale === "id" ? "Pilih bahasa" : "Choose language"}>
      <button type="button" onClick={() => select("id")} aria-pressed={locale === "id"} className={`rounded px-2.5 py-1.5 text-[11px] font-bold transition ${locale === "id" ? "bg-[#EAF8FC] text-[#087C9A]" : "text-[#536B80] hover:bg-[#F5FAFC]"}`}>ID</button>
      <button type="button" onClick={() => select("en")} aria-pressed={locale === "en"} className={`rounded px-2.5 py-1.5 text-[11px] font-bold transition ${locale === "en" ? "bg-[#EAF8FC] text-[#087C9A]" : "text-[#536B80] hover:bg-[#F5FAFC]"}`}>EN</button>
    </div>
  );
}

function Footer() {
  const { settings } = usePublicContent();
  const phone = metaStr(settings, "phone");
  const menuLinks: FooterLinkItem[] = [
    { label: "Beranda", href: "/" },
    { label: "Solusi", href: "/solusi" },
    { label: "Produk", href: "/produk" },
    { label: "Tentang Kami", href: "/tentang-kami" },
    { label: "Artikel", href: "/artikel" },
  ];
  const solutionLinks: FooterLinkItem[] = [
    ...SOLUTIONS.map((solution) => ({
      label: solution.title,
      href: `/solusi/${solution.slug}`,
    })),
  ];
  const serviceLinks: FooterLinkItem[] = [
    { label: "Konsultasi", href: "/hubungi-kami" },
    { label: "Jadwalkan Demo", href: "/request-demo" },
    { label: "Kustomisasi", href: "/kustomisasi" },
    { label: "Skema Pengadaan", href: "/harga" },
  ];
  return (
    <LocalizedTree>
      <footer className="bg-[#078FB4] text-white">
        <div className="tm-container grid grid-cols-1 items-start gap-x-7 gap-y-3 py-6 sm:grid-cols-2 sm:gap-y-4 sm:py-7 lg:grid-cols-4 lg:gap-y-4 xl:grid-cols-[1.45fr_0.8fr_0.95fr_0.9fr] xl:gap-x-7 xl:gap-y-0 xl:py-8">
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <Logo
              white
              className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            />
            <p className="mt-3 text-[12px] font-semibold leading-[1.15] tracking-[-0.3px] text-white">
              PT Padat Karya Teknologi
            </p>
            <p className="mt-2 max-w-[34ch] text-[12px] leading-[1.15] tracking-[-0.2px] text-white/85">
              Pengembang solusi digital, sistem informasi terintegrasi, dan teknologi AI untuk berbagai industri.
            </p>
            <ul className="mt-2 flex flex-col gap-0 text-[13px] leading-[1.15] tracking-[-0.2px] text-white/95">
              <li>
                <a
                  href="mailto:info@taramedic.id"
                  className="group flex min-h-[26px] items-center gap-2.5 rounded-sm transition-[color,transform] duration-200 ease-out hover:translate-x-[3px] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-white/95 group-hover:text-white" strokeWidth={1.8} />
                  <span>info@taramedic.id</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.taramedic.id"
                  className="group flex min-h-[26px] items-center gap-2.5 rounded-sm transition-[color,transform] duration-200 ease-out hover:translate-x-[3px] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Globe aria-hidden="true" className="h-4 w-4 shrink-0 text-white/95 group-hover:text-white" strokeWidth={1.8} />
                  <span>www.taramedic.id</span>
                </a>
              </li>
              <li className="flex min-h-0 items-start gap-2.5 pt-[5px]">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-white/95" strokeWidth={1.8} />
                <span>Jl. Serbaguna, Adidharma, Gunung Jati, Kab. Cirebon</span>
              </li>
              {phone && (
                <li>
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className="group flex min-h-[26px] items-center gap-2.5 rounded-sm transition-[color,transform] duration-200 ease-out hover:translate-x-[3px] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-white/95 group-hover:text-white" strokeWidth={1.8} />
                    <span>{phone}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="grid gap-0 sm:contents">
            <FooterLinkColumn title="Menu" links={menuLinks} />
            <FooterLinkColumn title="Solusi" links={solutionLinks} />
            <FooterLinkColumn title="Layanan" links={serviceLinks} />
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="tm-container flex flex-col md:flex-row gap-2 items-center justify-between py-3 text-[13px] leading-[1.15] tracking-[-0.2px] text-white/95">
            <span>&copy; {new Date().getFullYear()} TARAMEDIC. Hak cipta dilindungi.</span>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
              <LocalizedLink
                href="/kebijakan-privasi"
                className="rounded-sm transition-[color,transform] duration-200 hover:translate-x-[3px] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Kebijakan Privasi
              </LocalizedLink>
              <LocalizedLink
                href="/syarat-ketentuan"
                className="rounded-sm transition-[color,transform] duration-200 hover:translate-x-[3px] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Syarat & Ketentuan
              </LocalizedLink>
              <LocalizedLink
                href="/disclaimer"
                className="rounded-sm transition-[color,transform] duration-200 hover:translate-x-[3px] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Disclaimer
              </LocalizedLink>
            </div>
          </div>
        </div>
      </footer>
    </LocalizedTree>
  );
}

  function VisitTracker({ enabled }: { enabled: boolean }) {
    const [loc] = useLocation();
    const { mutate } = useRecordVisit();
    const ref = useRef(mutate);
    ref.current = mutate;
    useEffect(() => {
      if (enabled && !loc.startsWith("/cms")) ref.current({ data: { path: loc.slice(0, 300) } });
      window.scrollTo({ top: 0 });
  }, [loc, enabled]);
  return null;
}

export function PublicLayout({ children, title: t0, description: d0, seo, noindex = false, trackVisit = true, suppressGlobalLocaleFallbackWarning = false, skipAutoTranslation = false }: { children: ReactNode; title?: string; description?: string; seo?: Content | null; noindex?: boolean; trackVisit?: boolean; suppressGlobalLocaleFallbackWarning?: boolean; skipAutoTranslation?: boolean }) {
  const { settings, items } = usePublicContent();
  const locale = useLocale();
  const [analyticsAllowed, setAnalyticsAllowed] = useState(() => readCookieConsent()?.analytics === true);
  const title = translateCopy(metaStr(seo, "seoTitle") || metaStr(seo, "metaTitle") || t0 || "Teknologi Terintegrasi untuk Pelayanan Kesehatan yang Lebih Baik.", locale);
  const description = translateCopy(metaStr(seo, "seoDescription") || metaStr(seo, "metaDescription") || d0 || "TARAMEDIC menghadirkan solusi teknologi informasi yang membantu klinik mengelola pelayanan pasien, rekam medis, operasional, farmasi, hingga manajemen klinik dalam satu ekosistem digital.", locale);
  const siteUrl = metaStr(settings, "siteUrl");
  const [loc] = useLocation();
  const hasUntranslatedCmsContent = locale === "en" && items.some((item) => item.fallbackLocale === "id");
  const showLocaleFallbackNotice = !suppressGlobalLocaleFallbackWarning && hasUntranslatedCmsContent;
  const effectiveNoindex = noindex || showLocaleFallbackNotice || (locale === "en" && seo?.fallbackLocale === "id");
  useEffect(() => {
    const setMeta = (attr: string, key: string, val: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
      el.setAttribute("content", val);
    };
    const full = title ? `${title} | TARAMEDIC` : "TARAMEDIC - Excellent Medical IT Partner";
    setMeta("name", "robots", effectiveNoindex ? "noindex, nofollow" : "index, follow");
    setMeta("property", "og:title", full);
    if (description) {
      setMeta("property", "og:description", description);
      setMeta("name", "description", description);
      setMeta("name", "twitter:description", description);
    }
    setMeta("name", "twitter:title", full);
    setMeta("property", "og:type", "website");
    const origin = siteUrl?.replace(/\/$/, "") || window.location.origin;
    const canonicalPath = loc.split(/[?#]/, 1)[0] || `/${locale}`;
    const canon = (seo?.locale === locale ? metaStr(seo, "canonical") : undefined) || `${origin}${canonicalPath}`;
    let l = document.querySelector('link[rel="canonical"]');
    if (!l) { l = document.createElement("link"); l.setAttribute("rel", "canonical"); document.head.appendChild(l); }
    l.setAttribute("href", canon);
    for (const [language, targetLocale] of [["id-ID", "id"], ["en", "en"], ["x-default", "id"]] as const) {
      let alternate = document.querySelector(`link[rel="alternate"][hreflang="${language}"]`);
      if (!alternate) { alternate = document.createElement("link"); alternate.setAttribute("rel", "alternate"); alternate.setAttribute("hreflang", language); document.head.appendChild(alternate); }
      alternate.setAttribute("href", `${origin}${pathForLocale(canonicalPath, targetLocale)}`);
    }
    setMeta("property", "og:locale", locale === "id" ? "id_ID" : "en_US");
    document.documentElement.lang = locale === "id" ? "id-ID" : "en";
  }, [title, description, seo, siteUrl, loc, effectiveNoindex, locale]);
  useEffect(() => {
    document.title = title ? `${title} | TARAMEDIC` : "TARAMEDIC - Excellent Medical IT Partner";
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute("name", "description"); document.head.appendChild(m); }
    m.setAttribute("content", description || (locale === "id" ? "TARAMEDIC menghadirkan solusi teknologi informasi terintegrasi untuk klinik di Indonesia." : "TARAMEDIC delivers integrated information technology for clinics in Indonesia."));
  }, [title, description, locale]);
  const layout = (
    <div className="min-h-[100dvh] flex flex-col bg-white text-[#102A43]">
      {trackVisit && <VisitTracker enabled={analyticsAllowed} />}
      <Header />
      {showLocaleFallbackNotice && <div role="status" className="border-b border-[#F1D78A] bg-[#FFF9E9] px-4 py-2 text-center text-[12px] text-[#705712]">Some English CMS content is currently shown in Indonesian.</div>}
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
      <CookieConsentBanner onConsentChange={(consent) => setAnalyticsAllowed(consent.analytics)} />
      <AiChatWidget />
    </div>
  );
  return skipAutoTranslation ? layout : <LocalizedTree>{layout}</LocalizedTree>;
}

export function PageHero({ eyebrow, title, desc, children }: { eyebrow: string; title: string; desc?: string; children?: ReactNode }) {
  return (
    <section className="tm-hero-bg relative overflow-hidden border-b border-[#E3EEF5]">
      <div className="absolute right-10 top-10 h-24 w-40 tm-dots" />
      <div className="tm-container py-14 md:py-20 relative">
        <p className="tm-eyebrow tm-rise">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-[32px] md:text-[44px] font-bold leading-[1.15] tm-rise" style={{ animationDelay: ".08s" }} data-testid="text-page-title">{stripTerminalHeadingPeriod(title)}</h1>
        {desc && <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#4A6178] tm-rise" style={{ animationDelay: ".16s" }}>{desc}</p>}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title = "Siap Tingkatkan Layanan Klinik Anda?", desc = "Diskusikan kebutuhan klinik Anda bersama tim TARAMEDIC dan lihat bagaimana sistem kami dapat mendukung alur kerja Anda.", style }: { title?: string; desc?: string; style?: React.CSSProperties }) {
  const locale = useLocale();
  return (
    <LocalizedTree>
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(90deg,#01A5D0 0%,#16B2D4 100%)", ...style }}>
        <svg className="absolute right-0 top-0 h-full w-1/2 opacity-15" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden>
          <path d="M0 60 H140 L155 30 L170 85 L185 15 L200 60 H400" fill="none" stroke="white" strokeWidth="2" />
        </svg>
        <div className="tm-container relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 py-12 text-white">
          <div>
            <h2 className="text-[26px] md:text-[30px] font-bold">{translateCopy(title, locale)}</h2>
            <p className="mt-2 max-w-xl text-white/85">{translateCopy(desc, locale)}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LocalizedLink href="/hubungi-kami" data-testid="link-cta-konsultasi" className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-medium text-[#0759A6] hover:bg-[#F1F8FC] transition">
              <MessageSquare className="h-4 w-4" /> {translateCopy("Konsultasikan Kebutuhan Anda", locale)}
            </LocalizedLink>
            <LocalizedLink href="/request-demo" data-testid="link-cta-demo" className="inline-flex items-center gap-2 rounded-md border border-white/70 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition">
              {translateCopy("Request Demo", locale)} <ArrowRight className="h-4 w-4" />
            </LocalizedLink>
          </div>
        </div>
      </section>
    </LocalizedTree>
  );
}

export function SectionHead({ eyebrow, title, desc, center = false }: { eyebrow?: string; title: string; desc?: string; center?: boolean }) {
  return (
    <div className={center ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
      {eyebrow && <p className="tm-eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 text-[26px] md:text-[34px] font-bold leading-tight text-[#102A43]">{stripTerminalHeadingPeriod(title)}</h2>
      {desc && <p className="mt-3 text-[15px] leading-relaxed text-[#4A6178]">{desc}</p>}
    </div>
  );
}
