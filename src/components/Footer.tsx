import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { Heart, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8 border-t border-white/5 relative overflow-hidden" id="main-footer">
      {/* Decorative subtle sphere */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Affiliation */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={handleScrollToTop}>
              <div className="relative w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-accent-gold border border-white/15 shrink-0 shadow-xs">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                <div className="absolute -top-1 -right-1 bg-accent-gold text-primary-dark w-4.5 h-4.5 rounded-full flex items-center justify-center text-[8px] font-bold shadow-xs">
                  ⭐
                </div>
              </div>
              <div>
                <span className="block font-black text-base tracking-tight leading-none text-white">
                  {siteConfig.namaSekolah}
                </span>
                <span className="block text-[9px] font-bold tracking-widest text-accent-gold uppercase mt-1 leading-none">
                  {siteConfig.afiliasi}
                </span>
              </div>
            </div>

            <p className="text-primary-soft/80 text-xs leading-relaxed max-w-sm">
              Lembaga Pendidikan Swasta terkemuka yang berkhidmat mencetak generasi penerus bangsa yang alim, cerdas, kreatif, berakhlak mulia, serta berpaham Ahlussunnah wal Jama'ah An-Nahdliyah.
            </p>

            <div className="inline-flex items-center space-x-2 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10 text-[11px] font-semibold text-primary-soft">
              <Heart className="w-3.5 h-3.5 text-accent-gold" />
              <span>Didukung oleh Muslimat & Fatayat NU</span>
            </div>

            <div className="flex items-center space-x-3 pt-1">
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-accent-gold transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-full"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.instagram || '#instagram'}
                target={siteConfig.instagram ? '_blank' : undefined}
                rel={siteConfig.instagram ? 'noopener noreferrer' : undefined}
                className="text-white hover:text-accent-gold transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-full"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.youtube || '#youtube'}
                target={siteConfig.youtube ? '_blank' : undefined}
                rel={siteConfig.youtube ? 'noopener noreferrer' : undefined}
                className="text-white hover:text-accent-gold transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-full"
                aria-label="Youtube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-accent-gold uppercase tracking-widest">Akses Cepat</h4>
            <ul className="space-y-2.5 text-xs text-primary-soft/90">
              <li>
                <a href="#beranda" className="hover:text-white transition-colors">Beranda</a>
              </li>
              <li>
                <a href="#sambutan" className="hover:text-white transition-colors">Sambutan</a>
              </li>
              <li>
                <a href="#profil" className="hover:text-white transition-colors">Profil & Nilai Karakter</a>
              </li>
              <li>
                <a href="#program" className="hover:text-white transition-colors">Program Pembelajaran</a>
              </li>
              <li>
                <a href="#guru" className="hover:text-white transition-colors">Guru & Tenaga Pendidik</a>
              </li>
              <li>
                <a href="#spmb" className="hover:text-white transition-colors">Pendaftaran (SPMB)</a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-white transition-colors">Galeri Kegiatan</a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-white transition-colors">Hubungi Sekolah</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Operational Hours & Address */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-accent-gold uppercase tracking-widest">Jam Operasional & Alamat</h4>
            <div className="space-y-3 text-xs text-primary-soft/90 leading-relaxed">
              <div className="space-y-1 bg-white/5 p-3 rounded-xl border border-white/10">
                <p className="text-white font-semibold">{siteConfig.jamOperasional}</p>
              </div>
              <div className="flex items-start space-x-2 text-primary-soft/80">
                <MapPin className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" />
                <span>{siteConfig.alamat}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-primary-soft/60" id="footer-bottom-bar">
          <p className="text-center sm:text-left">
            &copy; {currentYear} {siteConfig.namaSekolah}. Hak Cipta Dilindungi Undang-Undang.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#kebijakan" className="hover:text-white transition-colors">Kebijakan Privasi</a>
            <span>&bull;</span>
            <a href="#syarat" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
