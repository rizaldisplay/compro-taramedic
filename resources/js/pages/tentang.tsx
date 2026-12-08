import {
  Activity,
  ArrowRight,
  Award,
  BrainCircuit,
  Building2,
  Eye,
  FileText,
  Handshake,
  Info,
  Lightbulb,
  Mail,
  MapPin,
  Monitor,
  Network,
  Rocket,
  ShieldCheck,
  Target,
  Users,
  Workflow,
} from "lucide-react";
import { useEffect, useLayoutEffect, useState, type MouseEvent } from "react";
import { LocalizedLink as Link, LocalizedTree } from "@/lib/i18n";
import { PublicLayout, SectionHead } from "@/components/site/layout";
import { img } from "@/components/site/brand";
import { meta, usePublicContent } from "@/lib/content";
import { BrandIdentitySection } from "./tentang-brand-identity";
import { AboutCommitmentCards } from "./tentang-commitment-section";
import { TentangFacadeCarousel } from "./tentang-facade-carousel";
import { AboutStoryTimeline } from "./tentang-story-timeline";
import "./tentang-hero.css";
import "./tentang-interactions.css";

const missions = [
  {
    title: "Menghadirkan Solusi Digital",
    description:
      "Mengembangkan sistem informasi manajemen klinik yang komprehensif untuk mendukung kebutuhan administrasi, pelayanan medis, dan operasional.",
    Icon: Monitor,
  },
  {
    title: "Mendorong Inovasi Teknologi",
    description:
      "Mengembangkan teknologi yang adaptif dan inovatif, termasuk pemanfaatan Artificial Intelligence, untuk mendukung pengelolaan informasi dan proses kerja yang lebih cerdas.",
    Icon: Lightbulb,
  },
  {
    title: "Mendukung Efisiensi Operasional",
    description:
      "Menghadirkan sistem yang membantu menghubungkan alur kerja dan meningkatkan keteraturan pengelolaan klinik.",
    Icon: Workflow,
  },
  {
    title: "Membangun Kemitraan Berkelanjutan",
    description:
      "Menjalin kolaborasi melalui dukungan teknologi, pengembangan sistem, dan pendampingan yang berorientasi pada kebutuhan fasilitas kesehatan.",
    Icon: Handshake,
  },
];

const values = [
  {
    title: "INTEGRITY",
    description:
      "Memahami kebutuhan pengguna dan karakteristik klinik sebagai dasar pengembangan solusi teknologi.",
    icon: ShieldCheck,
  },
  {
    title: "INNOVATION",
    description:
      "Terus mengikuti perkembangan teknologi serta menyesuaikan kapabilitas sistem dengan kebutuhan pelayanan kesehatan.",
    icon: Lightbulb,
  },
  {
    title: "COLLABORATION",
    description:
      "Mendorong keterhubungan proses, pertukaran informasi, dan kolaborasi dalam ekosistem kesehatan digital.",
    icon: Users,
  },
  {
    title: "RELIABILITY",
    description:
      "Mengutamakan keandalan sistem serta pengelolaan informasi yang memperhatikan aspek keamanan, privasi, dan tanggung jawab.",
    icon: Activity,
  },
  {
    title: "SUSTAINABILITY",
    description:
      "Mengembangkan solusi teknologi secara berkesinambungan untuk mendukung pertumbuhan dan peningkatan kualitas pengelolaan klinik.",
    icon: Network,
  },
];

const aboutSections = [
  { id: "cerita", label: "Our Story" },
  { id: "identitas-brand", label: "Brand Identity" },
  { id: "visi-misi-nilai", label: "Fondasi" },
  { id: "roadmap", label: "Arah Pengembangan" },
  { id: "identitas", label: "Profil Perusahaan" },
];

