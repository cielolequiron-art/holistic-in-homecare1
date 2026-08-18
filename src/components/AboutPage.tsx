import React from 'react';
import { ShieldCheck, Award, Heart, CheckCircle2, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-16 py-12 max-w-7xl mx-auto px-5">
      
      {/* Hero */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-[#0C1E30] text-white rounded-3xl p-8 sm:p-14 border border-white/10 relative overflow-hidden space-y-6 shadow-2xl"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0D9488]/15 rounded-full blur-3xl pointer-events-none" />
        <span className="text-xs font-bold text-teal-300 uppercase tracking-widest bg-white/10 px-3.5 py-1 rounded-full border border-white/20 inline-block">
          About Holistic In-Home Care
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight max-w-3xl leading-tight text-white">
          Built by people who <span className="italic font-serif text-[#0D9488]">understand care delivery</span>.
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
          Holistic In-Home Care was established with a simple belief: good support should be reliable, practical and centred around the person receiving it.
        </p>
      </motion.div>

      {/* Philosophy & Experience */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-[#FAF8F5] rounded-3xl p-8 sm:p-12 border border-[#E6E0D5] shadow-lg grid md:grid-cols-2 gap-10 items-center"
      >
        <div className="space-y-4">
          <span className="text-xs font-bold text-[#0D9488] uppercase tracking-widest bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Our Purpose
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0C1E30]">
            Bridging care delivery and operational excellence.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            Our experience across care delivery and clinical services has shaped an organisation that understands both sides of the relationship — the individual receiving support and the organisation responsible for coordinating it.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            Today, Holistic brings together care, nursing and practical home services while working alongside organisations across South Australia, Victoria and Darwin to help them deliver consistent support to their consumers.
          </p>
        </div>

        <div className="bg-[#0C1E30] text-white p-8 rounded-3xl shadow-xl space-y-4 border border-white/10">
          <span className="text-xs font-bold text-teal-300 uppercase tracking-wider block">Core Commitments</span>
          <ul className="space-y-3 text-xs text-slate-200 font-medium">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Person-centred independence & dignity</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Rigorous clinical governance & RN oversight</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Transparent B2B communication & reporting</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Local care teams across SA, Victoria & Darwin</li>
          </ul>
        </div>
      </motion.div>

    </div>
  );
};
