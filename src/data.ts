import { ProgramItem, GalleryItem, FAQItem, TestimonialItem, SPMBStep, AgendaItem } from './types';
import { siteConfig } from './data/siteConfig';
import mplsOpeningImg from './assets/images/mpls_opening_ceremony_1796176375669.jpg';
import harlahTorchImg from './assets/images/harlah_torch_parade_1796176375872.jpg';

export const SCHOOL_NAME = siteConfig.namaSekolah;
export const SCHOOL_TAGLINE = siteConfig.tagline;
export const SCHOOL_SUBTITLE = siteConfig.subjudulHero;

export const PROGRAMS: ProgramItem[] = [
  {
    id: "prog-1",
    title: "Belajar Sambil Bermain", // PLACEHOLDER: ganti dengan data asli
    description: "Metode belajar interaktif dengan alat peraga edukatif untuk melatih motorik, kognitif, dan kreativitas anak secara natural.",
    detailText: "Mengadopsi pendekatan bermain terarah (guided play) dan pembelajaran berbasis proyek sederhana. Anak-anak diajak mengeksplorasi matematika awal, pengenalan huruf, sains sederhana, dan seni kriya lewat permainan menyenangkan yang menstimulus rasa ingin tahu mereka.",
    iconName: "Sparkles"
  },
  {
    id: "prog-2",
    title: "Pembiasaan Adab & Doa Harian", // PLACEHOLDER: ganti dengan data asli
    description: "Penanaman akhlak mulia sejak dini melalui pembiasaan doa harian, hafalan surat pendek, serta cinta tanah air.",
    detailText: "Fokus pada pembentukan karakter Islami Aswaja (Ahlussunnah wal Jama'ah). Program harian meliputi shalat dhuha berjamaah, hafalan juz amma (surat-surat pendek), doa harian, pembacaan shalawat nahdliyah, serta penanaman adab kesopanan menghormati orang tua dan menyayangi sesama.",
    iconName: "HeartHandshake"
  },
  {
    id: "prog-3",
    title: "Guru Berpengalaman & Penyayang", // PLACEHOLDER: ganti dengan data asli
    description: "Dididik oleh staf pengajar lulusan S1 PAUD yang penyabar, kreatif, dan berdedikasi tinggi terhadap perkembangan anak.",
    detailText: "Semua pendidik kami memiliki kualifikasi akademik yang relevan dan rutin mengikuti pelatihan metode pengajaran anak usia dini terkini. Kami mengedepankan pendekatan kasih sayang (parenting asuh) agar anak merasa aman dan dicintai selama proses belajar.",
    iconName: "Users"
  },
  {
    id: "prog-4",
    title: "Lingkungan Aman & Nyaman", // PLACEHOLDER: ganti dengan data asli
    description: "Ruang kelas yang ber-AC, taman bermain luar ruangan yang aman, serta pemantauan area demi keamanan optimal.",
    detailText: "Fasilitas kami dirancang ramah anak dengan sudut-sudut tumpul, ruang kelas bersih dan terang, aneka permainan luar ruangan (playground) bersertifikat aman, ruang laktasi, musholla anak, serta sistem keamanan terpantau yang memastikan kenyamanan belajar setiap hari.",
    iconName: "ShieldCheck"
  }
];

export const CORE_VALUES = [
  {
    title: "Tawasuth (Moderat)",
    description: "Membentuk pribadi anak yang seimbang, toleran, dan menghargai perbedaan di lingkungannya."
  },
  {
    title: "Tawazun (Harmonis)",
    description: "Penyelarasan perkembangan fisik, mental, kecerdasan intelektual, serta kecerdasan emosional spiritual anak."
  },
  {
    title: "I'tidal (Tegak Adil)",
    description: "Menanamkan rasa kebenaran, kejujuran, disiplin, dan tanggung jawab sejak usia keemasan."
  },
  {
    title: "Tasamuh (Toleran)",
    description: "Pembelajaran bersosialisasi yang rukun, saling menghargai teman, dan tidak membeda-bedakan latar belakang."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Upacara Pembukaan MPLS",
    category: "mpls",
    imageUrl: mplsOpeningImg
  },
  {
    id: "gal-2",
    title: "Eksplorasi Sains Air & Minyak",
    category: "kegiatan_harian",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-3",
    title: "Mewarnai Bersama & Pentas Seni",
    category: "acara_tahunan",
    imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-4",
    title: "Senam Ceria Pagi Hari",
    category: "kegiatan_harian",
    imageUrl: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "gal-5",
    title: "Pawai Obor Keliling Harlah",
    category: "acara_tahunan",
    imageUrl: harlahTorchImg
  },
  {
    id: "gal-6",
    title: "Hari Pertama Masuk Kelas MPLS",
    category: "mpls",
    imageUrl: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800"
  }
];

