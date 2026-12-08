import {
  Network,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { LocalizedTree } from "@/lib/i18n";

const commitments: {
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Pemantauan Perkembangan Regulasi",
    description:
      "Memperhatikan perubahan kebijakan dan ketentuan di sektor kesehatan sebagai salah satu acuan dalam pengembangan sistem.",
    Icon: Scale,
  },
  {
    title: "Penyesuaian dan Penyempurnaan Sistem",
    description:
      "Melakukan evaluasi dan pengembangan kapabilitas sistem berdasarkan kebutuhan serta ketentuan regulasi yang relevan.",
    Icon: SlidersHorizontal,
  },
  {
    title: "Penguatan Tata Kelola Informasi Kesehatan",
    description:
      "Memperhatikan aspek kerahasiaan, keamanan, pengendalian akses, dan pengelolaan rekam medis elektronik.",
    Icon: ShieldCheck,
  },
  {
    title: "Pengembangan Interoperabilitas",
    description:
      "Mendukung arah pengembangan sistem yang selaras dengan kebutuhan pertukaran informasi dalam ekosistem kesehatan digital.",
    Icon: Network,
  },
];

export function AboutCommitmentCards() {
  return (
    <LocalizedTree>
      <div className="mt-10" data-testid="about-commitment-cards">
        <h3 className="text-[18px] font-bold text-[#19354A]">
          Empat Komitmen Pengembangan
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map(({ title, description, Icon }) => (
            <li
              key={title}
              data-about-reveal
              className="rounded-[17px] border border-[#DCE9EE] bg-white p-4 shadow-[0_5px_18px_-15px_rgba(25,53,74,.35)] sm:p-5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E8F8FC] text-[#01A5D0]">
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <h4 className="mt-3 text-[14px] font-bold leading-snug text-[#19354A]">
                {title}
              </h4>
              <p className="mt-2 text-[12px] leading-[1.65] text-[#607080]">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </LocalizedTree>
  );
}
