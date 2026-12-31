export interface SocialLink {
  id: "tiktok" | "instagram" | "linkedin" | "github";
  label: string;
  href: string;
  enabled: boolean;
}

export interface ServiceFormat {
  number: string;
  id: string;
  title: string;
  shortTitle: string;
  duration: string;
  description: string;
  bestFor: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  STUDIO_NAME: "Strata Labs",
  FOUNDER_NAME: "Thoriq",
  FOUNDER_ROLE: "Financial & AI Systems Builder",
  LOCATION: "Malang & Jawa Timur",
  HANDLE: "@stratalabs.id",
  TAGLINE:
    "Sistem bisnis, dashboard profit, dan AI custom dengan kepemilikan penuh tanpa biaya langganan.",
  AVAILABILITY_TEXT: "Slot Proyek Tersedia",
  /**
   * Ganti dengan nomor WhatsApp bisnis Anda dalam format internasional tanpa '+' atau spasi.
   * Contoh: "6281234567890"
   */
  WHATSAPP_NUMBER: "628XXXXXXXXXX",
  /**
   * Taruh foto editorial Anda di `public/images/founder.jpg`.
   * Jika file belum tersedia, komponen otomatis menampilkan monogram "SL" yang rapi.
   */
  FOUNDER_IMAGE: "/images/founder.jpg",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@stratalabs.id",
    enabled: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/stratalabs.id",
    enabled: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    enabled: false,
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com",
    enabled: false,
  },
];

export const SERVICE_FORMATS: ServiceFormat[] = [
  {
    number: "01",
    id: "dashboard-profit",
    title: "Dashboard Profit & Laporan Otomatis",
    shortTitle: "Dashboard Profit",
    duration: "Est. 1–2 minggu",
    description:
      "Pantau HPP 3 pilar SAK EMKM, simulasi promo aplikasi delivery, margin bersih, & rekap penjualan otomatis tanpa hitung manual di banyak file spreadsheet.",
    bestFor: "UMKM F&B, retail, & bisnis yang ingin menutup kebocoran margin.",
  },
  {
    number: "02",
    id: "kasir-pos-menu",
    title: "Sistem Kasir POS & Menu Digital Custom",
    shortTitle: "Kasir POS & Menu AI",
    duration: "Est. 2–3 minggu",
    description:
      "Untuk kafe, restoran, & retail yang ingin transaksi realtime, QRIS dinamis, dan laporan laba rugi otomatis tanpa biaya langganan per outlet.",
    bestFor: "Kafe, resto, cloud kitchen, & bisnis F&B 1–5 cabang.",
  },
  {
    number: "03",
    id: "web-app-operasional",
    title: "Web App Operasional Bisnis",
    shortTitle: "Web App Operasional",
    duration: "Est. 2–4 minggu",
    description:
      "Sistem pencatatan order, manajemen stok bahan baku, portal klien, atau CRM ringan yang dirancang mengikuti SOP unik usaha Anda.",
    bestFor: "Katering corporate, distributor, klinik, jasa B2B, & perusahaan menengah.",
  },
  {
    number: "04",
    id: "automasi-ai-agent",
    title: "Automasi & AI Agent Bisnis",
    shortTitle: "Automasi & AI Agent",
    duration: "Custom Scope",
    description:
      "AI Sales & CS Agent 24/7, Automated Content Factory (Reels/Carousel), asisten menu AI, dan ringkasan eksekutif harian berbasis data resmi bisnis Anda.",
    bestFor:
      "Owner yang ingin sistem pemasaran & layanan pelanggan berjalan otomatis 24/7 berbasis data.",
  },
];

export const BRIEF_FORMAT_OPTIONS = [
  "Dashboard Profit & Laporan Otomatis",
  "Sistem Kasir POS & Menu Digital Custom",
  "Web App Operasional Bisnis",
  "Automasi & AI Agent Bisnis",
  "Belum Yakin / Konsultasi Dulu",
] as const;

