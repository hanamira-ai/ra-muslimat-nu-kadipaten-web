import React from 'react';
import { motion } from 'motion/react';
import { Users, Calendar, Award, Heart } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Statistics() {
  const icons = [
    <Users key="users" className="w-5 h-5 text-white" />,
    <Calendar key="calendar" className="w-5 h-5 text-white" />,
    <Award key="award" className="w-5 h-5 text-white" />,
    <Heart key="heart" className="w-5 h-5 text-white" />,
  ];

  const stats = siteConfig.statistik.map((item, index) => ({
    ...item,
    icon: icons[index] ?? <Users className="w-5 h-5 text-white" />,
  }));

  return (
    <section id="statistik" className="bg-primary-dark py-16 relative overflow-hidden">
      {/* Background graphic elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-emerald-800/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center text-center p-6 bg-[#0e2f24] rounded-2xl border border-white/5 shadow-inner"
              id={`stat-card-${stat.id}`}
            >
              {/* White Icon in an Outline Circle */}
              <div className="w-12 h-12 rounded-full border-2 border-white/20 flex items-center justify-center mb-4 bg-white/5 backdrop-blur-xs">
                {stat.icon}
              </div>
              
              {/* Big value display with Inter/Poppins styling */}
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {stat.value}
              </h3>
              
              {/* Short Label */}
              <p className="text-primary-soft/80 text-xs sm:text-sm font-medium mt-2 leading-relaxed">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