const companyInfo = [
  ["Nama Badan Usaha", "PT Padat Karya Teknologi"],
  ["Nomor Induk Berusaha (NIB)", "1000000011311493"],
  ["Alamat Perusahaan", "Jl. Serbaguna, Adidharma, Kec. Gunungjati, Kab. Cirebon, Jawa Barat 45151"],
  ["Kontak Resmi", "info@taramedic.id"],
];

const companyInfoIcons = [Building2, FileText, MapPin, Mail];

function CoreValuesIllustration() {
  const iconNodes = [
    { Icon: Users, className: "left-[7%] top-[36%]" },
    { Icon: Lightbulb, className: "left-[42%] top-[2%]" },
    { Icon: ShieldCheck, className: "right-[7%] top-[31%]" },
    { Icon: Network, className: "left-[17%] bottom-[11%]" },
    { Icon: Activity, className: "right-[16%] bottom-[11%]" },
  ];

  return (
    <div
      role="img"
      aria-label="Perisai medis dengan simbol plus, dikelilingi ikon integritas, inovasi, kolaborasi, keandalan, dan keberlanjutan."
      className="relative mx-auto mt-5 aspect-[1.55] w-full max-w-[330px] sm:mt-6 lg:mt-3"
      data-testid="core-values-illustration"
    >
      <svg aria-hidden="true" viewBox="0 0 420 270" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="core-shield-face" x1="130" y1="54" x2="262" y2="198" gradientUnits="userSpaceOnUse">
            <stop stopColor="#25C0DB" />
            <stop offset="1" stopColor="#0789B8" />
          </linearGradient>
          <linearGradient id="core-shield-side" x1="220" y1="78" x2="275" y2="186" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0C9FC5" />
            <stop offset="1" stopColor="#08759F" />
          </linearGradient>
          <linearGradient id="core-shield-base" x1="110" y1="204" x2="310" y2="242" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D7F5FA" />
            <stop offset=".55" stopColor="#53C7DD" />
            <stop offset="1" stopColor="#DFF8FC" />
          </linearGradient>
          <filter id="core-shield-shadow" x="99" y="38" width="224" height="223" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#087DA0" floodOpacity=".2" />
          </filter>
        </defs>
        <ellipse cx="210" cy="222" rx="106" ry="17" fill="#BFEAF2" opacity=".55" />
        <ellipse cx="210" cy="216" rx="90" ry="13" fill="url(#core-shield-base)" />
        <ellipse cx="210" cy="211" rx="68" ry="7" fill="#F5FDFF" opacity=".88" />
        <ellipse cx="210" cy="156" rx="144" ry="58" fill="none" stroke="#8FE0EC" strokeWidth="2" />
        <ellipse cx="210" cy="156" rx="112" ry="42" fill="none" stroke="#D0F1F6" strokeWidth="1.5" />
        <path d="M93 151c15-14 31-18 48-17M279 135c17-1 33 4 48 17" fill="none" stroke="#26B9D3" strokeLinecap="round" strokeWidth="3" />
        <g filter="url(#core-shield-shadow)">
          <path
            d="M210 48c-23 15-46 20-68 25v55c0 40 26 72 68 94 42-22 68-54 68-94V73c-22-5-45-10-68-25Z"
            fill="url(#core-shield-side)"
            stroke="#0C84AA"
            strokeWidth="3"
          />
          <path
            d="M210 61c-19 12-38 17-56 21v46c0 32 20 59 56 79 36-20 56-47 56-79V82c-18-4-37-9-56-21Z"
            fill="url(#core-shield-face)"
          />
          <path d="M169 89c13-4 27-9 41-18v133c-26-16-42-39-42-70V89Z" fill="#7DE3EF" opacity=".35" />
          <path d="M210 110v54M183 137h54" stroke="#F7FEFF" strokeLinecap="round" strokeWidth="13" />
        </g>
        <circle cx="210" cy="42" r="4" fill="#01A5D0" />
        <circle cx="82" cy="156" r="4" fill="#01A5D0" />
        <circle cx="338" cy="156" r="4" fill="#01A5D0" />
      </svg>
      {iconNodes.map(({ Icon, className }, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={`absolute z-10 grid h-11 w-11 place-items-center rounded-[14px] border border-[#D3EDF3] bg-white text-[#01A5D0] shadow-[0_5px_14px_-8px_rgba(16,53,74,0.35)] sm:h-12 sm:w-12 ${className}`}
        >
          <Icon className="h-6 w-6" strokeWidth={1.8} />
        </span>
      ))}
    </div>
  );
}

