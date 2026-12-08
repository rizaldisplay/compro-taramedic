import { LocalizedLink as Link } from "@/lib/i18n";
import {
  ArrowRight, MessageSquare, ShieldCheck, Network, ChartNoAxesCombined, Headset, Users, Stethoscope, FlaskConical, ScanLine, Pill,
  Package, Building2, LineChart, BadgeCheck, MonitorSmartphone, BrainCircuit, Workflow, Quote,
} from "lucide-react";
import { PublicLayout, SectionHead } from "@/components/site/layout";
import { img } from "@/components/site/brand";
import { usePublicContent, metaStr } from "@/lib/content";
import { SolutionsSelector } from "@/components/site/solutions-selector";
import { HealthcareDigitalEcosystem } from "@/components/site/healthcare-digital-ecosystem";
import { ClinicWorkflowSection } from "@/components/site/clinic-workflow-section";
import { ImplementationRoadmap } from "@/components/site/implementation-roadmap";
import { HomeFaqSection } from "@/components/site/home-faq-section";

export const CAT_ICONS: Record<string, typeof Users> = {
  users: Users, stethoscope: Stethoscope, flask: FlaskConical, scan: ScanLine, pill: Pill, package: Package,
  network: Building2, chart: LineChart, shield: BadgeCheck, monitor: MonitorSmartphone,
};

const HERO_TITLE = "Teknologi Terintegrasi untuk Pelayanan Kesehatan yang Lebih Baik.";
const HERO_DESC = "TARAMEDIC menghadirkan solusi teknologi informasi yang membantu klinik mengelola pelayanan pasien, rekam medis, operasional, farmasi, hingga manajemen klinik dalam satu ekosistem digital.";
const REMOVED_HOME_SECTIONS = new Set(["positioning", "overview", "features", "products"]);

function HeroTitle({ text }: { text: string }) {
  if (text === HERO_TITLE) {
    return (<>Teknologi <span className="tm-home-accent">Terintegrasi</span> untuk Pelayanan Kesehatan yang <span className="tm-home-accent">Lebih Baik.</span></>);
  }
  if (text.startsWith("Teknologi Terintegrasi ")) {
    const [technology, integrated, ...rest] = text.split(" ");
    return (
      <>
        {technology} <span className="tm-home-accent">{integrated}</span>{" "}
        <span className="tm-home-accent">{rest.join(" ")}</span>
      </>
    );
  }
  if (text.startsWith("Integrated Technology ")) {
    const [integrated, technology, connector, ...rest] = text.split(" ");
    return (
      <>
        <span className="tm-home-accent">{integrated}</span> {technology} {connector}{" "}
        <span className="tm-home-accent">{rest.join(" ")}</span>
      </>
    );
  }
  return <>{text}</>;
}