export const BUDGET_OPTIONS = [
  "< Rp 3 Juta",
  "Rp 3 – 5 Juta",
  "Rp 5 – 15 Juta",
  "> Rp 15 Juta / Custom",
] as const;

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Kirim Brief & Diskusi 15 Menit",
    description:
      "Ceritakan kendala operasional, kebocoran margin, atau alur kerja yang ingin dirapikan via WhatsApp atau pertemuan singkat (online / tatap muka area Malang).",
  },
  {
    number: "02",
    title: "Rancangan & Estimasi Transparan",
    description:
      "Anda menerima blueprint fitur, tampilan awal, jadwal pengerjaan, dan rincian biaya beli putus yang jelas sejak awal tanpa biaya tersembunyi.",
  },
  {
    number: "03",
    title: "Pengembangan & Uji Coba Live",
    description:
      "Sistem dibangun secara modular dengan akses link staging yang bisa langsung dicoba di HP dan desktop bersama tim Anda.",
  },
  {
    number: "04",
    title: "Serah Terima Aset & Panduan Tim",
    description:
      "Deploy ke database privat milik Anda, penyerahan kode & dokumentasi, plus sesi panduan agar kasir dan admin langsung lancar menggunakannya.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Apakah benar skema beli putus tanpa biaya langganan bulanan?",
    answer:
      "Benar, ada 0% biaya lisensi atau sewa software ke Strata Labs. Anda cukup membayar satu kali untuk pengembangan sistem, lalu seluruh kode serta database menjadi aset bisnis Anda. Untuk operasional UMKM standar (ribuan transaksi/bulan), sistem dapat berjalan di tier cloud gratis atau hemat atas akun privat Anda sendiri. Anda hanya menanggung biaya domain custom tahunan (~Rp 200rb/tahun) atau kuota API AI langsung ke penyedia jika pemakaian skala besar.",
  },
  {
    question: "Apa bedanya sistem Strata Labs dengan aplikasi kasir langganan seperti Majoo atau Moka?",
    answer:
      "Aplikasi kasir SaaS umumnya menagih Rp 249rb–Rp 999rb per outlet setiap bulan selamanya (bisa mencapai Rp 6–24 juta / outlet dalam 2 tahun tanpa hak milik) dan fiturnya kaku mengikuti template vendor. Di Strata Labs, sistem mengikuti SOP usaha Anda, sudah terintegrasi logika HPP 3 pilar SAK EMKM, pajak PB1, dan AI Copilot, serta cukup dibayar sekali.",
  },
  {
    question: "Berapa lama waktu pengerjaan hingga sistem siap dipakai?",
    answer:
      "Karena Strata Labs sudah memiliki arsitektur inti yang teruji pada 4 sistem produksi nyata, durasi pengembangan jauh lebih cepat dibanding software house tradisional: 1–2 minggu untuk Dashboard Profit & Laporan, dan 2–3 minggu untuk ekosistem Kasir POS + Menu Digital Custom.",
  },
  {
    question: "Apakah fitur dan laporan bisa disesuaikan dengan SOP usaha saya?",
    answer:
      "Bisa 100%. Sebelum mulai membangun, kita akan memetakan alur transaksi, pembagian peran staf (Owner, Admin, Kasir/Dapur), format struk printer thermal, hingga struktur laporan laba rugi yang paling mudah Anda baca setiap hari.",
  },
  {
    question: "Bagaimana garansi perbaikan bug dan dukungan setelah serah terima?",
    answer:
      "Setiap proyek mencakup garansi perbaikan bug teknis pasca-rilis serta panduan penggunaan untuk tim Anda. Jika di kemudian hari bisnis Anda membuka cabang baru atau ingin menambah modul fitur, kita tinggal kembangkan di atas fondasi aset yang sudah Anda miliki.",
  },
];
