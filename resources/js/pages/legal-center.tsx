import { useEffect, useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  Eye,
  FileText,
  Info,
  LockKeyhole,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { LocalizedLink, useLocale } from "@/lib/i18n";
import { formatDate, usePublicContent } from "@/lib/content";
import { PublicLayout } from "@/components/site/layout";

type LegalSlug = "kebijakan-privasi" | "syarat-ketentuan" | "disclaimer";
type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "subheading"; text: string };
type DocumentSection = {
  title: string;
  id: string;
  number?: string;
  numbered: boolean;
  blocks: ContentBlock[];
};

const documentCopy: Record<LegalSlug, {
  title: { id: string; en: string };
  description: { id: string; en: string };
  theme: "privacy" | "terms" | "disclaimer";
}> = {
  "kebijakan-privasi": {
    title: { id: "Kebijakan Privasi", en: "Privacy Policy" },
    description: {
      id: "Ketentuan mengenai pengumpulan, penggunaan, penyimpanan, dan pelindungan data pribadi pengunjung website TARAMEDIC.",
      en: "How TARAMEDIC collects, uses, stores, and protects personal data submitted by visitors to this website.",
    },
    theme: "privacy",
  },
  "syarat-ketentuan": {
    title: { id: "Syarat & Ketentuan", en: "Terms & Conditions" },
    description: {
      id: "Ketentuan penggunaan website, informasi produk, layanan, dan fasilitas komunikasi TARAMEDIC.",
      en: "Terms governing the use of the TARAMEDIC website, product information, services, and communication facilities.",
    },
    theme: "terms",
  },
  disclaimer: {
    title: { id: "Disclaimer", en: "Disclaimer" },
    description: {
      id: "Penjelasan mengenai ruang lingkup informasi, materi visual, produk, dan batas tanggung jawab pada website TARAMEDIC.",
      en: "The scope and limitations of information, visual materials, products, and responsibility on the TARAMEDIC website.",
    },
    theme: "disclaimer",
  },
};

const relatedDocuments: { slug: LegalSlug; label: { id: string; en: string } }[] = [
  { slug: "kebijakan-privasi", label: { id: "Kebijakan Privasi", en: "Privacy Policy" } },
  { slug: "syarat-ketentuan", label: { id: "Syarat & Ketentuan", en: "Terms & Conditions" } },
  { slug: "disclaimer", label: { id: "Disclaimer", en: "Disclaimer" } },
];

function sectionId(title: string) {
  const number = title.match(/^(\d{2})\./)?.[1];
  if (number) return `legal-section-${number}`;
  const slug = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `legal-${slug || "section"}`;
}

