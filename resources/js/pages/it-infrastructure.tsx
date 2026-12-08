import {
  ArrowDown,
  ArrowRight,
  Building2,
  Cable,
  Camera,
  Check,
  GraduationCap,
  Hospital,
  Network,
  PhoneCall,
  Server,
  ShieldCheck,
  Wifi,
  Wrench,
} from "lucide-react";
import { LocalizedLink, useLocale } from "@/lib/i18n";
import { PublicLayout } from "@/components/site/layout";

type Service = {
  title: string;
  description: string;
  scope: string[];
  Icon: typeof Network;
};

const services: Service[] = [
  {
    title: "NETWORK INFRASTRUCTURE",
    description: "Perencanaan, instalasi, dan konfigurasi jaringan komputer untuk mendukung konektivitas serta komunikasi data.",
    scope: ["Router & Network Switch Installation", "MikroTik Configuration", "Cisco Networking", "Routing & Switching", "Firewall Configuration", "Network Management", "Bandwidth Management"],
    Icon: Network,
  },
  {
    title: "SERVER INFRASTRUCTURE",
    description: "Penyediaan dan konfigurasi infrastruktur server untuk mendukung pengelolaan sistem, aplikasi, serta penyimpanan data.",
    scope: ["Physical Server Installation", "Windows Server Installation", "Linux Server Installation", "VMware Configuration", "Proxmox Virtualization", "NAS / Storage Configuration", "Server Backup & Management"],
    Icon: Server,
  },
  {
    title: "STRUCTURED CABLING",
    description: "Pembangunan infrastruktur perkabelan terstruktur untuk mendukung jaringan komunikasi dan transmisi data.",
    scope: ["LAN / UTP Cabling Installation", "Fiber Optic Installation", "Patch Panel Installation", "Network Rack Installation", "Cable Termination", "Cable Labeling", "Cable Management"],
    Icon: Cable,
  },
  {
    title: "WIRELESS NETWORKING",
    description: "Penyediaan dan konfigurasi jaringan nirkabel untuk kebutuhan konektivitas di lingkungan perkantoran dan fasilitas kesehatan.",
    scope: ["Wi-Fi Installation", "Access Point Installation", "Wireless Controller Configuration", "Guest Wi-Fi Configuration", "Wireless Network Management", "Wi-Fi Coverage Optimization"],
    Icon: Wifi,
  },
  {
    title: "SECURITY & SURVEILLANCE",
    description: "Instalasi sistem pengawasan serta konfigurasi keamanan untuk mendukung perlindungan infrastruktur dan lingkungan operasional.",
    scope: ["CCTV Installation", "IP Camera Configuration", "DVR / NVR Installation", "Remote Surveillance", "Network Security", "Firewall Security Configuration"],
    Icon: Camera,
  },
  {
    title: "TELECOMMUNICATION SYSTEM",
    description: "Penyediaan dan konfigurasi infrastruktur komunikasi internal untuk mendukung kebutuhan komunikasi organisasi dan perkantoran.",
    scope: ["PABX Installation", "IP-PBX Configuration", "IP Phone Installation", "Office Telephone System", "Extension Configuration", "Internal Communication Network"],
    Icon: PhoneCall,
  },
  {
    title: "IT MAINTENANCE & SUPPORT",
    description: "Pemeliharaan, pemeriksaan, dan dukungan teknis untuk menjaga stabilitas serta kinerja infrastruktur teknologi informasi.",
    scope: ["Network Troubleshooting", "Infrastructure Maintenance", "Network Assessment", "Network Performance Optimization", "IT Technical Support", "Infrastructure Relocation"],
    Icon: Wrench,
  },
];

const technologyGroups = [
  { title: "NETWORK & CONNECTIVITY", brands: ["MikroTik", "Cisco", "Ubiquiti"] },
  { title: "SERVER & COMPUTING", brands: ["Dell Technologies", "HPE", "Lenovo"] },
  { title: "VIRTUALIZATION", brands: ["VMware", "Proxmox"] },
  { title: "SECURITY & SURVEILLANCE", brands: ["Hikvision", "Dahua"] },
];

