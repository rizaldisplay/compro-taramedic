import { useState } from "react";
import { LocalizedTree } from "@/lib/i18n";
import {
  Activity,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Database,
  FileText,
  GitBranch,
  HeartPulse,
  Hospital,
  Hourglass,
  Info,
  Layers,
  Network,
  Settings,
  ShieldCheck,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

type CoverageItem = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
};

type Partner = {
  id: string;
  name: string;
  description: string;
  imageSrc: string;
  alt: string;
  icon: LucideIcon;
  coverageTitle: string;
  coverageItems: CoverageItem[];
  coverageNote?: string;
};

const PARTNERS: Partner[] = [
  {
    id: "kemenkes",
    name: "Kementerian Kesehatan RI",
    description: "Referensi kebijakan, regulasi, dan ekosistem kesehatan nasional.",
    imageSrc: "/img/partners/kemenkes.png",
    alt: "Logo Kementerian Kesehatan RI",
    icon: Layers,
    coverageTitle: "Cakupan Ekosistem Terkait",
    coverageItems: [
      { id: "siranap", name: "SIRANAP", description: "Sistem informasi ketersediaan tempat tidur rumah sakit.", icon: Hospital },
      { id: "sisrute", name: "SISRUTE", description: "Sistem informasi rujukan terintegrasi untuk mendukung koordinasi rujukan pasien.", icon: GitBranch },
    ],
    coverageNote: "Integrasi SIRANAP dan SISRUTE belum tersedia pada versi TARAMEDIC saat ini.",
  },
  {
    id: "bpjs",
    name: "BPJS Kesehatan",
    description: "Ekosistem pelayanan dan administrasi Jaminan Kesehatan Nasional (JKN).",
    imageSrc: "/img/partners/bpjs-kesehatan.png",
    alt: "Logo BPJS Kesehatan",
    icon: HeartPulse,
    coverageTitle: "Cakupan Layanan JKN",
    coverageItems: [
      { id: "vclaim", name: "VClaim", description: "Administrasi dan pelayanan klaim JKN.", icon: FileText },
      { id: "pcare", name: "P-Care", description: "Pelayanan kesehatan tingkat pertama.", icon: Stethoscope },
      { id: "mobile-jkn", name: "Antrean Mobile JKN", description: "Layanan antrean online peserta JKN.", icon: CalendarDays },
      { id: "aplicares", name: "Aplicares", description: "Informasi ketersediaan tempat tidur fasilitas kesehatan.", icon: Hospital },
    ],
  },
  {
    id: "satusehat",
    name: "SATUSEHAT Platform",
    description: "Standar interoperabilitas dan pertukaran data kesehatan nasional.",
    imageSrc: "/img/partners/satusehat.png",
    alt: "Logo SATUSEHAT Platform",
    icon: Network,
    coverageTitle: "Cakupan Interoperabilitas",
    coverageItems: [
      { id: "master-data", name: "Master Data Kesehatan", description: "Data pasien, tenaga kesehatan, fasilitas kesehatan, obat, dan tindakan medis.", icon: Database },
      { id: "visits-services", name: "Kunjungan dan Pelayanan", description: "Informasi kunjungan dan aktivitas pelayanan kesehatan.", icon: Activity },
      { id: "electronic-medical-record", name: "Rekam Medis Elektronik", description: "Informasi diagnosis, pemeriksaan, tindakan, dan pelayanan klinis.", icon: FileText },
      { id: "health-terminology", name: "Standar Terminologi Kesehatan", description: "Referensi kode dan istilah kesehatan, termasuk obat dan alat kesehatan.", icon: BookOpen },
    ],
    coverageNote: "Empat kelompok tersebut adalah penyederhanaan informasi untuk kebutuhan komunikasi website, bukan nomenklatur modul resmi SATUSEHAT.",
  },
];

function PartnerLogoPlaceholder({
  partnerName,
  imageSrc,
  alt,
  width,
  height,
}: {
  partnerName: string;
  imageSrc?: string;
  alt: string;
  width: number;
  height: number;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <LocalizedTree>
    <div
      aria-label={`Area logo ${partnerName}`}
      className={`tm-ecosystem-logo-area${imageSrc && !imageFailed ? " tm-ecosystem-logo-area-has-image" : ""}`}
      role="group"
      style={{ width, height }}
    >
      {imageSrc && !imageFailed ? (
        <img
          alt={alt}
          className="tm-ecosystem-logo-image"
          height={height}
          onError={() => setImageFailed(true)}
          src={imageSrc}
          width={width}
        />
      ) : (
        <span className="tm-ecosystem-placeholder-label">LOGO PLACEHOLDER</span>
      )}
    </div>
    </LocalizedTree>
  );
}