function parseLegalBody(body: string): DocumentSection[] {
  const sections: DocumentSection[] = [];
  let current: DocumentSection | undefined;
  let paragraph: string[] = [];
  let listItems: string[] = [];
  let listOrdered = false;

  const ensureCurrent = () => {
    if (!current) {
      current = {
        title: "",
        id: "legal-introduction",
        numbered: false,
        blocks: [],
      };
    }
  };
  const flushParagraph = () => {
    if (!paragraph.length) return;
    ensureCurrent();
    current!.blocks.push({ type: "paragraph", text: paragraph.join("\n") });
    paragraph = [];
  };
  const flushList = () => {
    if (!listItems.length) return;
    ensureCurrent();
    current!.blocks.push({ type: "list", ordered: listOrdered, items: listItems });
    listItems = [];
  };
  const flushSection = () => {
    flushParagraph();
    flushList();
    if (current && (current.title || current.blocks.length)) sections.push(current);
    current = undefined;
  };

  for (const rawLine of body.replace(/\r\n?/g, "\n").split("\n")) {
    const line = rawLine.trim();
    const heading = line.match(/^##\s+(.+)$/);
    const subheading = line.match(/^###\s+(.+)$/);
    const unordered = line.match(/^[-*]\s+(.+)$/);
    const ordered = line.match(/^\d+[.)]\s+(.+)$/);

    if (heading) {
      flushSection();
      const title = heading[1]!.trim();
      const number = title.match(/^(\d{2})\./)?.[1];
      current = {
        title,
        id: sectionId(title),
        number,
        numbered: Boolean(number),
        blocks: [],
      };
      continue;
    }
    if (subheading) {
      flushParagraph();
      flushList();
      ensureCurrent();
      current!.blocks.push({ type: "subheading", text: subheading[1]!.trim() });
      continue;
    }
    if (!line) {
      flushParagraph();
      continue;
    }
    if (unordered || ordered) {
      flushParagraph();
      const orderedList = Boolean(ordered);
      if (listItems.length && listOrdered !== orderedList) flushList();
      listOrdered = orderedList;
      listItems.push((unordered ?? ordered)![1]!.trim());
      continue;
    }
    flushList();
    paragraph.push(line);
  }
  flushSection();
  return sections;
}

function LegalIllustration({ theme }: { theme: "privacy" | "terms" | "disclaimer" }) {
  const mainIcon: LucideIcon = theme === "privacy" ? ShieldCheck : theme === "terms" ? ClipboardCheck : Info;
  const sideIcon: LucideIcon = theme === "privacy" ? LockKeyhole : theme === "terms" ? Scale : Eye;
  const MainIcon = mainIcon;
  const SideIcon = sideIcon;
  return (
    <div className="relative mx-auto h-[190px] w-[250px] sm:h-[220px] sm:w-[300px]" aria-hidden="true">
      <div className="absolute inset-x-5 top-7 h-36 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(1,165,208,.17),rgba(1,165,208,0)_72%)]" />
      <div className="absolute left-1/2 top-1/2 grid h-[118px] w-[118px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[32px] bg-white/80 text-[#01A5D0] shadow-[0_18px_45px_-30px_rgba(16,45,73,.42)]">
        <MainIcon className="h-[62px] w-[62px]" strokeWidth={1.45} />
      </div>
      <div className="absolute left-3 top-12 grid h-12 w-12 place-items-center rounded-2xl border border-[#d7edf4] bg-white text-[#0b85a5] shadow-[0_10px_28px_-20px_rgba(16,45,73,.5)]">
        <FileText className="h-6 w-6" strokeWidth={1.7} />
      </div>
      <div className="absolute right-2 top-8 grid h-11 w-11 place-items-center rounded-2xl border border-[#d7edf4] bg-white text-[#0b85a5] shadow-[0_10px_28px_-20px_rgba(16,45,73,.5)]">
        <SideIcon className="h-5 w-5" strokeWidth={1.8} />
      </div>
      <span className="absolute bottom-5 left-11 h-2.5 w-2.5 rounded-full bg-[#01A5D0]/45" />
      <span className="absolute bottom-9 right-10 h-2 w-2 rounded-full bg-[#01A5D0]/35" />
    </div>
  );
}

function TableOfContents({
  sections,
  activeId,
  locale,
  onNavigate,
}: {
  sections: DocumentSection[];
  activeId: string;
  locale: "id" | "en";
  onNavigate: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const countLabel = locale === "id"
    ? `${sections.length} bagian`
    : `${sections.length} sections`;
  const title = locale === "id" ? "Daftar Isi" : "Table of Contents";

  const links = (
    <nav className="grid gap-1" aria-label={title}>
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(section.id);
            setOpen(false);
          }}
          aria-current={activeId === section.id ? "location" : undefined}
          className={`flex items-start gap-3 rounded-lg px-3 py-2.5 text-[13px] leading-snug transition ${
            activeId === section.id
              ? "bg-[#eaf8fc] font-semibold text-[#087c9a]"
              : "text-[#526a83] hover:bg-[#f4fafc] hover:text-[#102d49]"
          }`}
          data-testid={`link-legal-toc-${section.number}`}
        >
          <span className="mt-0.5 min-w-6 font-bold tracking-wide text-[#01A5D0]">
            {section.number}
          </span>
          <span>{section.title.replace(/^\d{2}\.\s*/, "")}</span>
        </a>
      ))}
    </nav>
  );

  return (
    <>
      <div className="lg:hidden">
        <div className="overflow-hidden rounded-xl border border-[#dceaf1] bg-white">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="legal-toc-mobile"
            className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left"
            data-testid="button-legal-toc-mobile"
          >
            <span>
              <span className="block text-[14px] font-bold text-[#102d49]">{title}</span>
              <span className="mt-0.5 block text-[12px] text-[#6b7f92]">{countLabel}</span>
            </span>
            <ChevronDown className={`h-5 w-5 shrink-0 text-[#01A5D0] transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          {open && <div id="legal-toc-mobile" className="border-t border-[#e6f0f4] p-2">{links}</div>}
        </div>
      </div>
      <aside className="sticky top-24 hidden self-start lg:block">
        <div className="rounded-xl border border-[#dceaf1] bg-white p-4">
          <div className="mb-3 border-b border-[#e6f0f4] pb-3">
            <h2 className="text-[15px] font-bold text-[#102d49]">{title}</h2>
            <p className="mt-1 text-[12px] text-[#6b7f92]">{countLabel}</p>
          </div>
          <div className="max-h-[calc(100vh-210px)] overflow-y-auto pr-1">{links}</div>
        </div>
      </aside>
    </>
  );
}

function SectionContent({ section }: { section: DocumentSection }) {
  return (
    <>
      {section.blocks.map((block, index) => {
        if (block.type === "subheading") {
          return <h3 key={`${section.id}-subheading-${index}`} className="mt-7 text-[16px] font-bold text-[#17324e] md:text-[17px]">{block.text}</h3>;
        }
        if (block.type === "list") {
          const ListTag = block.ordered ? "ol" : "ul";
          return (
            <ListTag
              key={`${section.id}-list-${index}`}
              className={`${block.ordered ? "list-decimal" : "list-disc"} ml-5 space-y-2.5 pl-1 text-[14px] leading-[1.8] text-[#526a83] md:text-[15px]`}
            >
              {block.items.map((item, itemIndex) => <li key={`${section.id}-item-${index}-${itemIndex}`} className="pl-1">{item}</li>)}
            </ListTag>
          );
        }
        return (
          <p
            key={`${section.id}-paragraph-${index}`}
            className="whitespace-pre-line text-[14px] leading-[1.8] text-[#526a83] md:text-[15px] md:leading-[1.85]"
          >
            {block.text}
          </p>
        );
      })}
    </>
  );
}

