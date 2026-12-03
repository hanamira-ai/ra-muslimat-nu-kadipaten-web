import React from 'react';

export default function HeroDecor() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden z-[6]"
      aria-hidden="true"
    >
      {/* 1a. Awan Kecil (Mobile, Tablet, Desktop) */}
      <div
        className="absolute top-[74px] left-[3%] md:top-[84px] md:left-[3%] lg:top-[10%] lg:left-[3%] w-16 md:w-20 lg:w-24 opacity-90 animate-drift motion-reduce:animate-none drop-shadow-[0_4px_10px_rgba(18,59,46,0.2)]"
        style={{ animationDuration: '22s', animationDelay: '0.5s' }}
      >
        <svg viewBox="0 0 120 64" fill="none" role="presentation" className="w-full h-auto">
          <path
            d="M26 52h68c11 0 18-7 18-16s-7-15-16-16c-2-11-12-18-24-18-10 0-19 6-22 15-3-2-7-3-11-3-10 0-17 7-17 16 0 1 0 2 .3 3C9 35 4 40 4 46c0 4 4 6 10 6h12z"
            fill="#FFFFFF"
            fillOpacity="0.9"
          />
        </svg>
      </div>

      {/* 1b. Awan Besar (Desktop - atas kanan) */}
      <div
        className="hidden lg:block absolute top-[11%] right-[16%] w-32 opacity-90 animate-drift motion-reduce:animate-none drop-shadow-[0_6px_14px_rgba(18,59,46,0.2)]"
        style={{ animationDuration: '28s', animationDelay: '1.8s' }}
      >
        <svg viewBox="0 0 150 76" fill="none" role="presentation" className="w-full h-auto">
          <path
            d="M32 64h88c13 0 22-8 22-19s-9-18-20-19c-3-13-15-22-30-22-12 0-23 7-27 18-4-2-9-4-14-4-12 0-21 9-21 20v3C12 43 6 49 6 56c0 5 5 8 13 8h13z"
            fill="#FFFFFF"
            fillOpacity="0.9"
          />
        </svg>
      </div>

      {/* 2. Matahari Kecil Tersenyum (Desktop - pojok kanan atas ekstrem) */}
      <div
        className="hidden lg:block absolute -top-5 -right-5 w-28 animate-float motion-reduce:animate-none drop-shadow-[0_4px_12px_rgba(18,59,46,0.22)]"
        style={{ animationDuration: '7s', animationDelay: '0.6s' }}
      >
        <svg viewBox="0 0 100 100" fill="none" role="presentation" className="w-full h-auto">
          <g stroke="#FFE9A8" strokeWidth="5" strokeLinecap="round">
            <line x1="50" y1="8" x2="50" y2="17" />
            <line x1="50" y1="83" x2="50" y2="92" />
            <line x1="8" y1="50" x2="17" y2="50" />
            <line x1="83" y1="50" x2="92" y2="50" />
            <line x1="20" y1="20" x2="27" y2="27" />
            <line x1="73" y1="73" x2="80" y2="80" />
            <line x1="80" y1="20" x2="73" y2="27" />
            <line x1="27" y1="73" x2="20" y2="80" />
          </g>
          <circle cx="50" cy="50" r="24" fill="#F5C542" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="42" cy="46" r="2.5" fill="#123B2E" />
          <circle cx="58" cy="46" r="2.5" fill="#123B2E" />
          <circle cx="38" cy="52" r="3" fill="#FFB3C7" fillOpacity="0.85" />
          <circle cx="62" cy="52" r="3" fill="#FFB3C7" fillOpacity="0.85" />
          <path d="M43 54c2.5 3.5 11.5 3.5 14 0" stroke="#123B2E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* 3. Pelangi Kecil (Desktop - kanan bawah di bawah foto) */}
      <div
        className="hidden lg:block absolute top-[73%] right-[2%] w-20 xl:w-24 animate-float motion-reduce:animate-none drop-shadow-[0_4px_10px_rgba(18,59,46,0.22)]"
        style={{ animationDuration: '6.5s', animationDelay: '1.9s' }}
      >
        <svg viewBox="0 0 110 72" fill="none" role="presentation" className="w-full h-auto">
          <path d="M16 56a39 39 0 0 1 78 0" stroke="#FFB3C7" strokeWidth="7" strokeLinecap="round" />
          <path d="M23 56a32 32 0 0 1 64 0" stroke="#F5C542" strokeWidth="7" strokeLinecap="round" />
          <path d="M30 56a25 25 0 0 1 50 0" stroke="#A7E3A1" strokeWidth="7" strokeLinecap="round" />
          <path d="M37 56a18 18 0 0 1 36 0" stroke="#8FD3FF" strokeWidth="7" strokeLinecap="round" />
          <circle cx="19" cy="57" r="9" fill="#FFFFFF" />
          <circle cx="28" cy="55" r="7" fill="#FFFFFF" />
          <circle cx="82" cy="55" r="7" fill="#FFFFFF" />
          <circle cx="91" cy="57" r="9" fill="#FFFFFF" />
        </svg>
      </div>

      {/* 4. Daun Hijau Muda Dua Helai (Tablet & Desktop) */}
      <div
        className="hidden md:block absolute bottom-[10%] left-[5%] lg:bottom-[15%] lg:left-[44%] w-12 lg:w-16 animate-sway motion-reduce:animate-none drop-shadow-[0_4px_10px_rgba(18,59,46,0.25)]"
        style={{ animationDuration: '6s', animationDelay: '0.9s' }}
      >
        <svg viewBox="0 0 80 80" fill="none" role="presentation" className="w-full h-auto">
          <path d="M40 70V34" stroke="#FFE9A8" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M40 46C22 46 14 32 16 18c14-2 26 8 24 28z"
            fill="#A7E3A1"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M40 38c18 0 26-14 24-28-14-2-26 8-24 28z"
            fill="#A7E3A1"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M25 26l12 14M55 18L43 32" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      </div>

      {/* 5. Bulan Sabit Emas dengan Satu Bintang (Mobile, Tablet, Desktop - kanan atas) */}
      <div
        className="absolute top-[70px] right-[4%] md:top-[82px] md:right-[5%] lg:top-[13%] lg:right-[6%] w-11 md:w-12 lg:w-16 animate-float motion-reduce:animate-none drop-shadow-[0_4px_10px_rgba(18,59,46,0.25)]"
        style={{ animationDuration: '5.5s', animationDelay: '0.3s' }}
      >
        <svg viewBox="0 0 80 80" fill="none" role="presentation" className="w-full h-auto">
          <path
            d="M46 12c-16 2-28 16-26 32 2 16 16 26 32 24 6-.8 11-3.5 15-7.5-10 2-20-4-23-14-3-11 2-22 12-26-3-5-6-8-10-8.5z"
            fill="#F5C542"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M58 24l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8 2.5-5z"
            fill="#FFE9A8"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* 6a. Bintang Kecil Berkedip 1 (Tablet & Desktop) */}
      <div
        className="hidden md:block absolute top-[92px] left-[21%] lg:top-[12%] lg:left-[23%] w-5 lg:w-6 animate-twinkle motion-reduce:animate-none"
        style={{ animationDuration: '2.8s', animationDelay: '0.4s' }}
      >
        <svg viewBox="0 0 36 36" fill="none" role="presentation" className="w-full h-auto">
          <path
            d="M18 3l3.6 9.4L31 16l-9.4 3.6L18 29l-3.6-9.4L5 16l9.4-3.6L18 3z"
            fill="#FFE9A8"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* 6b. Bintang Kecil Berkedip 2 (Desktop) */}
      <div
        className="hidden lg:block absolute top-[18%] left-[47%] w-5 animate-twinkle motion-reduce:animate-none"
        style={{ animationDuration: '3.5s', animationDelay: '2.1s' }}
      >
        <svg viewBox="0 0 36 36" fill="none" role="presentation" className="w-full h-auto">
          <path
            d="M18 4l3.2 10.8L32 18l-10.8 3.2L18 32l-3.2-10.8L4 18l10.8-3.2L18 4z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* 7. Lentera Kecil Bergaya Ramadhan (Tablet & Desktop - atas) */}
      <div
        className="hidden md:block absolute top-[76px] right-[16%] lg:top-[10%] lg:left-[51%] lg:right-auto w-9 lg:w-12 animate-float motion-reduce:animate-none drop-shadow-[0_4px_10px_rgba(18,59,46,0.28)]"
        style={{ animationDuration: '6.2s', animationDelay: '2.4s' }}
      >
        <svg viewBox="0 0 64 92" fill="none" role="presentation" className="w-full h-auto">
          <line x1="32" y1="2" x2="32" y2="14" stroke="#FFE9A8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="17" r="4" stroke="#F5C542" strokeWidth="3" fill="none" />
          <path d="M20 30c4-7 20-7 24 0H20z" fill="#F5C542" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
          <rect x="18" y="30" width="28" height="36" rx="8" fill="#FFE9A8" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M27 30v36M37 30v36" stroke="#F5C542" strokeWidth="2.5" />
          <circle cx="32" cy="48" r="5" fill="#F5C542" />
          <path d="M22 66h20l-4 9H26l-4-9z" fill="#F5C542" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>

      {/* 8. Kupu-kupu Pink & Kuning (Mobile, Tablet, Desktop) */}
      <div
        className="absolute bottom-[68px] left-[4%] md:bottom-auto md:top-[61%] md:left-[6%] lg:top-[20%] lg:left-[56%] w-11 md:w-11 lg:w-14 animate-sway motion-reduce:animate-none drop-shadow-[0_4px_10px_rgba(18,59,46,0.24)]"
        style={{ animationDuration: '5.6s', animationDelay: '1.2s' }}
      >
        <svg viewBox="0 0 84 72" fill="none" role="presentation" className="w-full h-auto">
          <ellipse cx="26" cy="28" rx="16" ry="14" fill="#FFB3C7" stroke="#FFFFFF" strokeWidth="2" />
          <ellipse cx="58" cy="28" rx="16" ry="14" fill="#FFB3C7" stroke="#FFFFFF" strokeWidth="2" />
          <ellipse cx="28" cy="48" rx="11" ry="10" fill="#F5C542" stroke="#FFFFFF" strokeWidth="2" />
          <ellipse cx="56" cy="48" rx="11" ry="10" fill="#F5C542" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="24" cy="26" r="4" fill="#FFE9A8" />
          <circle cx="60" cy="26" r="4" fill="#FFE9A8" />
          <rect x="38" y="20" width="8" height="34" rx="4" fill="#123B2E" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M40 20c-3-6-6-8-9-8M44 20c3-6 6-8 9-8" stroke="#FFE9A8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* 9. Balok Mainan Susun (Desktop - bawah foto sebelum gelombang putih) */}
      <div
        className="hidden lg:block absolute bottom-[72px] right-[23%] w-20 animate-float motion-reduce:animate-none drop-shadow-[0_4px_10px_rgba(18,59,46,0.25)]"
        style={{ animationDuration: '7.2s', animationDelay: '2.7s' }}
      >
        <svg viewBox="0 0 96 84" fill="none" role="presentation" className="w-full h-auto">
          <rect x="10" y="42" width="32" height="32" rx="7" fill="#FFB3C7" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect x="17" y="49" width="18" height="18" rx="3" fill="#FFFFFF" fillOpacity="0.35" />
          <rect x="46" y="42" width="32" height="32" rx="7" fill="#8FD3FF" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="62" cy="58" r="8" fill="#FFFFFF" fillOpacity="0.4" />
          <rect x="28" y="10" width="32" height="32" rx="7" fill="#F5C542" stroke="#FFFFFF" strokeWidth="2.5" />
          <polygon points="44,18 52,33 36,33" fill="#FFFFFF" fillOpacity="0.45" />
        </svg>
      </div>

      {/* 10. Kura-kura Lucu (Mobile, Tablet, Desktop - kanan bawah di atas gelombang putih) */}
      <div
        className="absolute bottom-[58px] right-[4%] md:bottom-[60px] md:right-[5%] w-14 md:w-16 lg:w-20 animate-float motion-reduce:animate-none drop-shadow-[0_4px_10px_rgba(18,59,46,0.25)]"
        style={{ animationDuration: '6.8s', animationDelay: '1.6s' }}
      >
        <svg viewBox="0 0 96 68" fill="none" role="presentation" className="w-full h-auto">
          <rect x="24" y="46" width="11" height="13" rx="5.5" fill="#A7E3A1" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="52" y="46" width="11" height="13" rx="5.5" fill="#A7E3A1" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M16 44c0-17 13-30 29-30s29 13 29 30H16z" fill="#123B2E" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M31 24c4-4 10-6 14-6s10 2 14 6" stroke="#A7E3A1" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="45" cy="34" r="6" fill="#1E9E4E" stroke="#A7E3A1" strokeWidth="2" />
          <path d="M12 45h64c2 0 3 2 2 4-1 2-3 3-5 3H17c-3 0-5-1-5-3s0-4 0-4z" fill="#FFE9A8" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="77" cy="32" r="12" fill="#A7E3A1" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="81" cy="29" r="3.2" fill="#FFFFFF" />
          <circle cx="82" cy="29" r="1.8" fill="#123B2E" />
          <path d="M76 36c2 2 6 2 8 0" stroke="#123B2E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
