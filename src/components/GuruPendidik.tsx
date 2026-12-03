import React, { useState } from 'react';
import { motion } from 'motion/react';
import { siteConfig } from '../data/siteConfig';
import { PENDIDIK } from '../data/guru';

function getInitials(nama: string): string {
  const withoutTitle = nama.split(',')[0].trim();
  const words = withoutTitle.split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].charAt(0).toUpperCase();
  return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
}

interface AvatarFotoProps {
  nama: string;
  jabatan: string;
  foto?: string;
  sizeClass: string;
  initialsTextClass?: string;
}

function AvatarFoto({
  nama,
  jabatan,
  foto,
  sizeClass,
  initialsTextClass = 'text-2xl',
}: AvatarFotoProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(foto && !imgError);

  if (showImage) {
    return (
      <div
        className={`${sizeClass} aspect-square rounded-2xl overflow-hidden border border-primary-soft/70 bg-primary-soft/30 shrink-0`}
      >
        <img
          src={foto}
          alt={`${nama} - ${jabatan}`}
          className="w-full h-full object-cover object-[center_top]"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} aspect-square rounded-full bg-primary-soft text-primary-dark border-2 border-primary/20 flex items-center justify-center font-extrabold ${initialsTextClass} shrink-0 shadow-xs`}
      aria-label={`${nama} - ${jabatan}`}
    >
      {getInitials(nama)}
    </div>
  );
}

export default function GuruPendidik() {
  const { kepalaSekolah } = siteConfig;

  return (
    <section id="guru" className="py-24 bg-neutral-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-4" id="guru-header">
          <span className="text-primary font-black uppercase tracking-widest text-xs bg-primary-soft px-3 py-1.5 rounded-full inline-block">
            Pendidik & Tenaga Kependidikan
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight">
            Guru & Tenaga Pendidik
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Didampingi oleh pendidik yang sabar, penyayang, dan berakhlak mulia untuk membimbing tumbuh kembang anak didik setiap hari.
          </p>
        </div>

        {/* Kartu Utama Kepala RA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto mb-12 bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl card-shadow flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left"
          id="guru-kepsek-card"
        >
          <AvatarFoto
            nama={kepalaSekolah.nama}
            jabatan={kepalaSekolah.jabatan}
            foto={kepalaSekolah.foto}
            sizeClass="w-36 sm:w-40"
            initialsTextClass="text-3xl"
          />

          <div className="space-y-2">
            <span className="inline-block text-[10px] font-black uppercase tracking-wider text-primary bg-primary-soft px-2.5 py-1 rounded-md">
              Pimpinan Madrasah
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-primary-dark tracking-tight">
              {kepalaSekolah.nama}
            </h3>
            <p className="text-sm font-bold text-primary">
              {kepalaSekolah.jabatan}
            </p>
          </div>
        </motion.div>

        {/* Grid Kartu Pendidik */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          id="guru-grid"
        >
          {PENDIDIK.map((guru, idx) => (
            <motion.div
              key={guru.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white border border-gray-100 p-6 rounded-3xl card-shadow flex flex-col items-center text-center group relative overflow-hidden transition-all duration-300"
              id={`guru-card-${guru.id}`}
            >
              <div className="mb-4">
                <AvatarFoto
                  nama={guru.nama}
                  jabatan={guru.jabatan}
                  foto={guru.foto}
                  sizeClass="w-24 sm:w-28"
                  initialsTextClass="text-2xl"
                />
              </div>

              <h3 className="text-base font-bold text-primary-dark tracking-tight leading-snug">
                {guru.nama}
              </h3>

              <p className="text-xs font-bold text-primary mt-1">
                {guru.jabatan}
              </p>

              {guru.bidang && (
                <p className="text-xs text-gray-500 mt-3 pt-3 border-t border-gray-100 w-full leading-relaxed">
                  {guru.bidang}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