export const SPMB_STEPS: SPMBStep[] = [
  {
    step: 1,
    title: "Pengisian Formulir",
    description: `Mengisi formulir pendaftaran secara online di situs ini atau datang langsung ke sekretariat ${siteConfig.namaSekolah}.`
  },
  {
    step: 2,
    title: "Verifikasi Berkas",
    description: "Melengkapi dokumen pendukung: fotokopi Akta Kelahiran anak, Kartu Keluarga, pas foto 3x4 (2 lembar), dan fotokopi KTP orang tua." // PLACEHOLDER: ganti dengan data asli
  },
  {
    step: 3,
    title: "Observasi & Wawancara",
    description: "Pertemuan ramah-tamah guru dengan calon anak didik untuk observasi tumbuh kembang awal, serta wawancara singkat dengan orang tua."
  },
  {
    step: 4,
    title: "Pengumuman & Daftar Ulang",
    description: "Pengumuman hasil observasi dikirim via WhatsApp/Email, dilanjutkan proses administrasi daftar ulang dan pengukuran seragam."
  }
];

export const SPMB_SCHEDULE = [
  {
    title: "Gelombang I (Reguler)",
    period: "1 Maret - 30 April 2027" // PLACEHOLDER: ganti dengan data asli
  },
  {
    title: "Gelombang II (Bila Kuota Tersedia)",
    period: "1 Mei - 30 Juni 2027" // PLACEHOLDER: ganti dengan data asli
  },
  {
    title: "Wawancara & Observasi Anak",
    period: "Setiap hari Sabtu (Pukul 08.00 - 11.00 WIB)" // PLACEHOLDER: ganti dengan data asli
  },
  {
    title: "Masa Pengenalan Lingkungan Sekolah (MPLS)",
    period: "12 Juli 2027" // PLACEHOLDER: ganti dengan data asli
  }
];

export const SHOW_TUITION_FEE = false; // ubah ke true untuk menampilkan rincian biaya

