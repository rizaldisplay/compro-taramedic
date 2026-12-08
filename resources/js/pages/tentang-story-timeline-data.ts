import {
  Handshake,
  Lightbulb,
  MonitorSmartphone,
  PauseCircle,
  RefreshCw,
  Rocket,
  type LucideIcon,
} from "lucide-react";

export const plannedRelease = {
  productName: "TARAMEDIC",
  version: "V1.0.0",
};

export type StoryMilestone = {
  number: string;
  period: string;
  title: string;
  summary: string;
  paragraphs: string[];
  Icon: LucideIcon;
};

export const storyMilestones: StoryMilestone[] = [
  {
    number: "01",
    period: "2019",
    title: "Sebuah Gagasan Dimulai",
    summary:
      "Berawal dari persoalan nyata di lapangan, sebuah gagasan teknologi mulai dikembangkan.",
    paragraphs: [
      "Perjalanan dimulai pada 2019 ketika persoalan di lapangan mendorong lahirnya sebuah gagasan teknologi. Gagasan tersebut kemudian dikembangkan melalui proses perancangan dan pengembangan produk.",
    ],
    Icon: Lightbulb,
  },
  {
    number: "02",
    period: "2022–2023",
    title: "Mengembangkan dan Belajar",
    summary:
      "Produk berkembang melalui proses pengembangan dan perubahan identitas.",
    paragraphs: [
      "Dalam prosesnya, produk mengalami beberapa fase pengembangan dan perubahan identitas. Setiap fase memberikan pengalaman baru dalam memahami kebutuhan pengguna serta tantangan implementasi teknologi.",
    ],
    Icon: MonitorSmartphone,
  },
  {
    number: "03",
    period: "2023–2026",
    title: "Belajar dari Keterbatasan",
    summary:
      "Sebuah fase jeda dan pembelajaran yang membentuk pemahaman lebih matang dalam membangun teknologi.",
    paragraphs: [
      "Perjalanan kemudian memasuki fase jeda. Pengalaman tersebut memberikan pemahaman bahwa membangun teknologi membutuhkan lebih dari sekadar kemampuan teknis, tetapi juga sumber daya manusia, pengalaman, kepercayaan, relasi, dan ekosistem pendukung.",
      "Jeda menjadi bagian dari proses pembelajaran yang membentuk cara pandang dalam mengembangkan sebuah produk.",
    ],
    Icon: PauseCircle,
  },
  {
    number: "04",
    period: "Mei 2026",
    title: "Menemukan Kembali Momentum",
    summary:
      "Kebutuhan lapangan membuka perspektif baru untuk melanjutkan perjalanan.",
    paragraphs: [
      "Seiring waktu, kebutuhan terhadap solusi teknologi terus berkembang. Pemahaman terhadap pasar, kedekatan dengan pengguna, dan kolaborasi menjadi fondasi untuk melanjutkan perjalanan.",
      "Pemahaman tersebut membuka momentum baru untuk menyempurnakan produk dan membangun fondasi pengembangan yang lebih matang.",
    ],
    Icon: RefreshCw,
  },
  {
    number: "05",
    period: "Agustus 2026",
    title: "Memasuki Babak Baru",
    summary:
      "Perjalanan berlanjut dengan fondasi, arah, dan pemahaman yang lebih matang.",
    paragraphs: [
      "Pada Agustus 2026, perjalanan kembali dilanjutkan dengan semangat membangun dan mengembangkan produk.",
      "Pengalaman sebelumnya menjadi bekal untuk memperkuat fondasi, membangun kepercayaan, meningkatkan kolaborasi, dan mempersiapkan TARAMEDIC agar dapat berkembang lebih jauh.",
    ],
    Icon: Handshake,
  },
  {
    number: "06",
    period: "1 Januari 2027",
    title: "Menjadi Karya",
    summary: `Perjalanan panjang sejak 2019 direncanakan mencapai babak baru pada 1 Januari 2027 melalui peluncuran perdana TARAMEDIC ${plannedRelease.version}, sebagai solusi digital untuk mendukung pengelolaan pelayanan dan operasional klinik.`,
    paragraphs: [
      `Perjalanan panjang yang dimulai sejak 2019 direncanakan memasuki babak baru pada 1 Januari 2027 melalui peluncuran perdana TARAMEDIC ${plannedRelease.version}.`,
      "Versi pertama TARAMEDIC menjadi wujud dari proses pengembangan, pembelajaran, dan penyempurnaan berkelanjutan dalam menghadirkan solusi digital untuk mendukung pengelolaan pelayanan, administrasi, dan operasional klinik.",
      "Peluncuran ini menandai dimulainya perjalanan TARAMEDIC sebagai produk teknologi kesehatan yang terus dikembangkan untuk menjawab kebutuhan fasilitas pelayanan kesehatan.",
    ],
    Icon: Rocket,
  },
];
