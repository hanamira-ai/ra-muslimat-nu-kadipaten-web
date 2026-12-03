import guruSitiNurImg from '../assets/images/guru_siti_nur_1796271685530.jpg';
import guruUmiKulsumImg from '../assets/images/guru_umi_kulsum_1796271686525.jpg';
import guruNurulHidayatiImg from '../assets/images/guru_nurul_hidayati_1796271686553.jpg';
import guruSitiAminahImg from '../assets/images/guru_siti_aminah_1796271686402.jpg';
import guruDewiLestariImg from '../assets/images/guru_dewi_lestari_1796271686525.jpg';
import stafFitriyahImg from '../assets/images/staf_fitriyah_1796271687169.jpg';

export interface GuruItem {
  id: string;
  nama: string;
  jabatan: string;
  bidang?: string;
  foto?: string;
}

// PLACEHOLDER: ganti dengan data pendidik asli
export const PENDIDIK: GuruItem[] = [
  {
    id: "guru-1",
    nama: "Siti Nur Khasanah, S.Pd.AUD",
    jabatan: "Guru Kelompok A",
    bidang: "Pengembangan Bahasa dan Seni",
    foto: guruSitiNurImg, // PLACEHOLDER: ganti dengan foto asli di /public/images/guru/
  },
  {
    id: "guru-2",
    nama: "Umi Kulsum, S.Pd.I",
    jabatan: "Guru Kelompok A",
    bidang: "Pembiasaan Agama dan Akhlak",
    foto: guruUmiKulsumImg, // PLACEHOLDER: ganti dengan foto asli di /public/images/guru/
  },
  {
    id: "guru-3",
    nama: "Nurul Hidayati, S.Pd",
    jabatan: "Guru Kelompok B",
    bidang: "Calistung dan Kesiapan Sekolah",
    foto: guruNurulHidayatiImg, // PLACEHOLDER: ganti dengan foto asli di /public/images/guru/
  },
  {
    id: "guru-4",
    nama: "Siti Aminah, S.Pd.I",
    jabatan: "Guru Kelompok B",
    bidang: "Tahfidz dan Doa Harian",
    foto: guruSitiAminahImg, // PLACEHOLDER: ganti dengan foto asli di /public/images/guru/
  },
  {
    id: "guru-5",
    nama: "Dewi Lestari, S.Pd",
    jabatan: "Guru Pendamping",
    bidang: "Motorik dan Kegiatan Luar Ruang",
    foto: guruDewiLestariImg, // PLACEHOLDER: ganti dengan foto asli di /public/images/guru/
  },
  {
    id: "guru-6",
    nama: "Fitriyah, A.Md",
    jabatan: "Tenaga Administrasi",
    bidang: "Administrasi dan Layanan Orang Tua",
    foto: stafFitriyahImg, // PLACEHOLDER: ganti dengan foto asli di /public/images/guru/
  },
];
