import {
  Activity,
  Award,
  Building2,
  ChevronDown,
  createLucideIcon,
  HeartPulse,
  Handshake,
  Headphones,
  Monitor,
  Network,
  Palette,
  Plus,
  Scale,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { LocalizedTree } from "@/lib/i18n";
import { img } from "@/components/site/brand";
import { SectionHead } from "@/components/site/layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const TmMonogramIcon = createLucideIcon("TmMonogram", [
  ["path", { d: "M3.5 6.5h8" }],
  ["path", { d: "M7.5 6.5v11" }],
  ["path", { d: "M13 17.5V6.5l4 6 4-6v11" }],
]);

const ecosystem = [
  {
    label: "Tenaga Kesehatan",
    description:
      "Mendukung alur kerja klinis melalui sistem yang memudahkan pencatatan, koordinasi, dan pengelolaan pelayanan.",
    Icon: Stethoscope,
    color: "text-[#079B9B]",
  },
  {
    label: "Pasien",
    description: "Menghadirkan pengalaman pelayanan yang lebih mudah, nyaman, dan terhubung.",
    Icon: Users,
    color: "text-[#0879BE]",
  },
  {
    label: "Operasional Klinik",
    description:
      "Mengoptimalkan proses administrasi dan operasional melalui sistem yang terintegrasi dan terstruktur.",
    Icon: Building2,
    color: "text-[#079B9B]",
  },
  {
    label: "Teknologi",
    description:
      "Menghadirkan platform digital yang aman, andal, dan adaptif terhadap kebutuhan fasilitas kesehatan.",
    Icon: Monitor,
    color: "text-[#0879BE]",
  },
];

const sloganElements: {
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "EXCELLENT",
    description: "Kualitas solusi, inovasi, dan layanan unggul.",
    Icon: Award,
  },
  {
    title: "MEDICAL",
    description: "Fokus pada kebutuhan teknologi dunia medis.",
    Icon: Stethoscope,
  },
  {
    title: "IT (INFORMATION TECHNOLOGY)",
    description: "Pemanfaatan teknologi informasi sebagai solusi.",
    Icon: Monitor,
  },
  {
    title: "PARTNER",
    description: "Kemitraan teknologi jangka panjang.",
    Icon: Handshake,
  },
];

const logoElements: {
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Medical Cross",
    description:
      "Bentuk dasar silang medis melambangkan dunia kesehatan, pelayanan, kepedulian, dan komitmen kami untuk mendukung kualitas layanan klinik.",
    Icon: Plus,
  },
  {
    title: "EKG / Detak Jantung",
    description:
      "Garis EKG menggambarkan kehidupan, dinamika pelayanan kesehatan yang terus berjalan, serta teknologi yang terhubung secara real-time dan berkelanjutan.",
    Icon: Activity,
  },
  {
    title: "Huruf T & M",
    description:
      "Garis EKG membentuk huruf T dan M sebagai identitas visual dari TARAMEDIC (TARA + MEDIC). Menegaskan bahwa logo ini unik dan merepresentasikan nama brand.",
    Icon: TmMonogramIcon,
  },
  {
    title: "Warna Biru",
    description:
      "Biru melambangkan kepercayaan, keamanan, kestabilan, profesionalitas, dan teknologi. Mencerminkan sistem yang aman, andal, dan dapat dipercaya oleh klinik.",
    Icon: Palette,
  },
];

function IdentitySectionLabel({ children }: { children: string }) {
  return (
    <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#0789AD]">
      {children}
    </p>
  );
}