function CoreValueCard({ value, index }: { value: (typeof values)[number]; index: number }) {
  const Icon = value.icon;
  return (
    <li
      data-about-reveal
      data-about-delay={index}
      className="grid min-w-0 grid-cols-[38px_1px_40px_minmax(0,1fr)] items-start gap-2.5 rounded-[18px] border border-[#D8EDF3] bg-white px-3 py-3 shadow-[0_4px_16px_-12px_rgba(16,53,74,0.28)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#A8DDE8] hover:shadow-[0_8px_20px_-14px_rgba(16,53,74,0.38)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:grid-cols-[44px_1px_44px_minmax(0,1fr)] sm:gap-3 sm:px-4 sm:py-3"
      data-testid={`core-value-0${index + 1}`}
    >
      <span className="text-center text-[18px] font-bold leading-none tracking-[-0.04em] text-[#01A5D0] sm:text-[20px]">
        0{index + 1}
      </span>
      <span aria-hidden="true" className="mt-0.5 h-8 w-px justify-self-center bg-[#D8EAF0]" />
      <span className="grid h-9 w-9 place-items-center rounded-[12px] bg-[#E8F8FC] text-[#01A5D0] sm:h-10 sm:w-10">
        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <h3 className="text-[13px] font-bold leading-snug text-[#19354A] sm:text-[14px]">
          {value.title}
        </h3>
        <p className="mt-1 text-[12px] leading-[1.5] text-[#526A83] sm:text-[12.5px]">
          {value.description}
        </p>
      </div>
    </li>
  );
}