export default function Home() {
  const { find, byKind } = usePublicContent();
  const page = find("page", "beranda");
  const title = page?.title || HERO_TITLE;
  const desc = page?.excerpt || HERO_DESC;
  const testimonials = byKind("testimonial");
  const heroImg = metaStr(page, "heroImageId");
  const heroImageSrc = heroImg
    ? `/api/website/media/${heroImg}`
    : img("hero-home-banner.webp");
  const sectionOrder = (name: string, fallback: number) => {
    const configured = (page?.metadata as Record<string, unknown> | undefined)?.sectionOrder;
    if (!Array.isArray(configured)) return fallback;
    const activeOrder = configured.filter((section): section is string =>
      typeof section === "string" && !REMOVED_HOME_SECTIONS.has(section),
    );
    const i = activeOrder.indexOf(name);
    return i < 0 ? fallback : i;
  };
  const configuredPrimaryCta = metaStr(page, "ctaLabel");
  const primaryCta =
    !configuredPrimaryCta ||
    configuredPrimaryCta === "Konsultasikan Kebutuhan Fasilitas" ||
    configuredPrimaryCta === "Konsultasikan Kebutuhan Anda"
      ? "Mulai Konsultasi"
      : configuredPrimaryCta;
  const primaryHref = metaStr(page, "ctaHref") || "/hubungi-kami";
  const secondaryCta = metaStr(page, "secondaryCtaLabel") || "Jelajahi Solusi TARAMEDIC";

  return (
    <PublicLayout seo={page}>
      {/* HERO */}
      <section className="tm-home-hero relative isolate z-10 overflow-x-clip" style={{ order: sectionOrder("hero", 0) }}>
        <picture className="pointer-events-none absolute inset-x-0 top-0 bottom-16 hidden lg:block">
          <img
            src={heroImageSrc}
            alt="Dokter dan perawat berdiskusi di depan dashboard layanan kesehatan digital"
            width={1535}
            height={1024}
            fetchPriority="high"
            decoding="async"
            className={heroImg
              ? "absolute right-0 top-0 h-full w-[88%] max-w-none object-cover object-right"
              : "tm-home-hero-image absolute right-0 top-0 h-full w-[88%] max-w-none object-cover object-right"}
            data-testid="image-home-hero-desktop"
          />
        </picture>
        <div className="tm-container relative z-10 grid items-stretch gap-0 pt-9 sm:items-center sm:gap-8 sm:pt-11 lg:grid-cols-[minmax(0,470px)_1fr] lg:items-center lg:gap-8 lg:pt-12 xl:grid-cols-[minmax(0,540px)_1fr] xl:gap-10 xl:pt-14">
          <div className="contents sm:block sm:max-w-[470px] xl:max-w-[540px]">
            <p className="tm-home-eyebrow order-1 text-[12px] font-bold tracking-[1.5px] uppercase sm:text-[13px]">Partner Teknologi Kesehatan Indonesia</p>
            <h1 className="tm-home-title order-2 mt-3 max-w-[660px] text-[30px] font-bold leading-[1.12] tracking-[-.025em] tm-rise sm:text-[36px] lg:max-w-[460px] lg:text-[34px] xl:max-w-[540px] xl:text-[40px] 2xl:text-[42px]" style={{ animationDelay: ".08s" }} data-testid="text-hero-title">
              <HeroTitle text={title} />
            </h1>
            <p className="tm-home-copy order-3 mt-4 max-w-[600px] text-[14px] leading-[1.7] tm-rise sm:text-[15px] lg:max-w-[450px] lg:text-[14px] xl:max-w-[510px] xl:text-[15px]" style={{ animationDelay: ".16s" }}>{desc}</p>
            <div className="order-5 mt-7 flex flex-wrap gap-2.5 tm-rise sm:mt-8 sm:gap-3 lg:mt-6 lg:gap-3" style={{ animationDelay: ".24s" }}>
              <Link href={primaryHref} data-testid="link-hero-konsultasi" className="inline-flex w-fit min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[9px] bg-[#01A5D0] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_-12px_rgba(1,165,208,.8)] transition hover:bg-[#078FB4] xl:text-[14px]">
                {primaryCta} <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#solutions-ecosystem" data-testid="link-hero-solusi" className="inline-flex min-h-[46px] items-center gap-2 rounded-[9px] border border-[#01A5D0] bg-white/90 px-5 py-2.5 text-[13px] font-medium text-[#102D49] transition hover:bg-white xl:text-[14px]">
                <MessageSquare className="h-4 w-4" /> {secondaryCta}
              </a>
            </div>
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
          <div className="relative order-4 mt-5 aspect-[1.9/1] w-full overflow-hidden sm:order-none sm:mt-0 sm:aspect-auto sm:overflow-visible lg:hidden">
            <img
              src={heroImageSrc}
              alt="Dokter dan perawat berdiskusi di depan dashboard layanan kesehatan digital"
              width={1535}
              height={1024}
              fetchPriority="high"
              decoding="async"
              className="absolute right-0 top-0 block h-full w-[158%] max-w-none object-cover object-right sm:static sm:h-auto sm:w-full sm:object-contain"
              data-testid="image-home-hero-mobile"
            />
          </div>
        </div>
        <div className="relative z-20 mt-8 sm:mt-10 lg:mt-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 bg-[#F2F8FB]" />
          <div className="tm-container relative">
            <div id="home-benefits" className="tm-home-benefits tm-card scroll-mt-24 grid grid-cols-1 items-stretch divide-y divide-white/25 rounded-[16px] px-2 py-2 sm:grid-cols-2 sm:divide-y-0 md:grid-cols-6 md:gap-y-2 md:divide-y-0 lg:grid-cols-5 lg:gap-y-0 lg:divide-x">
              {[
                { i: ChartNoAxesCombined, t: "Kendali Berbasis Data", d: "Monitor kunjungan, keuangan, dan kinerja layanan untuk mendukung keputusan manajemen." },
                { i: Workflow, t: "Efisiensi Operasional", d: "Integrasikan alur administrasi dan pelayanan sesuai kebutuhan fasilitas kesehatan." },
                { i: ShieldCheck, t: "Hak Akses dan Audit Trail", d: "Atur kewenangan pengguna, telusuri aktivitas dan perubahan data." },
                { i: BrainCircuit, t: "Inovasi Berkelanjutan", d: "Pengembangan mengikuti regulasi kesehatan, kemajuan teknologi, dan potensi penerapan Artificial Intelligence (AI)." },
                { i: Headset, t: "Dukungan Purnajual", d: "Dukungan teknis dengan standar respons dan penyelesaian kendala sesuai Service Level Agreement (SLA)." },
              ].map((x, index) => (
                <div
                  key={x.t}
                  className={`flex min-w-0 items-start gap-2.5 px-4 py-4 text-white md:col-span-2 lg:col-span-1 lg:gap-2.5 lg:px-4 lg:py-4 ${index === 3 ? "md:col-start-2 lg:col-start-auto" : ""} ${index === 4 ? "sm:col-span-2 sm:w-1/2 sm:justify-self-center md:col-start-4 md:w-auto md:justify-self-auto lg:col-start-auto" : ""}`}
                >
                  <x.i className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.7} />
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold leading-[1.35] text-white lg:text-[13.5px]">{x.t}</p>
                    <p className="mt-1.5 text-[13px] leading-[1.5] text-white/95 lg:mt-1 lg:text-[12px] lg:leading-[1.45]">{x.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <SolutionsSelector
        mobileRedesign
        productCtaRevision
        order={sectionOrder("solutions", 1)}
        className="!pt-8 sm:!pt-10 lg:!pt-12"
        brandBackground
        lightBackground
      />

      {/* HEALTHCARE DIGITAL ECOSYSTEM */}
      <HealthcareDigitalEcosystem order={sectionOrder("healthcare-ecosystem", 2)} />

      {/* WORKFLOW */}
      <ClinicWorkflowSection order={sectionOrder("workflow", 3)} />

      {testimonials.length > 0 && (
        <section className="py-20" style={{ order: sectionOrder("testimonials", 5) }}>
          <div className="tm-container">
            <SectionHead center eyebrow="Cerita Pengguna" title="Pengalaman bersama TARAMEDIC" desc="Testimoni ditampilkan hanya setelah persetujuan narasumber dan validasi konten." />
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.slice(0, 6).map((t) => {
                const author = metaStr(t, "author");
                const role = metaStr(t, "role");
                const clinic = metaStr(t, "clinic");
                return (
                  <article key={t.id} className="tm-card p-6" data-testid={`card-testimonial-${t.id}`}>
                    <Quote className="h-7 w-7 text-[#01A5D0]" strokeWidth={1.6} />
                    <blockquote className="mt-4 text-[15px] leading-relaxed text-[#3E5468]">“{metaStr(t, "quote") || t.body || t.excerpt}”</blockquote>
                    <div className="mt-6 border-t border-[#EEF4F8] pt-4">
                      <p className="font-bold">{author || "Narasumber"}</p>
                      {role && <p className="text-[13px] text-[#5B7187]">{role}</p>}
                      {clinic && <p className="text-[13px] text-[#5B7187]">{clinic}</p>}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* IMPLEMENTATION */}
      <ImplementationRoadmap order={sectionOrder("implementation", 6)} />

      {/* FAQ */}
      <HomeFaqSection order={sectionOrder("faq", 7)} />

    </PublicLayout>
  );
}