function LegalSections({ sections }: { sections: DocumentSection[] }) {
  return (
    <div className="divide-y divide-[#e7f0f4]">
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          data-legal-section={section.number ?? "intro"}
          className="scroll-mt-36 py-7 first:pt-0 md:py-9"
          style={{ scrollMarginTop: "144px" }}
        >
          <h2
            id={`${section.id}-heading`}
            className={`mb-4 flex items-start gap-3 font-bold leading-snug text-[#102d49] ${
              section.number ? "text-[20px] md:text-[22px]" : "text-[18px] md:text-[20px]"
            }`}
          >
            {section.number && <span className="shrink-0 text-[#01A5D0]">{section.number}</span>}
            <span>{section.title.replace(/^\d{2}\.\s*/, "")}</span>
          </h2>
          <div className="space-y-4">
            <SectionContent section={section} />
          </div>
        </section>
      ))}
    </div>
  );
}

export function LegalCenterPage({ slug }: { slug: string }) {
  const locale = useLocale();
  const lang = locale === "en" ? "en" : "id";
  const { find, isLoading, isError } = usePublicContent();
  const validSlug = slug in documentCopy ? slug as LegalSlug : "disclaimer";
  const copy = documentCopy[validSlug];
  const document = find("page", validSlug);
  const sections = useMemo(() => parseLegalBody(document?.body ?? ""), [document?.body]);
  const tocSections = useMemo(() => sections.filter((section) => section.numbered), [sections]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    if (!tocSections.length || typeof IntersectionObserver === "undefined") return;
    const elements = tocSections
      .map((section) => document?.body && window.document.getElementById(section.id))
      .filter((element): element is HTMLElement => element instanceof HTMLElement);
    if (!elements.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible?.target instanceof HTMLElement) setActiveId(visible.target.id);
    }, { rootMargin: "-135px 0px -68% 0px", threshold: 0 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [document?.body, tocSections]);

  const title = document?.title || copy.title[lang];
  const description = document?.excerpt || copy.description[lang];
  const date = document?.updatedAt ? formatDate(document.updatedAt, lang) : "";
  const translationNoticeDisabled = Boolean(document && document.locale === locale && !document.fallbackLocale);

  const navigateToSection = (id: string) => {
    const target = window.document.getElementById(id);
    if (!target) return;
    setActiveId(id);
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <PublicLayout
      seo={document}
      title={title}
      description={description}
      noindex={!document}
      suppressGlobalLocaleFallbackWarning={translationNoticeDisabled}
      skipAutoTranslation={translationNoticeDisabled}
    >
      <>
      <section className="relative overflow-hidden border-b border-[#dceaf1] bg-[linear-gradient(112deg,#f5fbfe_0%,#edf8fc_54%,#f7fbfd_100%)]">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#01a5d0]/[0.06] blur-2xl" />
        <div className="mx-auto grid max-w-[1200px] items-center gap-2 px-5 py-9 sm:px-8 md:grid-cols-[1.2fr_.8fr] md:gap-8 md:py-12 lg:py-14">
          <div className="relative z-10 max-w-[650px]">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0589aa]">Legal</p>
            <h1 className="mt-3 text-[28px] font-bold leading-[1.15] text-[#102d49] sm:text-[32px] md:text-[36px]" data-testid="text-legal-title">
              {title}
            </h1>
            <p className="mt-4 max-w-[620px] text-[14px] leading-[1.8] text-[#526a83] md:text-[15px]">
              {description}
            </p>
            {date && (
              <p className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium text-[#63798d]" data-testid="text-legal-updated">
                <CalendarDays className="h-4 w-4 text-[#01A5D0]" aria-hidden="true" />
                {lang === "id" ? "Terakhir diperbarui" : "Last updated"} · {date}
              </p>
            )}
          </div>
          <div className="relative z-0 mt-2 md:mt-0">
            <LegalIllustration theme={copy.theme} />
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-[1200px] gap-5 px-5 py-7 sm:px-8 md:gap-7 md:py-10 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start">
        {isLoading && (
          <div className="grid gap-6 lg:col-span-2 lg:grid-cols-[270px_minmax(0,1fr)]">
            <div className="hidden h-80 animate-pulse rounded-xl bg-[#eaf3f8] lg:block" />
            <div className="h-[520px] animate-pulse rounded-xl bg-[#eaf3f8]" />
          </div>
        )}
        {!isLoading && !isError && document && sections.length > 0 && (
          <>
            <TableOfContents
              sections={tocSections}
              activeId={activeId || tocSections[0]?.id || ""}
              locale={lang}
              onNavigate={navigateToSection}
            />
            <article className="min-w-0" data-testid="article-legal-content">
              <LegalSections sections={sections} />
              <section className="mt-7 border-t border-[#dceaf1] pt-6" aria-labelledby="related-legal-heading">
                <h2 id="related-legal-heading" className="text-[16px] font-bold text-[#102d49]">
                  {lang === "id" ? "Dokumen Legal Terkait" : "Related Legal Documents"}
                </h2>
                <nav className="mt-3 flex flex-wrap gap-2" aria-label={lang === "id" ? "Dokumen legal terkait" : "Related legal documents"}>
                  {relatedDocuments.map((item) => {
                    const isActive = item.slug === validSlug;
                    return (
                      <LocalizedLink
                        key={item.slug}
                        href={`/${item.slug}`}
                        aria-current={isActive ? "page" : undefined}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[12px] font-semibold transition ${
                          isActive
                            ? "border-[#01A5D0] bg-[#eaf8fc] text-[#087c9a]"
                            : "border-[#dceaf1] bg-white text-[#526a83] hover:border-[#83cfe1] hover:text-[#087c9a]"
                        }`}
                        data-testid={`link-legal-related-${item.slug}`}
                      >
                        {item.label[lang]}
                      </LocalizedLink>
                    );
                  })}
                </nav>
              </section>
            </article>
          </>
        )}
        {!isLoading && (isError || !document || sections.length === 0) && (
          <div className="lg:col-span-2 rounded-xl border border-[#dceaf1] bg-[#f8fcfe] px-5 py-8 text-center" role="status" data-testid="status-legal-unavailable">
            <p className="font-semibold text-[#102d49]">
              {lang === "id" ? "Dokumen belum dapat dimuat" : "This document is unavailable"}
            </p>
            <p className="mt-2 text-[14px] text-[#526a83]">
              {lang === "id" ? "Silakan coba lagi beberapa saat lagi." : "Please try again in a moment."}
            </p>
          </div>
        )}
      </div>
      </>
    </PublicLayout>
  );
}