function VisionMissionValuesSection() {
  return (
    <LocalizedTree>
      <section
        id="visi-misi-nilai"
        className="scroll-mt-36 border-y border-[#E6F0F5] bg-[#F6FAFC] py-12 md:py-16"
      >
        <div className="tm-container">
          <div data-about-reveal>
            <SectionHead
              eyebrow="OUR FOUNDATION"
              title="Arah dan Nilai yang Menjadi Fondasi TARAMEDIC"
              desc="Landasan strategis yang menjadi pedoman dalam mengembangkan solusi teknologi, membangun kemitraan, dan mendukung kebutuhan pelayanan kesehatan."
            />
            <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-[#01A5D0]" />
          </div>

          <article data-about-reveal className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#DCEAF1] bg-white p-4 shadow-[0_4px_14px_-12px_rgba(16,45,73,0.24)] sm:flex-row sm:items-center sm:gap-5 sm:p-5">
            <div className="flex shrink-0 items-center gap-4 sm:w-[144px]">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#EAF8FC] text-[#01A5D0] sm:h-14 sm:w-14">
                <Eye className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="text-[21px] font-bold text-[#123B5D]">Visi</h3>
            </div>
            <div className="min-w-0 border-t border-[#DCEAF1] pt-3 sm:flex-1 sm:border-l sm:border-t-0 sm:py-2 sm:pl-5">
              <p className="text-[14px] leading-[1.65] text-[#4A6178] sm:text-[15px]">
                Menjadi platform manajemen klinik berbasis teknologi cerdas yang terpercaya, terintegrasi, dan memberikan kontribusi nyata bagi perkembangan pelayanan kesehatan di Indonesia.
              </p>
            </div>
          </article>

          <div className="mt-7" data-about-reveal>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[#E8F8FC] text-[#01A5D0]">
                <Target className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="tm-eyebrow">MISSION</p>
                <h3 className="text-[20px] font-bold text-[#123B5D]">Misi</h3>
              </div>
            </div>
            <div className="mt-4 grid min-w-0 gap-3 sm:grid-cols-2">
              {missions.map(({ title, description, Icon }, index) => (
                <article
                  key={title}
                  data-about-reveal
                  data-about-delay={index}
                  className="grid min-w-0 grid-cols-[42px_minmax(0,1fr)] gap-x-3 rounded-[15px] border border-[#DCEAF1] border-l-[3px] border-l-[#01A5D0] bg-white p-3.5 shadow-[0_2px_8px_-6px_rgba(16,45,73,0.2)] sm:gap-x-3.5 sm:p-4"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#EAF8FC] text-[#01A5D0]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex min-w-0 items-start gap-2">
                      <span className="shrink-0 rounded-lg bg-[#EAF8FC] px-2 py-1 text-[12px] font-bold leading-none text-[#0789AD]">
                        0{index + 1}
                      </span>
                      <h4 className="min-w-0 text-[14px] font-bold leading-snug text-[#123B5D]">
                        {title}
                      </h4>
                    </div>
                    <p className="mt-2 text-[12px] leading-[1.55] text-[#526A83] sm:text-[12.5px]">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 grid items-center gap-6 border-t border-[#DCEAF1] pt-7 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] lg:gap-8">
            <div className="min-w-0" data-about-reveal>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[#E8F8FC] text-[#01A5D0]">
                  <Award aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <p className="tm-eyebrow font-bold">OUR CORE VALUES</p>
              </div>
              <p className="mt-3 max-w-[38ch] text-[14px] leading-[1.55] text-[#607080]">
                Prinsip yang menjadi pedoman dalam pengambilan keputusan dan pengembangan TARAMEDIC.
              </p>
              <CoreValuesIllustration />
            </div>
            <ol
              aria-label="Lima nilai utama TARAMEDIC"
              className="grid min-w-0 gap-2 sm:grid-cols-2"
              data-testid="core-values-list"
            >
              {values.map((value, index) => (
                <CoreValueCard key={value.title} index={index} value={value} />
              ))}
            </ol>
          </div>
        </div>
      </section>
    </LocalizedTree>
  );
}

export function TentangPage() {
  const { find } = usePublicContent();
  const page = find("page", "tentang-kami");
  const profileApproved = meta(page).companyNarrativeApproved === true;
  const [activeSection, setActiveSection] = useState(aboutSections[0]!.id);

  useLayoutEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-about-reveal]"),
    );
    if (
      targets.length === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const root = document.documentElement;
    root.classList.add("about-motion-enabled");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("about-revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    targets.forEach((target) => {
      const delayStep = Math.min(Number(target.dataset.aboutDelay) || 0, 4);
      target.style.setProperty("--about-reveal-delay", `${delayStep * 65}ms`);
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      root.classList.remove("about-motion-enabled");
      targets.forEach((target) => {
        target.classList.remove("about-revealed");
        target.style.removeProperty("--about-reveal-delay");
      });
    };
  }, []);

  useEffect(() => {
    const targets = aboutSections
      .map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null);
    const updateActiveSection = () => {
      const current = targets
        .filter((target) => target.getBoundingClientRect().top <= 240)
        .at(-1);
      if (current) setActiveSection(current.id);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const scrollToAboutSection =
    (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      const target = document.getElementById(id);
      if (!target) return;
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}#${id}`,
      );
      setActiveSection(id);
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    };

  return (
    <PublicLayout
      title="Tentang Kami"
      description="Kenali perjalanan TARAMEDIC, identitas brand, visi, misi, nilai, dan arah pengembangan solusi teknologi untuk pengelolaan pelayanan kesehatan."
      noindex={!profileApproved}
    >
      <section className="tm-about-hero relative w-full overflow-hidden border-b-0 border-[#DCEAF1] sm:border-b">
        <img
          src={img("about-hero.webp")}
          alt="Dokter, tenaga kesehatan, dan petugas TARAMEDIC berdiskusi menggunakan sistem klinik digital."
          width={2170}
          height={725}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 hidden h-full w-full object-contain object-right lg:block"
          data-testid="image-about-hero-desktop"
          data-about-reveal
          data-about-delay="1"
        />
        <div className="tm-container relative z-10 grid items-stretch gap-0 pt-7 pb-0 sm:items-center sm:gap-8 sm:py-11 lg:min-h-[33.41vw] lg:grid-cols-[minmax(0,390px)_1fr] lg:gap-10 lg:py-0">
          <div className="contents sm:block sm:max-w-[390px] lg:-translate-x-8 lg:pl-6">
            <p className="tm-eyebrow order-1" data-about-reveal>ABOUT TARAMEDIC</p>
            <h1
              data-about-reveal
              data-about-delay="1"
              className="order-2 mt-3 text-[34px] font-bold leading-[1.08] tracking-[-.025em] text-[#102A43] sm:text-[40px]"
              data-testid="text-page-title"
            >
              Mitra Transformasi Digital dan Inovasi Teknologi Kesehatan
            </h1>
            <p className="order-3 mt-4 text-[14px] leading-[1.6] text-[#334E68] sm:text-[15px]" data-about-reveal data-about-delay="2">
              TARAMEDIC merupakan Sistem Informasi Manajemen Klinik yang mendukung pengelolaan administrasi, pelayanan klinis, rekam medis, dan operasional fasilitas kesehatan dalam satu sistem terpadu.
            </p>
            <p className="order-3 mt-3 text-[14px] leading-[1.6] text-[#334E68] sm:text-[15px]" data-about-reveal data-about-delay="2">
              Dirancang untuk membantu menghubungkan proses kerja, meningkatkan keteraturan informasi, dan mendukung pengelolaan pelayanan klinik secara lebih efektif.
            </p>
            <div className="order-4 mt-5 flex w-full flex-col gap-3 sm:order-none sm:mt-7 sm:w-auto sm:flex-row sm:gap-3" data-about-reveal data-about-delay="3">
              <Link
                href="/solusi"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#01A5D0] bg-white/70 px-4 py-2.5 text-[13px] font-semibold text-[#087B9B] transition-colors hover:bg-[#EAF8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 sm:w-auto"
              >
                Kenali Solusi TARAMEDIC
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/hubungi-kami"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#01A5D0] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0789AD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 sm:w-auto"
                data-testid="link-about-contact"
              >
                Hubungi Tim
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="hidden lg:block" aria-hidden="true" />
          <div className="relative order-5 -mx-5 mt-4 aspect-[1.9/1] w-[calc(100%+2.5rem)] overflow-hidden bg-[#E1F1FE] sm:order-none sm:mx-0 sm:mt-0 sm:aspect-auto sm:w-full sm:overflow-visible lg:hidden">
            <img
              src={img("about-hero.webp")}
              alt="Dokter, tenaga kesehatan, dan petugas TARAMEDIC berdiskusi menggunakan sistem klinik digital."
              width={2170}
              height={725}
              fetchPriority="high"
              decoding="async"
              className="tm-about-hero-mobile-illustration absolute right-0 top-0 block h-full w-[158%] max-w-none object-cover object-right sm:static sm:h-auto sm:w-full sm:object-contain"
              data-testid="image-about-hero-mobile"
              data-about-reveal
              data-about-delay="1"
            />
          </div>
        </div>
      </section>

      <div className="sticky top-[76px] z-40 border-y border-[#DCEAF0] border-t-0 bg-white/95 backdrop-blur sm:border-t lg:top-[68px] xl:top-[76px]">
        <nav
          className="tm-container flex justify-start gap-2 overflow-x-auto py-2.5 sm:justify-center"
          aria-label="Navigasi bagian Tentang Kami"
          data-testid="nav-about-sections"
        >
          {aboutSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={activeSection === section.id ? "location" : undefined}
              onClick={scrollToAboutSection(section.id)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-1 ${
                activeSection === section.id
                  ? "bg-[#01A5D0] text-white"
                  : "text-[#526A83] hover:bg-[#EAF8FC] hover:text-[#087B9B]"
              }`}
            >
              {section.label}
            </a>
          ))}
        </nav>
      </div>

      <section
        id="cerita"
        className="scroll-mt-36 w-full bg-[#F3F7FA]"
      >
        <div className="relative isolate overflow-hidden bg-[#F3F7FA]">
          <div className="tm-container relative z-10 grid gap-7 py-10 md:gap-9 md:py-14 lg:pb-0 lg:grid-cols-[0.94fr_1.06fr] lg:items-center lg:gap-10 xl:gap-14">
            <div className="max-w-[520px]" data-about-reveal>
              <SectionHead eyebrow="OUR STORY" title="Perjalanan Kami" />
              <span
                aria-hidden="true"
                className="mt-4 block h-[3px] w-10 rounded-full bg-[#01A5D0]"
              />
              <div className="mt-5 space-y-3 text-left text-[15px] leading-[1.8] text-[#4A6178]">
                <h2 className="text-[17px] font-bold leading-snug text-[#19354A]">
                  Sebuah Gagasan, Perjalanan, dan Karya yang Terus Bertumbuh
                </h2>
                <p>
                  Sebuah perjalanan tidak selalu berjalan lurus. Ada gagasan
                  yang dimulai, proses yang harus dijalani, jeda yang memberikan
                  pembelajaran, hingga kesempatan untuk melanjutkan kembali
                  dengan pemahaman yang lebih matang.
                </p>
                <p>
                  Inilah perjalanan TARAMEDIC, sebuah gagasan teknologi yang
                  tumbuh melalui pengalaman, pembelajaran, dan kolaborasi.
                </p>
              </div>
            </div>
            <div
              className="flex w-full items-center justify-center lg:justify-end"
              data-about-reveal
              data-about-delay="1"
            >
              <img
                src={img("about-story-mobile.webp")}
                alt="Ilustrasi ekosistem layanan kesehatan digital yang saling terhubung."
                width={1470}
                height={775}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full max-w-[700px] object-contain object-center"
                data-testid="image-about-story-ecosystem"
              />
            </div>
          </div>
        </div>
        <div className="bg-[#F3F7FA] pt-6 pb-8 md:pt-6 md:pb-12 lg:pt-3">
          <div className="tm-container">
          <AboutStoryTimeline />
          </div>
        </div>
      </section>

      <BrandIdentitySection />

      <VisionMissionValuesSection />

      <section
        id="roadmap"
        className="scroll-mt-36 overflow-hidden border-y border-[#DCEAF1] bg-gradient-to-b from-[#F4FAFC] via-[#EBF7FB] to-[#F1F9FC] py-12 md:py-16"
      >
        <div className="tm-container">
          <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(300px,.9fr)] lg:gap-10">
            <div className="min-w-0" data-about-reveal>
              <SectionHead
                eyebrow="CONTINUOUS DEVELOPMENT"
                title="Komitmen Arah Pengembangan TARAMEDIC"
                desc="Pengembangan TARAMEDIC diarahkan secara bertahap untuk menyesuaikan kebutuhan operasional fasilitas kesehatan, perkembangan teknologi, dan perubahan ekosistem pelayanan kesehatan."
              />
              <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-[#01A5D0]" />
              <div
                role="note"
                className="mt-4 flex items-start gap-3 rounded-2xl bg-[#EAF6FB] px-4 py-3.5 sm:py-4"
              >
                <Info
                  aria-hidden="true"
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#01A5D0]"
                  strokeWidth={1.8}
                />
                <p className="text-[13px] leading-[1.7] text-[#526A83] sm:text-[14px]">
                  Pengembangan TARAMEDIC diarahkan untuk mengeksplorasi pemanfaatan teknologi Artificial Intelligence secara bertahap, dengan mempertimbangkan kebutuhan pelayanan kesehatan, keamanan informasi, dan penggunaan teknologi yang bertanggung jawab.
                </p>
              </div>
            </div>
            <figure
              className="mx-auto w-full max-w-[520px] rounded-[28px]"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(1,165,208,.12) 0%, rgba(1,165,208,.05) 48%, rgba(241,249,252,0) 78%)",
              }}
              data-about-reveal
              data-about-delay="1"
            >
              <img
                src={img("journey-ai-healthcare.png")}
                alt="Ilustrasi arah pengembangan teknologi kesehatan yang terhubung dan cerdas."
                width={1752}
                height={897}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full object-contain"
                data-testid="image-about-ai-journey"
              />
            </figure>
          </div>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                title: "INTEGRATED HEALTHCARE SYSTEM",
                description: "Fondasi digitalisasi pelayanan, administrasi, dan operasional klinik.",
                Icon: Monitor,
                status: "IN DEVELOPMENT",
              },
              {
                title: "HEALTHCARE INTEROPERABILITY",
                description: "Integrasi data dan konektivitas dengan ekosistem layanan kesehatan.",
                Icon: Network,
                status: "IN DEVELOPMENT",
              },
              {
                title: "HEALTHCARE DATA INTELLIGENCE",
                description: "Pengembangan kemampuan analisis dan pemanfaatan data kesehatan.",
                Icon: BrainCircuit,
                status: "PLANNED",
              },
              {
                title: "AI-ASSISTED HEALTHCARE",
                description: "Eksplorasi kecerdasan buatan untuk membantu dokumentasi, analisis, dan efisiensi.",
                Icon: Lightbulb,
                status: "PLANNED",
              },
              {
                title: "INTELLIGENT HEALTHCARE ECOSYSTEM",
                description: "Visi jangka panjang menuju ekosistem kesehatan yang terintegrasi, adaptif, dan cerdas.",
                Icon: Rocket,
                status: "PLANNED",
              },
            ].map(({ title, description, Icon, status }, index) => (
              <li
                key={title}
                data-about-reveal
                data-about-delay={index}
                className="min-w-0 rounded-[18px] border border-[#DCEAF1] bg-white p-4 shadow-[0_5px_18px_-15px_rgba(16,45,73,.32)] sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-center text-[18px] font-bold leading-none tracking-[-0.04em] text-[#01A5D0] sm:text-[20px]">
                    0{index + 1}
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#E8F8FC] text-[#01A5D0]">
                    <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                </div>
                <span
                  className={`mt-4 inline-flex rounded-full border px-2.5 py-1 text-[9px] font-extrabold tracking-[.04em] ${
                    status === "IN DEVELOPMENT"
                      ? "border-[#B8E5EF] bg-[#E8F8FC] text-[#0879BE]"
                      : "border-[#E8D9A6] bg-[#FFF8E6] text-[#83620C]"
                  }`}
                >
                  {status}
                </span>
                <h3 className="mt-3 text-[13px] font-bold leading-snug text-[#123B5D]">
                  {title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.6] text-[#607080]">
                  {description}
                </p>
              </li>
            ))}
          </ol>
          <AboutCommitmentCards />
        </div>
      </section>

      <section
        id="identitas"
        className="scroll-mt-36 bg-[#F1F9FC] py-10 md:py-14"
      >
        <div className="tm-container">
          <div className="grid items-start gap-6 rounded-[24px] border border-[#DCEAF1] bg-white p-5 shadow-[0_16px_38px_-28px_rgba(16,45,73,.28)] md:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] md:gap-5 md:p-5 lg:items-center lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-8 lg:p-8">
            <div className="order-2 min-w-0 md:order-1" data-about-reveal>
              <SectionHead
                eyebrow="COMPANY PROFILE"
                title="PT Padat Karya Teknologi"
              />
              <span
                aria-hidden="true"
                className="mt-3 block h-[3px] w-10 rounded-full bg-[#01A5D0]"
              />
              <div className="mt-4 space-y-3 text-[14px] leading-[1.75] text-[#4A6178]">
                <h3 className="text-[14px] font-semibold leading-relaxed text-[#19354A]">
                  Perusahaan di Balik Pengembangan TARAMEDIC
                </h3>
                <p>
                  PT Padat Karya Teknologi merupakan badan usaha yang mengembangkan dan mengelola TARAMEDIC sebagai salah satu produk teknologi informasi untuk mendukung pengelolaan pelayanan kesehatan.
                </p>
              </div>

              <div
                className="mt-5 min-w-0 overflow-hidden rounded-2xl border border-[#D6EAF2] bg-white p-3.5 shadow-[0_8px_22px_-20px_rgba(16,45,73,.35)] sm:p-4"
                data-testid="company-information"
              >
                <div className="flex items-center gap-3 rounded-xl bg-[#E7F5FA] px-3 py-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-[#01A5D0]">
                    <Building2 aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-[15px] font-bold text-[#123B5D]">
                    Informasi Perusahaan
                  </h3>
                </div>
                <dl className="mt-1 divide-y divide-[#E3EDF2] text-[13px] sm:text-[14px]">
                  {companyInfo.map(([label, value], index) => {
                    const Icon = companyInfoIcons[index] ?? Building2;
                    return (
                      <div
                        key={label}
                        className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-3 py-3 transition-colors hover:bg-[#F7FBFD] motion-reduce:transition-none sm:grid-cols-[28px_minmax(0,.9fr)_minmax(0,1.1fr)] sm:items-center sm:gap-x-3"
                      >
                        <Icon
                          aria-hidden="true"
                          className="row-span-2 mt-0.5 h-4 w-4 text-[#01A5D0] sm:row-span-1 sm:mt-0"
                          strokeWidth={1.8}
                        />
                        <dt className="font-semibold text-[#526A83]">{label}</dt>
                        <dd className="col-start-2 mt-1 leading-relaxed text-[#123B5D] sm:col-start-auto sm:mt-0">
                          {label === "Kontak Resmi" ? (
                            <a
                              href={`mailto:${value}`}
                              className="rounded-sm transition-colors hover:text-[#01A5D0] hover:underline hover:underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] motion-reduce:transition-none"
                            >
                              {value}
                            </a>
                          ) : label === "Alamat Perusahaan" ? (
                            <a
                              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(value)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-sm transition-colors hover:text-[#01A5D0] hover:underline hover:underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] motion-reduce:transition-none"
                            >
                              {value}
                            </a>
                          ) : (
                            value
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>

            <div className="order-1 min-w-0 md:order-2" data-about-reveal>
              <TentangFacadeCarousel />
            </div>
          </div>
        </div>
      </section>

      <section id="ajakan" className="relative overflow-hidden bg-gradient-to-r from-[#01A5D0] to-[#16B2D4] py-12 text-white md:py-16">
        <div aria-hidden="true" className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/15" />
        <div aria-hidden="true" className="absolute -bottom-40 right-1/3 h-72 w-72 rounded-full border border-white/10" />
        <div className="tm-container relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-3xl" data-about-reveal>
            <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#A8E9F7]">
              LET'S CONNECT
            </p>
            <h2 className="mt-2 text-[26px] font-bold leading-tight md:text-[32px]">
              Kenali Lebih Dekat Solusi TARAMEDIC
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-white/85">
              Diskusikan kebutuhan pengelolaan pelayanan dan operasional klinik bersama tim TARAMEDIC.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3" data-about-reveal>
            <Link
              href="/request-demo"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0759A6] transition-colors hover:bg-[#EAF8FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0759A6]"
              data-testid="link-about-final-demo"
            >
              Jadwalkan Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/hubungi-kami"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/75 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0759A6]"
              data-testid="link-about-contact"
            >
              Hubungi Tim
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