const workflow = [
  ["Consultation & Requirement", "Identifikasi kebutuhan teknologi, ruang lingkup pekerjaan, dan target implementasi.", "Identify technology needs, project scope, and implementation objectives."],
  ["Site Survey & Assessment", "Pemeriksaan kondisi lokasi, infrastruktur eksisting, dan kebutuhan perangkat.", "Review site conditions, existing infrastructure, and equipment requirements."],
  ["Solution Design & Planning", "Penyusunan desain teknis, topologi jaringan, spesifikasi perangkat, dan rencana implementasi.", "Prepare technical designs, network topology, equipment specifications, and an implementation plan."],
  ["Installation & Configuration", "Pelaksanaan instalasi perangkat, penarikan kabel, konfigurasi jaringan, dan integrasi sistem.", "Install equipment, deploy cabling, configure networks, and integrate systems."],
  ["Testing & Commissioning", "Pengujian konektivitas, fungsi perangkat, stabilitas jaringan, serta dokumentasi hasil pekerjaan.", "Test connectivity, device functionality, and network stability, then document the results."],
  ["Maintenance & Support", "Pemeliharaan berkala, troubleshooting, dan dukungan teknis berdasarkan ruang lingkup kontrak.", "Provide scheduled maintenance, troubleshooting, and technical support within the agreed scope."],
];

const sectors = [
  { title: "Healthcare Facilities", Icon: Hospital },
  { title: "Corporate Offices", Icon: Building2 },
  { title: "Commercial Buildings", Icon: Building2 },
  { title: "Educational Institutions", Icon: GraduationCap },
  { title: "Business Organizations", Icon: Network },
];

function InfrastructureIllustration({ en }: { en: boolean }) {
  return (
    <figure className="relative mx-auto w-full max-w-[580px]" aria-label={en ? "Professional server rack and network equipment illustration" : "Ilustrasi rack server dan perangkat jaringan profesional"}>
      <div className="absolute inset-x-8 bottom-5 h-16 rounded-full bg-[#85C7D6]/20 blur-2xl" />
      <svg viewBox="0 0 620 430" role="img" aria-label={en ? "Server rack, switch, router, patch panel and structured cabling" : "Rack server, switch, router, patch panel, dan structured cabling"} className="relative z-10 w-full">
        <defs>
          <linearGradient id="infra-bg" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#EAF8FB"/><stop offset="1" stopColor="#D5EDF3"/></linearGradient>
          <linearGradient id="infra-metal" x1="0" x2="1"><stop stopColor="#244B63"/><stop offset="1" stopColor="#102F49"/></linearGradient>
          <filter id="infra-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#153F57" floodOpacity=".13"/></filter>
        </defs>
        <rect x="14" y="10" width="592" height="390" rx="26" fill="url(#infra-bg)"/>
        <circle cx="530" cy="81" r="70" fill="#CBEAF1" opacity=".7"/>
        <path d="M49 348h520" stroke="#AACDD7" strokeWidth="3"/>
        <path d="M117 51h206v278H117z" rx="12" fill="url(#infra-metal)" filter="url(#infra-shadow)"/>
        <rect x="130" y="65" width="180" height="48" rx="5" fill="#F4FAFB"/>
        <rect x="130" y="122" width="180" height="48" rx="5" fill="#E9F4F6"/>
        <rect x="130" y="179" width="180" height="48" rx="5" fill="#F4FAFB"/>
        <rect x="130" y="236" width="180" height="48" rx="5" fill="#E9F4F6"/>
        <path d="M143 78h89v21h-89zM143 135h89v21h-89zM143 192h89v21h-89zM143 249h89v21h-89z" fill="#AEC6D0"/>
        <path d="M246 78h18v21h-18zm0 57h18v21h-18zm0 57h18v21h-18zm0 57h18v21h-18z" fill="#7E9DAA"/>
        <circle cx="289" cy="88" r="4" fill="#01A5D0"/><circle cx="289" cy="145" r="4" fill="#56B99A"/><circle cx="289" cy="202" r="4" fill="#01A5D0"/><circle cx="289" cy="259" r="4" fill="#E4B667"/>
        <path d="M343 121h197v52H343z" fill="#F8FCFD" stroke="#9FC6D2" strokeWidth="3" filter="url(#infra-shadow)"/>
        <path d="M355 136h11v20h-11zm19 0h11v20h-11zm19 0h11v20h-11zm19 0h11v20h-11zm19 0h11v20h-11zm19 0h11v20h-11zm19 0h11v20h-11zm19 0h11v20h-11z" fill="#1689A6"/>
        <path d="M350 198h169v33H350z" fill="#17425A" filter="url(#infra-shadow)"/>
        <circle cx="366" cy="215" r="3" fill="#59C6A7"/><circle cx="380" cy="215" r="3" fill="#59C6A7"/>
        <path d="M394 210h23v10h-23zM424 210h23v10h-23zM454 210h23v10h-23z" fill="#7FA5B4"/>
        <path d="M356 260h187v38H356z" fill="#F5FAFB" stroke="#B8D4DC" strokeWidth="2"/>
        <path d="M368 270h9v17h-9zm17 0h9v17h-9zm17 0h9v17h-9zm17 0h9v17h-9zm17 0h9v17h-9zm17 0h9v17h-9zm17 0h9v17h-9zm17 0h9v17h-9z" fill="#839EAA"/>
        <path d="M343 145c-55 1-28 89-73 88m230-71c55 10 18 88 47 96M404 174c-13 34 52 36 65 86" fill="none" stroke="#01A5D0" strokeWidth="3" strokeDasharray="7 7"/>
        <path d="M385 298v38m107-38v38m-123 0h139" stroke="#84A9B6" strokeWidth="4" strokeLinecap="round"/>
        <rect x="67" y="317" width="490" height="24" rx="6" fill="#B8D6DF" opacity=".7"/>
        <path d="M431 74h60v18h-60z" fill="#F8FCFD" stroke="#9FC6D2" strokeWidth="2"/>
        <path d="M443 83h8m8 0h8m8 0h8" stroke="#078FB4" strokeWidth="3" strokeLinecap="round"/>
        <path d="M455 91v18m-34 0h68" stroke="#8DB3C0" strokeWidth="2"/>
      </svg>
    </figure>
  );
}

