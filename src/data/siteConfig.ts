export const siteConfig = {
  // Data Sekolah Siap Pakai
  namaSekolah: "RA Muslimat NU Kadipaten",
  singkatan: "RA Muslimat NU Kadipaten",
  tagline: "Membentuk Generasi Cerdas, Kreatif & Berakhlak Mulia", // PLACEHOLDER: ganti dengan data asli
  subjudulHero:
    "Pendidikan Anak Usia Dini (Raudlatul Athfal) yang mengintegrasikan Kurikulum Merdeka dengan pembiasaan adab Islami dan nilai-nilai luhur Ahlussunnah wal Jama'ah An-Nahdliyah (NU).", // PLACEHOLDER: ganti dengan data asli
  deskripsiMeta:
    "Website resmi RA Muslimat NU Kadipaten, lembaga pendidikan anak usia dini bernuansa Islami Nahdlatul Ulama (NU) yang ceria, ramah anak, serta profesional.",

  // Kontak & Media Sosial
  whatsapp: "6285826263468",
  whatsappDisplay: "+62 858-2626-3468",
  adminKontak: "Ustadzah Sri Ranti", // PLACEHOLDER: ganti dengan data asli
  facebook: "https://www.facebook.com/ramuslimatnu.kadipaten",
  instagram: "", // PLACEHOLDER: ganti dengan data asli
  youtube: "", // PLACEHOLDER: ganti dengan data asli

  // Peta Lokasi Siap Pakai
  mapsLink: "https://maps.app.goo.gl/2jze4LhvwXi7xekV9",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.7226372880364!2d109.60120607577234!3d-6.923722067770529!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7027c305bdb197%3A0xc8a957cdc5d869a2!2sRA%20Muslimat%20NU%20Kadipaten!5e0!3m2!1sen!2sid!4v1796269388105!5m2!1sen!2sid",

  // Data Pengganti Sementara
  alamat: "Jl. Raya Kadipaten No. 12, Kadipaten, Jawa Tengah", // PLACEHOLDER: ganti dengan data asli
  telepon: "(0285) 441-2345", // PLACEHOLDER: ganti dengan data asli
  email: "info@ramuslimatnukadipaten.sch.id", // PLACEHOLDER: ganti dengan data asli
  jamOperasional: "Senin - Sabtu, 07.30 - 11.00 WIB", // PLACEHOLDER: ganti dengan data asli
  afiliasi: "Yayasan Ma'arif NU", // PLACEHOLDER: ganti dengan data asli

  // Jenjang Pendaftaran RA
  jenjang: ["Kelompok A", "Kelompok B"] as const,

  // Trust Badges & Akreditasi
  akreditasi: {
    nilai: "A", // PLACEHOLDER: ganti dengan data asli
    label: "Akreditasi BAN-PAUD", // PLACEHOLDER: ganti dengan data asli
  },
  guruTersertifikasi: {
    nilai: "100%", // PLACEHOLDER: ganti dengan data asli
    label: "Guru Tersertifikasi", // PLACEHOLDER: ganti dengan data asli
  },
  rasioGuruAnak: {
    nilai: "1:10", // PLACEHOLDER: ganti dengan data asli
    label: "Rasio Guru & Anak Didik", // PLACEHOLDER: ganti dengan data asli
  },
  tahunAjaranPendaftaran: "TA 2027/2028 Dibuka!", // PLACEHOLDER: ganti dengan data asli

  // Statistik Sekolah
  statistik: [
    {
      id: 1,
      value: "75+", // PLACEHOLDER: ganti dengan data asli
      label: "Anak Didik Terdaftar", // PLACEHOLDER: ganti dengan data asli
    },
    {
      id: 2,
      value: "12 Tahun", // PLACEHOLDER: ganti dengan data asli
      label: "Pengalaman Sejak 2014", // PLACEHOLDER: ganti dengan data asli
    },
    {
      id: 3,
      value: "8 Orang", // PLACEHOLDER: ganti dengan data asli
      label: "Tenaga Pengajar S1 PAUD", // PLACEHOLDER: ganti dengan data asli
    },
    {
      id: 4,
      value: "98%", // PLACEHOLDER: ganti dengan data asli
      label: "Tingkat Kepuasan Wali Murid", // PLACEHOLDER: ganti dengan data asli
    },
  ],

  // Sambutan Kepala RA
  kepalaSekolah: {
    nama: "Sri Ranti",
    jabatan: "Kepala RA Muslimat NU Kadipaten",
    foto: "/images/kepsek.jpg",
    sambutan: [
      "Assalamu'alaikum Warahmatullahi Wabarakatuh. Puji syukur ke hadirat Allah Subhanahu wa Ta'ala atas segala limpahan rahmat dan karunia-Nya. Selamat datang di website resmi RA Muslimat NU Kadipaten sebagai jendela informasi dan silaturahmi bagi keluarga besar madrasah serta masyarakat.",
      "Masa anak usia dini adalah masa yang penuh keajaiban untuk menyemai kebaikan. Kami mengajak Bapak dan Ibu orang tua untuk berjalan beriringan dan bermitra erat bersama para pendidik dalam menumbuhkan akhlak mulia, kemandirian, serta keceriaan belajar anak-anak tercinta melalui lingkungan yang hangat, aman, dan penuh kasih sayang.",
      "Semoga Allah Subhanahu wa Ta'ala senantiasa membimbing langkah kita dalam mendidik generasi yang saleh, salehah, cerdas, dan berbakti kepada agama, orang tua, serta bangsa. Terima kasih atas kepercayaan yang telah diberikan kepada kami. Wassalamu'alaikum Warahmatullahi Wabarakatuh.",
    ], // PLACEHOLDER: sambutan sementara, ganti dengan teks asli kepala sekolah
  },
};

export function getWhatsappUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
