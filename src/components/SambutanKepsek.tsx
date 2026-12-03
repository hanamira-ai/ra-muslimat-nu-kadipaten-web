import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function SambutanKepsek() {
  const { kepalaSekolah } = siteConfig;

  return (
    <section id="sambutan" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Kolom Kiri: Foto Kepala RA (4:5) */}
          <div className="lg:col-span-5 relative flex items-center justify-center" id="sambutan-image-container">
            <div className="absolute inset-0 bg-primary-soft/60 rounded-tl-[100px] rounded-br-[100px] rounded-tr-[40px] rounded-bl-[40px] transform -rotate-3 scale-95 -z-10"></div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative p-3 w-full max-w-sm"
            >
              <div className="aspect-4/5 w-full rounded-3xl overflow-hidden shadow-lg border-4 border-white relative z-10 bg-neutral-light">
                <img
                  src={kepalaSekolah.foto}
                  alt={`${kepalaSekolah.nama} - ${kepalaSekolah.jabatan}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="mt-4 bg-neutral-light border border-gray-100 rounded-2xl p-4 text-center card-shadow relative z-10">
                <p className="text-base font-extrabold text-primary-dark leading-tight">
                  {kepalaSekolah.nama}
                </p>
                <p className="text-xs font-semibold text-primary mt-1">
                  {kepalaSekolah.jabatan}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Kolom Kanan: Teks Sambutan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
            id="sambutan-content"
          >
            <div className="space-y-3">
              <span className="text-primary font-black uppercase tracking-widest text-xs bg-primary-soft px-3 py-1.5 rounded-full inline-block">
                Sambutan
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-dark tracking-tight leading-tight">
                Sambutan Kepala RA
              </h2>
            </div>

            <div className="relative bg-neutral-light border border-gray-100 rounded-3xl p-6 sm:p-8 card-shadow space-y-4">
              <Quote className="w-8 h-8 text-primary-soft shrink-0" />

              {kepalaSekolah.sambutan.map((paragraf, idx) => (
                <p key={idx} className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {paragraf}
                </p>
              ))}

              <div className="pt-4 mt-4 border-t border-gray-200/70">
                <p className="text-base font-extrabold text-primary-dark">
                  {kepalaSekolah.nama}
                </p>
                <p className="text-xs font-semibold text-gray-500 mt-0.5">
                  {kepalaSekolah.jabatan}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
