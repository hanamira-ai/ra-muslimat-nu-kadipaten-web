# RA Muslimat NU Kadipaten

Website resmi profil madrasah dan Sistem Penerimaan Murid Baru (SPMB) online untuk **RA Muslimat NU Kadipaten**, lembaga pendidikan anak usia dini (Raudlatul Athfal) bernuansa Islami Ahlussunnah wal Jama'ah An-Nahdliyah (NU) yang ceria, ramah anak, dan profesional.

## Fitur Utama

- **Beranda (Hero)**: Pengenalan singkat sekolah, lencana akreditasi, rasio guru dan anak didik, lapisan dekorasi SVG ramah anak (`HeroDecor`), serta tombol navigasi cepat ke pendaftaran dan program belajar.
- **Sambutan Kepala RA**: Pesan pembuka dan ajakan kemitraan orang tua bersama Kepala RA Muslimat NU Kadipaten.
- **Profil, Visi, Misi & Nilai Luhur**: Penjabaran karakter Aswaja (*Tawasuth*, *Tawazun*, *I'tidal*, dan *Tasamuh*).
- **Keunggulan & Statistik**: Informasi capaian madrasah, tenaga pendidik tersertifikasi, dan fasilitas ramah anak.
- **Program Belajar**: Rincian program unggulan mulai dari belajar sambil bermain hingga pembiasaan adab dan doa harian.
- **Guru & Tenaga Pendidik**: Kartu profil Kepala RA dan daftar pendidik serta tenaga kependidikan.
- **SPMB Online**: Alur pendaftaran anak didik baru untuk jenjang **Kelompok A** dan **Kelompok B**, informasi jadwal & rincian biaya, serta formulir pendaftaran interaktif yang terhubung ke WhatsApp.
- **Galeri Kegiatan Anak Didik**: Dokumentasi foto kegiatan dengan filter kategori (*Semua*, *Kegiatan Harian*, *MPLS*, *Acara Tahunan*) dan modal pratinjau (*lightbox*).
- **Testimoni & FAQ**: Ulasan wali murid serta daftar pertanyaan yang sering diajukan.
- **Kontak, Peta & WhatsApp Terintegrasi**: Alamat, jam operasional, agenda kegiatan, tautan Google Maps, peta tersemat, dan tombol pintas konsultasi melalui WhatsApp.

## Teknologi yang Digunakan

- [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) (animasi antarmuka)
- [Lucide React](https://lucide.dev/) (ikon)

## Menjalankan Proyek Secara Lokal

### Prasyarat

- [Node.js](https://nodejs.org/) (disarankan versi 18 atau lebih baru)
- `npm` atau `bun`

### Instalasi & Pengembangan

1. **Clone repository**
   ```bash
   git clone https://github.com/<username-anda>/ra-muslimat-nu-kadipaten-web.git
   cd ra-muslimat-nu-kadipaten-web
   ```

2. **Pasang dependensi**
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```
   Aplikasi dapat diakses melalui `http://localhost:3000`.

### Pemeriksaan Tipe & Build Produksi

Periksa tipe TypeScript sebelum mengunggah atau melakukan *deploy*:

```bash
npm run lint
```

Bangun berkas produksi:

```bash
npm run build
```

Hasil build akan tersimpan di folder `dist/` dan dapat dipratinjau secara lokal dengan:

```bash
npm run preview
```

## Struktur Direktori

```text
├── public/
│   ├── images/
│   │   ├── guru/           # Foto profil guru & tenaga pendidik
│   │   └── kepsek.jpg      # Foto Kepala RA
│   └── ...                 # Favicon & aset statis publik
├── src/
│   ├── assets/images/      # Aset gambar lokal (Hero & Galeri)
│   ├── components/         # Komponen UI modular tiap section
│   ├── data/
│   │   ├── guru.ts         # Daftar guru & tenaga pendidik
│   │   └── siteConfig.ts   # Konfigurasi identitas, kontak, media sosial & statistik
│   ├── App.tsx             # Komponen utama & tata letak halaman
│   ├── data.ts             # Data program, galeri, biaya, testimoni, agenda & FAQ
│   ├── index.css           # Konfigurasi gaya, animasi & Tailwind CSS v4
│   ├── main.tsx            # Entry point aplikasi React
│   └── types.ts            # Definisi tipe TypeScript
├── PLACEHOLDERS.md         # Catatan data sementara yang perlu dikonfirmasi
├── index.html              # Dokumen HTML utama, meta SEO & konfigurasi favicon
├── package.json            # Daftar dependensi dan skrip npm
├── tsconfig.json           # Konfigurasi TypeScript
└── vite.config.ts          # Konfigurasi Vite
```

## Kustomisasi Konten

- **Identitas sekolah, kontak, WhatsApp, media sosial, peta, & sambutan Kepala RA**: ubah di `src/data/siteConfig.ts`.
- **Daftar guru & tenaga pendidik**: ubah di `src/data/guru.ts` dan letakkan foto resmi di `public/images/guru/`.
- **Program belajar, alur & biaya SPMB, galeri, testimoni, agenda, & FAQ**: ubah di `src/data.ts`.
- **Daftar data sementara**: lihat `PLACEHOLDERS.md` sebagai panduan item yang perlu diganti dengan data resmi sekolah.

## Lisensi

Proyek ini dibuat untuk keperluan publikasi informasi resmi **RA Muslimat NU Kadipaten**. Silakan sesuaikan kembali untuk kebutuhan pengembangan internal madrasah.