const DEVELOPMENT_STEPS: { number: string; title: string; text: string; icon: LucideIcon }[] = [
  { number: "01", title: "Persiapan Administrasi", text: "Persiapan administrasi dan perizinan.", icon: FileText },
  { number: "02", title: "Dokumentasi dan Persyaratan Teknis", text: "Penyiapan dokumentasi dan persyaratan teknis.", icon: Settings },
  { number: "03", title: "Pengembangan dan Pengujian Integrasi", text: "Pengembangan dan pengujian integrasi.", icon: Network },
];

function DevelopmentRoadmapPanel() {
  return (
    <LocalizedTree>
    <section className="tm-ecosystem-roadmap" aria-labelledby="healthcare-development-roadmap-title" data-testid="section-ecosystem-development-roadmap">
      <div className="tm-ecosystem-roadmap-art">
        <img
          src="/img/medical-cross-platform-official.png"
          alt="Ilustrasi tumpukan platform medis dengan simbol salib kesehatan."
          width={1278}
          height={1230}
          decoding="async"
        />
      </div>
      <div className="tm-ecosystem-roadmap-divider" aria-hidden="true" />
      <div className="tm-ecosystem-roadmap-content">
        <div className="tm-ecosystem-roadmap-header">
          <div className="tm-ecosystem-roadmap-title-group">
            <h3 id="healthcare-development-roadmap-title">Pengembangan Integrasi Eksternal</h3>
            <p>Kesiapan Integrasi</p>
          </div>
          <span className="tm-ecosystem-roadmap-badge"><Hourglass aria-hidden="true" />Tahap Persiapan</span>
        </div>
        <p className="tm-ecosystem-roadmap-description">
          Pengembangan konektivitas dengan layanan kesehatan nasional dilakukan secara bertahap melalui persiapan administrasi, pemenuhan persyaratan teknis, serta pengembangan integrasi sesuai ketentuan masing-masing penyedia layanan.
        </p>
        <ol className="tm-ecosystem-timeline" aria-label="Tahapan pengembangan integrasi eksternal">
          {DEVELOPMENT_STEPS.map(({ number, title, text, icon: StepIcon }, index) => (
            <li className="tm-ecosystem-timeline-item" key={number}>
              <article className="tm-ecosystem-timeline-card">
                <span className="tm-ecosystem-timeline-number">{number}</span>
                <span className="tm-ecosystem-timeline-divider" aria-hidden="true" />
                <div className="tm-ecosystem-timeline-content">
                  <StepIcon aria-hidden="true" />
                  <div>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </div>
                </div>
              </article>
              {index < DEVELOPMENT_STEPS.length - 1 && <span className="tm-ecosystem-timeline-connector" aria-hidden="true"><ArrowRight /></span>}
            </li>
          ))}
        </ol>
        <p className="tm-ecosystem-roadmap-disclaimer">
          <Info aria-hidden="true" />
          <span>Integrasi dengan platform eksternal belum tersedia pada versi ini. Informasi ini merupakan gambaran rencana pengembangan. Ketersediaan integrasi bergantung pada pemenuhan persyaratan serta persetujuan masing-masing penyedia layanan.</span>
        </p>
      </div>
    </section>
    </LocalizedTree>
  );
}