export const TUITION_FEE_INFO = {
  title: "Biaya Pendidikan TA 2027/2028", // PLACEHOLDER: ganti dengan data asli
  subtitle: "Rincian biaya pendidikan awal yang transparan untuk menunjang kenyamanan belajar putra-putri tercinta.",
  items: [
    { label: "Biaya Pendaftaran (Formulir & Map)", amount: "Rp 150.000" }, // PLACEHOLDER: ganti dengan data asli
    { label: "Uang Pangkal / Sarana Pembelajaran", amount: "Rp 1.500.000" }, // PLACEHOLDER: ganti dengan data asli
    { label: "Buku Kegiatan & Modul Belajar (1 Thn)", amount: "Rp 450.000" }, // PLACEHOLDER: ganti dengan data asli
    { label: "Paket Seragam Sekolah (4 Setel)", amount: "Rp 600.000" }, // PLACEHOLDER: ganti dengan data asli
    { label: "Syahriah / SPP Bulanan", amount: "Rp 200.000 / bln", highlight: true }, // PLACEHOLDER: ganti dengan data asli
  ],
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Ibu Siti Aminah, S.Pd.", // PLACEHOLDER: ganti dengan data asli
    role: "Wali Murid Ananda Fatih (Kelompok B)", // PLACEHOLDER: ganti dengan data asli
    text: "Alhamdulillah, perkembangan anak saya luar biasa sejak sekolah di sini. Di rumah, dia jadi rajin shalat, suka bershalawat sendiri, dan adab bicaranya sangat santun. Guru-gurunya sangat telaten dan penuh kasih sayang.", // PLACEHOLDER: ganti dengan data asli
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: "test-2",
    name: "Bapak H. Ahmad Fauzi", // PLACEHOLDER: ganti dengan data asli
    role: "Wali Murid Ananda Aisyah (Kelompok A)", // PLACEHOLDER: ganti dengan data asli
    text: "Kami sangat terkesan dengan penggabungan kurikulum bermain nasional dan nilai-nilai keagamaan Ahlussunnah wal Jama'ah. Anak kami tidak hanya aktif secara motorik tapi juga sudah hafal 10 surat pendek di semester pertama.", // PLACEHOLDER: ganti dengan data asli
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: "test-3",
    name: "Ibu Lailatul Fitriyah", // PLACEHOLDER: ganti dengan data asli
    role: "Orang Tua Alumni (Lulus 2026)", // PLACEHOLDER: ganti dengan data asli
    text: `${siteConfig.namaSekolah} adalah pilihan terbaik. Saat anak saya masuk SD/MI, dia sudah sangat mandiri, siap beradaptasi secara sosial, dan memiliki fondasi karakter moral Islami yang kuat. Terima kasih banyak para ustadzah!`, // PLACEHOLDER: ganti dengan data asli
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: `Berapa usia minimal anak untuk mendaftar di ${siteConfig.namaSekolah}?`,
    answer: "Untuk Kelompok A berusia minimal 4 tahun, dan Kelompok B berusia minimal 5 tahun terhitung per Juli tahun ajaran berjalan." // PLACEHOLDER: ganti dengan data asli
  },
  {
    id: "faq-2",
    question: "Bagaimana pembagian hari dan jam operasional kegiatan belajar mengajar?",
    answer: `Pembelajaran berlangsung sesuai jadwal operasional sekolah (${siteConfig.jamOperasional}). Informasi detail jadwal kegiatan Kelompok A dan Kelompok B dapat dikonfirmasikan kepada admin sekolah.` // PLACEHOLDER: ganti dengan data asli
  },
  {
    id: "faq-3",
    question: "Apakah anak diajarkan membaca dan menulis (Calistung)?",
    answer: "Ya, namun disesuaikan dengan tahap tumbuh kembang anak. Calistung diajarkan secara integratif melalui permainan balok huruf, kartu bergambar, bernyanyi, dan motorik halus (mewarnai/menulis pasir), bukan dengan metode dril yang membebani mental anak."
  },
  {
    id: "faq-4",
    question: "Apa saja kegiatan keagamaan Aswaja/NU yang dibiasakan kepada anak didik?",
    answer: "Kegiatan rutin kami meliputi shalat dhuha berjamaah di musholla sekolah, pembacaan shalawat nahdliyah dan thibil qulub, pengenalan kisah keteladanan para Nabi dan Wali Songo, serta pembiasaan bersalaman takzim kepada bapak/ibu guru." // PLACEHOLDER: ganti dengan data asli
  },
  {
    id: "faq-5",
    question: "Bagaimana rincian biaya pendaftaran dan apakah bisa diangsur?",
    answer: "Biaya pendaftaran awal meliputi uang pangkal/yayasan, seragam (4 set), modul pembelajaran 1 tahun, dan asuransi sekolah. Rincian biaya transparan kami jelaskan di bagian SPMB sekolah. Kami juga menyediakan kebijakan subsidi silang dan opsi angsuran bagi keluarga yang berhak." // PLACEHOLDER: ganti dengan data asli
  }
];

export const AGENDA_KEGIATAN: AgendaItem[] = [
  {
    id: "ag-1",
    title: "Peringatan Hari Lahir (Harlah) NU", // PLACEHOLDER: ganti dengan data asli
    date: "31 Januari 2027", // PLACEHOLDER: ganti dengan data asli
    time: "08.00 - 11.00 WIB", // PLACEHOLDER: ganti dengan data asli
    location: `Aula Serbaguna ${siteConfig.namaSekolah}` // PLACEHOLDER: ganti dengan data asli
  },
  {
    id: "ag-2",
    title: "Manasik Haji Cilik Se-Kabupaten", // PLACEHOLDER: ganti dengan data asli
    date: "14 Februari 2027", // PLACEHOLDER: ganti dengan data asli
    time: "07.30 - selesai", // PLACEHOLDER: ganti dengan data asli
    location: "Alun-Alun Kadipaten" // PLACEHOLDER: ganti dengan data asli
  },
  {
    id: "ag-3",
    title: "Panggung Gembira Akhir Tahun & Khatmil Qur'an", // PLACEHOLDER: ganti dengan data asli
    date: "18 Juni 2027", // PLACEHOLDER: ganti dengan data asli
    time: "08.00 - selesai", // PLACEHOLDER: ganti dengan data asli
    location: `Halaman Utama ${siteConfig.namaSekolah}` // PLACEHOLDER: ganti dengan data asli
  }
];