function BrandIdentityAccordion({
  title,
  subtitle,
  testId,
  children,
}: {
  title: string;
  subtitle: string;
  testId: string;
  children: ReactNode;
}) {
  return (
    <div
      className="brand-identity-accordion mt-4 overflow-hidden rounded-xl border border-[#CBEAF1] bg-white"
      data-testid={testId}
    >
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="details" className="border-0">
          <AccordionTrigger
            className="gap-3 px-3.5 py-3.5 text-left text-[#123B5D] hover:no-underline focus-visible:relative focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01A5D0] [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-[#01A5D0]"
            data-testid={`${testId}-trigger`}
          >
            <span className="min-w-0">
              <span className="block text-[14px] font-semibold leading-snug text-[#123B5D]">
                {title}
              </span>
              <span className="mt-1 block text-[12px] font-normal leading-snug text-[#526A83]">
                {subtitle}
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent
            className="border-t border-[#E2EEF3] px-3.5 pb-3.5 pt-3"
            data-testid={`${testId}-content`}
          >
            {children}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

function LogoMeaningAccordion({
  title,
  description,
  Icon,
  index,
}: {
  title: string;
  description: string;
  Icon: LucideIcon;
  index: number;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentId = `logo-meaning-content-${useId()}`;
  const triggerId = `logo-meaning-trigger-${index + 1}`;

  return (
    <article
      data-about-reveal
      data-about-delay={index}
      data-testid={`card-logo-meaning-${index + 1}`}
      className="h-full min-h-[84px] overflow-hidden rounded-2xl border border-[#DCEAF1] bg-white shadow-[0_3px_14px_-12px_rgba(16,45,73,.28)]"
    >
      <button
        id={triggerId}
        type="button"
        aria-expanded={isExpanded}
        aria-controls={contentId}
        data-testid={`button-logo-meaning-${index + 1}`}
        onClick={() => setIsExpanded((open) => !open)}
        className="flex min-h-[84px] w-full items-center gap-2.5 px-3.5 py-3 text-left focus-visible:relative focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01A5D0]"
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#EAF8FC] text-[#01A5D0]">
          <Icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
        </span>
        <span className="min-w-0 flex-1 text-[13px] font-bold leading-snug tracking-[-.01em] text-[#0879BE]">
          {title}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#01A5D0] transition-transform duration-200 motion-reduce:transition-none ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        id={contentId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        data-state={isExpanded ? "open" : "closed"}
        data-testid={`panel-logo-meaning-${index + 1}`}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-in-out motion-reduce:transition-none ${
          isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="border-t border-[#E2EEF3] px-4 pb-4 pt-3 text-[12px] leading-[1.65] text-[#526A83]">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}

export function BrandIdentitySection() {
  return (
    <LocalizedTree>
      <section
        id="identitas-brand"
        className="scroll-mt-36 border-y border-[#E6F0F5] bg-[#F6FAFC] py-12 md:py-16"
        data-testid="section-brand-identity"
      >
        <div className="tm-container space-y-7 md:space-y-9">
          <header data-about-reveal>
            <SectionHead
              eyebrow="BRAND IDENTITY"
              title="Identitas Filosofi Nama & Logo"
              desc="Identitas TARAMEDIC mencerminkan pendekatan dalam menghubungkan teknologi dengan kebutuhan pengelolaan pelayanan kesehatan."
            />
            <span
              aria-hidden="true"
              className="mt-3 block h-[3px] w-10 rounded-full bg-[#01A5D0]"
            />
          </header>

          <div className="grid items-start gap-5 lg:grid-cols-[minmax(300px,.78fr)_minmax(0,1.22fr)]">
            <article
              data-about-reveal
              className="overflow-hidden rounded-[20px] border border-[#DCEAF1] bg-white shadow-[0_8px_24px_-20px_rgba(16,45,73,.35)]"
            >
              <div className="flex justify-center border-b border-[#DCEAF1] bg-[#F5FBFD] px-6 py-5">
                <img
                  src={img("logo-main-center.png")}
                  alt="Logo TARAMEDIC — Excellent Medical IT Partner"
                  width={1200}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-h-[150px] w-[70%] max-w-[220px] object-contain"
                />
              </div>
              <div className="p-4 sm:p-5">
                <IdentitySectionLabel>FILOSOFI NAMA</IdentitySectionLabel>
                <h3 className="mt-1 text-[22px] font-extrabold tracking-wide text-[#123B5D]">
                  <span className="text-[#0879BE]">TARA + MEDIC</span>
                  <span className="mx-2 text-[#102A43]">=</span>
                  TARAMEDIC
                </h3>
                <div className="mt-4 space-y-3">
                  <article className="rounded-2xl border border-[#E3EDF2] bg-[#F7FAFC] p-4">
                    <div className="flex items-center gap-2">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#EAF8FC] text-[#01A5D0]">
                        <Scale aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
                      </span>
                      <h4 className="text-[14px] font-bold text-[#0879BE]">TARA</h4>
                    </div>
                    <div className="mt-2 space-y-2 text-[13px] leading-[1.65] text-[#425B71]">
                      <p>
                        Dalam KBBI, “TARA” berarti sama tingkatnya, sepadan, atau seimbang.
                      </p>
                      <p>
                        Makna ini menjadi filosofi kami dalam menghadirkan keseimbangan melalui ekosistem teknologi informasi untuk mendukung pelayanan fasilitas kesehatan.
                      </p>
                    </div>
                  </article>
                  <article className="rounded-2xl border border-[#E3EDF2] bg-[#F7FAFC] p-4">
                    <div className="flex items-center gap-2">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#EAF8FC] text-[#01A5D0]">
                        <HeartPulse aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
                      </span>
                      <h4 className="text-[14px] font-bold text-[#0879BE]">MEDIC</h4>
                    </div>
                    <div className="mt-2 space-y-2 text-[13px] leading-[1.65] text-[#425B71]">
                      <p>
                        Berakar dari istilah medis yang melambangkan dunia kesehatan, pelayanan, dan kepedulian.
                      </p>
                      <p>
                        Kami memadukan teknologi informasi (IT) dengan kebutuhan medis untuk menciptakan solusi yang relevan, aman, dan bermanfaat.
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            </article>

            <article
              data-about-reveal
              data-about-delay="1"
              className="rounded-[20px] border border-[#DCEAF1] bg-[#EFF8FC] p-4 sm:p-6"
            >
              <IdentitySectionLabel>FILOSOFI EKOSISTEM</IdentitySectionLabel>
              <h3 className="mt-1 text-[21px] font-bold leading-tight text-[#123B5D] sm:text-[25px]">
                Menghubungkan Peran dalam Ekosistem Pelayanan Kesehatan
              </h3>
              <div className="mt-3 space-y-2 text-[14px] leading-[1.65] text-[#526A83]">
                <p>
                  Pelayanan kesehatan melibatkan berbagai pihak yang memiliki peran dan tanggung jawab saling berkaitan.
                </p>
                <p>
                  TARAMEDIC dikembangkan dengan pendekatan yang mempertimbangkan keterhubungan antara berbagai pihak tersebut melalui dukungan sistem informasi yang terstruktur.
                </p>
              </div>
              <BrandIdentityAccordion
                title="Peran dalam Ekosistem Pelayanan Kesehatan"
                subtitle="Empat elemen pendukung ekosistem TARAMEDIC."
                testId="brand-ecosystem-accordion"
              >
                <ul className="grid gap-2 sm:grid-cols-2">
                  {ecosystem.map(({ label, description, Icon, color }) => (
                    <li
                      key={label}
                      className="flex min-w-0 items-start gap-3 rounded-xl border border-[#D4E9EF] bg-white p-3"
                    >
                      <Icon
                        aria-hidden="true"
                        className={`mt-0.5 h-5 w-5 shrink-0 ${color}`}
                      />
                      <span className="min-w-0">
                        <span className="block text-[12px] font-bold leading-snug text-[#334E68]">
                          {label}
                        </span>
                        <span className="mt-1 block text-[11px] leading-[1.55] text-[#607080]">
                          {description}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </BrandIdentityAccordion>
              <section
                aria-labelledby="brand-slogan-title"
                className="mt-5 border-t border-[#D4E9EF] pt-5"
                data-testid="brand-slogan-content"
              >
                <IdentitySectionLabel>MAKNA SLOGAN</IdentitySectionLabel>
                <h4
                  id="brand-slogan-title"
                  className="mt-1 text-[20px] font-bold leading-tight text-[#123B5D] sm:text-[22px]"
                >
                  Excellent Medical IT Partner
                </h4>
                <p className="mt-1 text-[13px] font-semibold leading-relaxed text-[#0879BE] sm:text-[14px]">
                  Mitra Unggul Teknologi Informasi di Bidang Fasilitas Pelayanan Kesehatan
                </p>
                <p className="mt-2 text-[13px] leading-[1.65] text-[#526A83]">
                  Komitmen menghadirkan teknologi yang relevan, layanan berkualitas, serta kemitraan berkelanjutan dalam mendukung transformasi digital pelayanan kesehatan.
                </p>
                <BrandIdentityAccordion
                  title="Filosofi Excellent Medical IT Partner"
                  subtitle="Lihat makna setiap elemen identitas TARAMEDIC."
                  testId="brand-slogan-accordion"
                >
                  <ul className="grid grid-cols-1 gap-x-4 gap-y-3 min-[430px]:grid-cols-2">
                    {sloganElements.map(({ title, description, Icon }) => (
                      <li
                        key={title}
                        className="flex min-w-0 items-start gap-2.5 border-t border-[#DCEAF1] pt-3 first:border-t-0 first:pt-0"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#EAF8FC] text-[#01A5D0]">
                          <Icon aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.8} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-bold leading-snug text-[#123B5D]">
                            {title}
                          </span>
                          <span className="mt-1 block text-[12px] leading-[1.55] text-[#526A83]">
                            {description}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </BrandIdentityAccordion>
                <div
                  className="mt-4 flex items-start gap-3 rounded-xl border border-[#CBEAF1] bg-[#E8F8FC] px-3 py-3.5 sm:px-4"
                  data-testid="brand-after-sales-commitment"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-[#01A5D0]">
                    <Headphones aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] font-bold leading-snug text-[#123B5D]">
                      Komitmen Layanan Purnajual
                    </span>
                    <span className="mt-1 block text-[12px] leading-[1.6] text-[#526A83]">
                      Dukungan teknis berkelanjutan dengan standar waktu respons dan penyelesaian kendala sesuai Service Level Agreement (SLA).
                    </span>
                  </span>
                </div>
              </section>
            </article>
          </div>

          <div data-about-reveal>
            <IdentitySectionLabel>MAKNA LOGO</IdentitySectionLabel>
            <h3 className="mt-1 text-[21px] font-bold leading-tight text-[#123B5D] sm:text-[25px]">
              Simbol Identitas TARAMEDIC
            </h3>
            <div
              className="mx-auto mt-4 grid w-full max-w-[340px] items-start gap-3 sm:max-w-none sm:grid-cols-2 lg:max-w-[920px] lg:grid-cols-4"
              data-testid="list-logo-meaning-accordions"
            >
              {logoElements.map(({ title, description, Icon }, index) => (
                <LogoMeaningAccordion
                  key={title}
                  title={title}
                  description={description}
                  Icon={Icon}
                  index={index}
                />
              ))}
            </div>
          </div>

        </div>
      </section>
    </LocalizedTree>
  );
}