export function HealthcareDigitalEcosystem({ order }: { order: number }) {
  const [expandedPartners, setExpandedPartners] = useState<Record<string, boolean>>({});

  return (
    <LocalizedTree>
    <section
      aria-labelledby="healthcare-ecosystem-title"
      className="tm-ecosystem-section"
      data-testid="section-healthcare-digital-ecosystem"
      id="healthcare-digital-ecosystem"
      style={{ order }}
    >
      <style>{`
        .tm-ecosystem-section{--eco-cyan:#01A5D0;--eco-navy:#15324B;--eco-soft:#EAF8FC;--eco-bg:#F3FAFC;--eco-border:#DCEBF1;position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(180deg,#F3FAFC 0%,#fff 100%);padding:58px 0 64px;color:var(--eco-navy)}
        .tm-ecosystem-section:before{content:"";position:absolute;z-index:-1;top:-170px;right:-120px;width:430px;height:430px;border:1px solid rgba(1,165,208,.09);border-radius:50%;box-shadow:0 0 0 34px rgba(1,165,208,.025),0 0 0 78px rgba(1,165,208,.02)}
        .tm-ecosystem-inner{width:100%;max-width:1200px;margin:0 auto;padding:0 20px}
        .tm-ecosystem-hero{display:block}
        .tm-ecosystem-eyebrow{margin:0;color:var(--eco-cyan);font-size:11px;font-weight:700;letter-spacing:.16em;line-height:1.4}
        .tm-ecosystem-title{max-width:610px;margin:12px 0 0;color:var(--eco-navy);font-size:clamp(27px,3vw,38px);font-weight:700;line-height:1.15;letter-spacing:-.035em}
        .tm-ecosystem-description{max-width:610px;margin:17px 0 0;color:#526A83;font-size:14px;line-height:1.75}
        .tm-ecosystem-partners{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:16px;margin-top:42px}
        .tm-ecosystem-partner{display:flex;min-width:0;min-height:244px;flex-direction:column;padding:17px 18px;border:1px solid var(--eco-border);border-radius:17px;background:#fff;box-shadow:0 7px 20px -17px rgba(21,50,75,.34);transition:border-color 220ms ease,box-shadow 220ms ease}
        .tm-ecosystem-partner:hover{border-color:#9BD9E8;box-shadow:0 12px 24px -17px rgba(1,125,155,.28)}
        .tm-ecosystem-partner-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
        .tm-ecosystem-logo-area{box-sizing:border-box;display:grid;flex:0 0 auto;place-items:center;max-width:100%;border:1px dashed #C7DDE5;border-radius:9px;background:#FBFEFF}
        .tm-ecosystem-logo-area-has-image{border:0;border-radius:0;background:transparent}
        .tm-ecosystem-logo-image{max-width:100%;max-height:100%;object-fit:contain}
        .tm-ecosystem-placeholder-label{color:#8298A6;font-size:8px;font-weight:700;letter-spacing:.12em;text-align:center}
        .tm-ecosystem-partner-symbol{display:grid;width:36px;height:36px;flex:0 0 auto;place-items:center;border-radius:11px;background:#EAF8FC;color:#01A5D0;transition:transform 220ms ease,background-color 220ms ease}
        .tm-ecosystem-partner-symbol svg{width:19px;height:19px;stroke-width:1.7}
        .tm-ecosystem-partner:hover .tm-ecosystem-partner-symbol{transform:translateY(-2px);background:#DDF4FA}
        .tm-ecosystem-partner h3{margin:13px 0 0;color:#15324B;font-size:15px;font-weight:700;line-height:1.35}
        .tm-ecosystem-sub-label{display:block;margin-top:4px;color:#078FB4;font-size:10px;font-weight:600}
        .tm-ecosystem-partner p{margin:7px 0 0;color:#61798B;font-size:12px;line-height:1.55}
        .tm-ecosystem-partner .tm-ecosystem-partner-description{min-height:40px}
        .tm-ecosystem-coverage{margin-top:16px;border-top:1px solid #EAF1F5;padding-top:13px}
        .tm-ecosystem-coverage h4{margin:0;color:#536A7D;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
        .tm-ecosystem-coverage-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0 0;padding:0;list-style:none}
        .tm-ecosystem-coverage-item{display:grid;grid-template-columns:17px minmax(0,1fr);align-items:start;gap:6px;min-width:0;padding:8px;border:1px solid #E4F1F5;border-radius:10px;background:#F8FCFD}
        .tm-ecosystem-coverage-icon{display:grid;width:17px;height:17px;place-items:center;color:#078FB4}
        .tm-ecosystem-coverage-icon svg{width:15px;height:15px;stroke-width:1.8}
        .tm-ecosystem-coverage-item strong{display:block;color:#173A52;font-size:11px;line-height:1.3}
        .tm-ecosystem-partner .tm-ecosystem-coverage-item p{margin:3px 0 0;color:#60798B;font-size:11px;line-height:1.4}
        .tm-ecosystem-partner .tm-ecosystem-coverage-note{margin:10px 0 0;padding:8px 10px;border-left:2px solid #E6B653;border-radius:0 8px 8px 0;background:#FFF9EA;color:#6B5A39;font-size:11px;line-height:1.5}
        @media(max-width:900px){.tm-ecosystem-section{padding:48px 0 54px}.tm-ecosystem-inner{padding:0 28px}.tm-ecosystem-title{font-size:31px}.tm-ecosystem-partners{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:34px}.tm-ecosystem-partner{padding:14px}}
        @media(max-width:640px){.tm-ecosystem-section{padding:40px 0 44px}.tm-ecosystem-inner{padding:0 20px}.tm-ecosystem-title{max-width:520px;margin-top:10px;font-size:29px}.tm-ecosystem-description{margin-top:12px;font-size:13px;line-height:1.7}.tm-ecosystem-partners{grid-template-columns:minmax(0,1fr);gap:11px;margin-top:27px}.tm-ecosystem-partner{padding:15px 16px}.tm-ecosystem-partner-top{justify-content:flex-start}.tm-ecosystem-partner h3{margin-top:11px}}
        @media(prefers-reduced-motion:reduce){.tm-ecosystem-partner,.tm-ecosystem-partner-symbol{transition:none}}
        .tm-ecosystem-accordion{margin-top:auto;border-top:1px solid #EAF1F5;padding-top:12px}
        .tm-ecosystem-accordion-toggle{display:flex;width:100%;min-height:44px;align-items:center;justify-content:space-between;gap:12px;border:0;border-radius:9px;background:transparent;padding:9px 2px;color:#087F9F;font:600 12px/1.4 Roboto,Arial,sans-serif;text-align:left;cursor:pointer;transition:background-color 220ms ease,color 220ms ease}
        .tm-ecosystem-accordion-toggle:hover{background:#F0F9FC;color:#056C89}
        .tm-ecosystem-accordion-toggle:focus-visible{outline:3px solid rgba(1,165,208,.35);outline-offset:2px}
        .tm-ecosystem-accordion-toggle svg{width:17px;height:17px;flex:0 0 auto;transition:transform 280ms ease}
        .tm-ecosystem-accordion-toggle[aria-expanded="true"] svg{transform:rotate(180deg)}
        .tm-ecosystem-accordion-panel{display:grid;grid-template-rows:0fr;margin-top:0;opacity:0;transition:grid-template-rows 280ms ease,margin-top 280ms ease,opacity 280ms ease}
        .tm-ecosystem-accordion-panel.is-open{grid-template-rows:1fr;margin-top:10px;opacity:1}
        .tm-ecosystem-accordion-panel-inner{min-height:0;overflow:hidden}
        .tm-ecosystem-accordion-panel-content{border:1px solid #DCEBF1;border-radius:12px;background:#F0F9FC;padding:13px}
        .tm-ecosystem-coverage{margin:0;border:0;padding:0}
        .tm-ecosystem-coverage h4{font-size:11px;letter-spacing:.04em;text-transform:none}
        .tm-ecosystem-coverage-grid{gap:8px}
        .tm-ecosystem-coverage-item{background:#fff}
        .tm-ecosystem-roadmap{display:grid;grid-template-columns:156px 1px minmax(0,1fr);align-items:stretch;gap:24px;margin-top:22px;padding:26px 30px;border:1px solid #A9E3EF;border-radius:20px;background:#fff;box-shadow:0 8px 24px -21px rgba(21,50,75,.45)}
        .tm-ecosystem-roadmap-art{display:grid;min-width:0;place-items:center}
        .tm-ecosystem-roadmap-art img{display:block;width:min(100%,156px);height:auto;object-fit:contain}
        .tm-ecosystem-roadmap-divider{width:1px;background:#D3EBF0}
        .tm-ecosystem-roadmap-content{min-width:0}
        .tm-ecosystem-roadmap-header{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
        .tm-ecosystem-roadmap-title-group{min-width:0}
        .tm-ecosystem-roadmap-title-group h3{margin:0;color:#19354A;font-size:21px;font-weight:700;line-height:1.25;letter-spacing:-.02em;white-space:nowrap}
        .tm-ecosystem-roadmap-title-group p{margin:4px 0 0;color:#496477;font-size:12px;line-height:1.4}
        .tm-ecosystem-roadmap-badge{display:inline-flex;flex:0 0 auto;align-items:center;gap:6px;margin-top:1px;padding:7px 11px;border:1px solid #F0D58F;border-radius:999px;background:#FFF7E5;color:#855D17;font-size:11px;font-weight:700;white-space:nowrap}
        .tm-ecosystem-roadmap-badge svg{width:14px;height:14px;color:#B17B1F}
        .tm-ecosystem-roadmap-description{margin:11px 0 0;color:#425E72;font-size:13px;line-height:1.55}
        .tm-ecosystem-timeline{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;margin:15px 0 0;padding:0;list-style:none}
        .tm-ecosystem-timeline-item{position:relative;min-width:0}
        .tm-ecosystem-timeline-card{display:grid;grid-template-columns:36px 1px minmax(0,1fr);min-height:78px;align-items:center;gap:11px;padding:12px;border:1px solid rgba(1,165,208,.2);border-radius:15px;background:#F0F9FC}
        .tm-ecosystem-timeline-number{color:#01A5D0;font-size:24px;font-weight:700;line-height:1}
        .tm-ecosystem-timeline-divider{width:1px;height:44px;background:#B7DDE7}
        .tm-ecosystem-timeline-content{display:grid;grid-template-columns:21px minmax(0,1fr);align-items:start;gap:9px;min-width:0}
        .tm-ecosystem-timeline-content>svg{width:20px;height:20px;margin-top:1px;color:#0798BD;stroke-width:1.8}
        .tm-ecosystem-timeline-content h4{margin:0;color:#19354A;font-size:12px;font-weight:700;line-height:1.35}
        .tm-ecosystem-timeline-content p{margin:4px 0 0;color:#536D80;font-size:11px;line-height:1.4}
        .tm-ecosystem-timeline-connector{position:absolute;top:50%;right:-19px;z-index:1;display:grid;width:16px;height:16px;place-items:center;transform:translateY(-50%);color:#078FB4}
        .tm-ecosystem-timeline-connector svg{width:16px;height:16px;stroke-width:2}
        .tm-ecosystem-roadmap-disclaimer{display:grid;grid-template-columns:18px minmax(0,1fr);align-items:start;gap:10px;margin:14px 0 0;border:1px solid #F0D58F;border-left:4px solid #D79A22;border-radius:11px;padding:12px 14px;background:#FFF8E7;color:#6B5632;box-shadow:0 4px 12px rgba(133,93,23,.07);font-size:11px;line-height:1.55}
        .tm-ecosystem-roadmap-disclaimer svg{width:16px;height:16px;margin-top:1px;color:#B17B1F}
        @media(max-width:900px){.tm-ecosystem-roadmap{grid-template-columns:104px 1px minmax(0,1fr);gap:16px;padding:20px}.tm-ecosystem-roadmap-art img{width:min(100%,120px)}.tm-ecosystem-roadmap-title-group h3{font-size:18px}.tm-ecosystem-roadmap-header{gap:10px}.tm-ecosystem-roadmap-badge{padding:6px 8px;font-size:10px}.tm-ecosystem-timeline{gap:16px}.tm-ecosystem-timeline-card{grid-template-columns:29px 1px minmax(0,1fr);min-height:110px;gap:8px;padding:9px}.tm-ecosystem-timeline-number{font-size:21px}.tm-ecosystem-timeline-content{grid-template-columns:18px minmax(0,1fr);gap:7px}.tm-ecosystem-timeline-content>svg{width:18px;height:18px}.tm-ecosystem-timeline-content h4{font-size:11px}.tm-ecosystem-timeline-content p{font-size:10px}.tm-ecosystem-timeline-connector{right:-15px;width:14px;height:14px}.tm-ecosystem-timeline-connector svg{width:14px;height:14px}}
        @media(max-width:640px){.tm-ecosystem-coverage-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.tm-ecosystem-accordion-panel-content{padding:11px}.tm-ecosystem-roadmap{grid-template-columns:minmax(0,1fr);gap:14px;margin-top:18px;padding:18px}.tm-ecosystem-roadmap-art{min-height:104px}.tm-ecosystem-roadmap-art img{width:min(100%,150px)}.tm-ecosystem-roadmap-divider{width:100%;height:1px}.tm-ecosystem-roadmap-header{flex-wrap:wrap}.tm-ecosystem-roadmap-title-group{flex:1 1 100%}.tm-ecosystem-roadmap-title-group h3{font-size:18px;white-space:normal}.tm-ecosystem-roadmap-badge{margin-left:auto}.tm-ecosystem-roadmap-description{margin-top:10px;font-size:12px}.tm-ecosystem-timeline{grid-template-columns:minmax(0,1fr);gap:20px;margin-top:13px}.tm-ecosystem-timeline-card{grid-template-columns:36px 1px minmax(0,1fr);min-height:78px;padding:12px}.tm-ecosystem-timeline-number{font-size:23px}.tm-ecosystem-timeline-content{grid-template-columns:21px minmax(0,1fr);gap:9px}.tm-ecosystem-timeline-content>svg{width:20px;height:20px}.tm-ecosystem-timeline-content h4{font-size:12px}.tm-ecosystem-timeline-content p{font-size:11px}.tm-ecosystem-timeline-connector{top:auto;right:50%;bottom:-18px;transform:translateX(50%) rotate(90deg)}.tm-ecosystem-roadmap-disclaimer{margin-top:13px;font-size:10.5px}}
        @media(prefers-reduced-motion:reduce){.tm-ecosystem-accordion-toggle,.tm-ecosystem-accordion-toggle svg,.tm-ecosystem-accordion-panel{transition:none}}
      `}</style>
      <div className="tm-ecosystem-inner">
        <div className="tm-ecosystem-hero">
          <div>
            <p className="tm-ecosystem-eyebrow" data-testid="text-ecosystem-eyebrow">HEALTHCARE DIGITAL ECOSYSTEM</p>
            <h2 className="tm-ecosystem-title" id="healthcare-ecosystem-title">
              Transformasi Kesehatan Digital Indonesia
            </h2>
            <p className="tm-ecosystem-description" data-testid="text-healthcare-ecosystem-description">
              Pengembangan TARAMEDIC mempertimbangkan standar, regulasi, dan kebijakan kesehatan nasional sebagai acuan pengembangan sistem informasi.
            </p>
          </div>
        </div>

        <div className="tm-ecosystem-partners">
          {PARTNERS.map((partner, index) => {
            const Icon = partner.icon;
            const isExpanded = expandedPartners[partner.id] ?? false;
            const toggleId = `coverage-toggle-${partner.id}`;
            const panelId = `coverage-panel-${partner.id}`;

            return (
              <article
                className="tm-ecosystem-partner"
                data-testid={`card-ecosystem-partner-${index + 1}`}
                key={partner.name}
              >
                <div className="tm-ecosystem-partner-top">
                  <PartnerLogoPlaceholder
                    alt={partner.alt}
                    height={58}
                    imageSrc={partner.imageSrc}
                    partnerName={partner.name}
                    width={148}
                  />
                  <span className="tm-ecosystem-partner-symbol" aria-hidden="true"><Icon /></span>
                </div>
                <h3>{partner.name}</h3>
                <p className="tm-ecosystem-partner-description">{partner.description}</p>
                <div className="tm-ecosystem-accordion">
                  <button
                    aria-label={`Lihat Cakupan Integrasi ${partner.name}`}
                    aria-controls={panelId}
                    aria-expanded={isExpanded}
                    className="tm-ecosystem-accordion-toggle"
                    data-testid={`button-toggle-coverage-${partner.id}`}
                    id={toggleId}
                    onClick={() => setExpandedPartners((current) => ({ ...current, [partner.id]: !current[partner.id] }))}
                    type="button"
                  >
                    <span>Lihat Cakupan Integrasi</span>
                    <ChevronDown aria-hidden="true" />
                  </button>
                  <div
                    aria-hidden={!isExpanded}
                    aria-labelledby={toggleId}
                    className={`tm-ecosystem-accordion-panel${isExpanded ? " is-open" : ""}`}
                    data-state={isExpanded ? "open" : "closed"}
                    id={panelId}
                    role="region"
                  >
                    <div className="tm-ecosystem-accordion-panel-inner">
                      <div className="tm-ecosystem-accordion-panel-content">
                        <div className="tm-ecosystem-coverage">
                          <h4>{partner.coverageTitle}</h4>
                          <ul className="tm-ecosystem-coverage-grid">
                            {partner.coverageItems.map(({ id, name, description, icon: CoverageIcon }) => (
                              <li className="tm-ecosystem-coverage-item" data-testid={`item-coverage-${id}`} key={id}>
                                <span aria-hidden="true" className="tm-ecosystem-coverage-icon"><CoverageIcon /></span>
                                <div>
                                  <strong>{name}</strong>
                                  <p>{description}</p>
                                </div>
                              </li>
                            ))}
                          </ul>
                          {partner.coverageNote && <p className="tm-ecosystem-coverage-note">{partner.coverageNote}</p>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <DevelopmentRoadmapPanel />
      </div>
    </section>
    </LocalizedTree>
  );
}