export default function ItInfrastructurePage() {
  const en = useLocale() === "en";
  const serviceDescription = en
    ? "Information technology infrastructure solutions—from planning and installation to configuration and maintenance of network, server, and communications systems—to support business and healthcare operations."
    : "Solusi infrastruktur teknologi informasi mulai dari perencanaan, instalasi, konfigurasi, hingga pemeliharaan sistem jaringan, server, dan perangkat komunikasi untuk mendukung kebutuhan operasional bisnis dan fasilitas kesehatan.";
  return (
    <PublicLayout
      title="TARAMEDIC IT Infrastructure"
      description={en ? "Integrated network, server and technology infrastructure solutions for healthcare facilities, offices and organizations." : serviceDescription}
      skipAutoTranslation
    >
      <section className="tm-hero-bg relative overflow-hidden border-b border-[#DCEAF1]">
        <div aria-hidden="true" className="tm-dots absolute right-[8%] top-14 h-28 w-36" />
        <div className="tm-container relative grid items-center gap-9 py-12 sm:py-16 lg:min-h-[590px] lg:grid-cols-[.96fr_1.04fr] lg:gap-8 lg:py-16">
          <div className="relative z-10">
            <p className="tm-eyebrow">{en ? "IT INFRASTRUCTURE SERVICES" : "IT INFRASTRUCTURE SERVICES"}</p>
            <h1 className="mt-4 max-w-[660px] text-[34px] font-bold leading-[1.1] tracking-[-.035em] text-[#19354A] sm:text-[44px] lg:text-[50px]" data-testid="text-page-title">
              Integrated Network, Server & Technology Infrastructure Solutions
            </h1>
            <p className="mt-5 max-w-[590px] text-[15px] leading-7 text-[#4A6178] sm:text-base">{serviceDescription}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <LocalizedLink href="/hubungi-kami" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#01A5D0] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#078FB4]" data-testid="link-consult-infrastructure">
                {en ? "Discuss Your Requirements" : "Konsultasikan Kebutuhan"} <ArrowRight className="h-4 w-4" />
              </LocalizedLink>
              <a href="#services" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#B9DCE8] bg-white/80 px-5 py-3 text-sm font-bold text-[#19354A] transition-colors hover:bg-white" data-testid="link-explore-services">
                {en ? "Explore Services" : "Jelajahi Layanan"} <ArrowDown className="h-4 w-4 text-[#078FB4]" />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#D5E8EF] pt-5 text-[12px] font-semibold text-[#344F66]">
              {(en ? ["Network & connectivity", "Compute & storage", "Communications"] : ["Jaringan & konektivitas", "Komputasi & penyimpanan", "Komunikasi"]).map((label) => (
                <span key={label} className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#078FB4]" />{label}</span>
              ))}
            </div>
          </div>
          <div className="relative min-w-0"><InfrastructureIllustration en={en} /></div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="tm-container">
          <div className="max-w-2xl">
            <p className="tm-eyebrow">{en ? "WHAT WE DO" : "CAKUPAN LAYANAN"}</p>
            <h2 className="mt-3 text-[30px] font-bold leading-tight tracking-[-.03em] text-[#19354A] sm:text-[38px]">{en ? "Information Technology Infrastructure Solutions" : "Solusi Infrastruktur Teknologi Informasi"}</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#526A83]">{en ? "Integrated services for planning, building, configuring, and maintaining information technology infrastructure." : "Layanan terpadu untuk perencanaan, pembangunan, konfigurasi, serta pemeliharaan infrastruktur teknologi informasi."}</p>
          </div>
          <div className="mt-10 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map(({ title, description, scope, Icon }, index) => (
              <article key={title} className={`flex h-full flex-col rounded-[18px] border border-[#D6EAF1] bg-[#FBFDFE] p-5 shadow-[0_10px_28px_-24px_rgba(16,45,73,.42)] sm:p-6 ${index === 6 ? "xl:col-start-2" : ""}`} data-testid={`card-service-${index + 1}`}>
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[#CDEAF3] bg-[#EFF9FB] text-[#078FB4]"><Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} /></span>
                  <span className="font-mono text-[12px] font-semibold tracking-[.12em] text-[#7CA3B1]">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-[17px] font-bold leading-snug tracking-[-.02em] text-[#19354A]">{title}</h3>
                <p className="mt-2 min-h-[66px] text-[13px] leading-[1.65] text-[#526A83]">{en ? [
                  "Plan, install, and configure computer networks to support connectivity and data communications.",
                  "Provide and configure server infrastructure for systems, applications, and data storage.",
                  "Build structured cabling infrastructure for communications networks and data transmission.",
                  "Provide and configure wireless connectivity for offices and healthcare facilities.",
                  "Install surveillance systems and configure security to support infrastructure and operational environments.",
                  "Provide and configure internal communications infrastructure for organizations and offices.",
                  "Maintain, inspect, and provide technical support to sustain infrastructure stability and performance.",
                ][index] : description}</p>
                <div className="mt-5 border-t border-[#E3EEF3] pt-4">
                  <p className="mb-3 text-[10px] font-bold tracking-[.14em] text-[#078FB4]">{en ? "SCOPE" : "CAKUPAN"}</p>
                  <ul className="space-y-2.5">
                    {scope.map((item) => <li key={item} className="flex items-start gap-2 text-[12px] leading-5 text-[#405B70]"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#01A5D0]" />{item}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#DCEAF1] bg-[#F1F8FB] py-16 sm:py-20">
        <div className="tm-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="tm-eyebrow">{en ? "TECHNOLOGY ECOSYSTEM" : "EKOSISTEM TEKNOLOGI"}</p>
            <h2 className="mt-3 text-[30px] font-bold tracking-[-.03em] text-[#19354A] sm:text-[38px]">Technology Ecosystem</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#526A83]">{en ? "Technology from a range of platforms and equipment manufacturers to meet network, server, and communications infrastructure needs." : "Dukungan teknologi dari berbagai platform dan produsen perangkat untuk memenuhi kebutuhan infrastruktur jaringan, server, dan komunikasi."}</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {technologyGroups.map((group, index) => (
              <article key={group.title} className="rounded-2xl border border-[#D6EAF1] bg-white p-5 sm:p-6">
                <p className="font-mono text-[10px] font-bold tracking-[.14em] text-[#078FB4]">0{index + 1} / {group.title}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.brands.map((brand) => <li key={brand} className="rounded-md border border-[#D9E8ED] bg-[#F8FBFC] px-3 py-2 text-[13px] font-semibold text-[#28485E]">{brand}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-5 max-w-3xl text-center text-[12px] leading-5 text-[#6B8292]">{en ? "Technology platforms and manufacturers shown as supported options. This does not imply an authorized partnership, certification, or reseller status." : "Platform teknologi dan produsen ditampilkan sebagai opsi yang dapat didukung. Hal ini tidak menyatakan status kemitraan resmi, sertifikasi, atau reseller."}</p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="tm-container">
          <div className="max-w-2xl">
            <p className="tm-eyebrow">{en ? "A CLEAR, STRUCTURED APPROACH" : "TAHAPAN TERUKUR"}</p>
            <h2 className="mt-3 text-[30px] font-bold leading-tight tracking-[-.03em] text-[#19354A] sm:text-[38px]">{en ? "Infrastructure Implementation Process" : "Proses Implementasi Infrastruktur"}</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#526A83]">{en ? "Every project follows structured stages to align requirements, infrastructure readiness, and implementation outcomes." : "Setiap pekerjaan dilaksanakan melalui tahapan terstruktur untuk memastikan kesesuaian kebutuhan, kesiapan infrastruktur, dan hasil implementasi."}</p>
          </div>
          <ol className="relative mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {workflow.map(([title, idDescription, enDescription], index) => (
              <li key={title} className="relative border-l-2 border-[#CDEAF3] pl-5 sm:pl-6">
                <span className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-[3px] border-white bg-[#01A5D0] ring-1 ring-[#9BD8E5]" />
                <p className="font-mono text-[11px] font-bold tracking-[.16em] text-[#078FB4]">STEP 0{index + 1}</p>
                <h3 className="mt-2 text-[16px] font-bold leading-snug text-[#19354A]">{title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-[#526A83]">{en ? enDescription : idDescription}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-[#DCEAF1] bg-[#F1F8FB] py-16 sm:py-20">
        <div className="tm-container grid gap-9 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div>
            <p className="tm-eyebrow">{en ? "INDUSTRIES" : "SEKTOR LAYANAN"}</p>
            <h2 className="mt-3 text-[30px] font-bold leading-tight tracking-[-.03em] text-[#19354A] sm:text-[38px]">{en ? "Solutions for Different Sectors" : "Solusi untuk Berbagai Sektor"}</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#526A83]">{en ? "Information technology infrastructure solutions can be adapted to the operational needs of different industries." : "Solusi infrastruktur teknologi informasi yang dapat disesuaikan dengan kebutuhan operasional berbagai sektor industri."}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {sectors.map(({ title, Icon }) => (
              <li key={title} className="flex min-h-[74px] items-center gap-4 rounded-xl border border-[#D6EAF1] bg-white px-4 py-3 text-[14px] font-semibold text-[#28485E]">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#EFF9FB] text-[#078FB4]"><Icon className="h-5 w-5" /></span>{title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#123A55] py-16 text-white sm:py-20">
        <div aria-hidden="true" className="absolute -right-28 -top-40 h-[420px] w-[420px] rounded-full border border-white/10 shadow-[0_0_0_32px_rgba(255,255,255,.035),0_0_0_76px_rgba(255,255,255,.025)]" />
        <div className="tm-container relative z-10 flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[.17em] text-[#8DDCEC]">{en ? "LET'S PLAN THE RIGHT FOUNDATION" : "MULAI DARI KEBUTUHAN OPERASIONAL"}</p>
            <h2 className="mt-3 text-[30px] font-bold leading-tight tracking-[-.03em] sm:text-[38px]">{en ? "Build Reliable, Integrated IT Infrastructure" : "Bangun Infrastruktur IT yang Andal dan Terintegrasi"}</h2>
            <p className="mt-4 max-w-2xl text-[14px] leading-7 text-white/75">{en ? "Discuss your network, server, and information technology infrastructure needs to support your organization’s operations." : "Diskusikan kebutuhan jaringan, server, serta infrastruktur teknologi informasi untuk mendukung operasional organisasi."}</p>
          </div>
          <LocalizedLink href="/hubungi-kami" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#01A5D0] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#078FB4]" data-testid="link-final-consult-infrastructure">
            {en ? "Discuss Your Requirements" : "Konsultasikan Kebutuhan"} <ArrowRight className="h-4 w-4" />
          </LocalizedLink>
        </div>
      </section>
    </PublicLayout>
  );
}
