import React from 'react';
import { Heart, ShieldCheck, CheckCircle2, ArrowRight, PhoneCall, Calendar, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ConsumersFamiliesPageProps {
  onOpenBooking: () => void;
  onOpenChat: () => void;
}

export const ConsumersFamiliesPage: React.FC<ConsumersFamiliesPageProps> = ({
  onOpenBooking,
  onOpenChat,
}) => {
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-teal-300 text-xs font-bold uppercase tracking-wide border border-white/20">
          <Heart className="w-3.5 h-3.5 text-teal-300" /> Support for Consumers & Families
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight max-w-3xl leading-tight text-white">
          Support that helps <span className="italic font-serif text-[#0D9488]">life stay yours</span>.
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
          Everyone’s routines, priorities and support needs are different. Holistic provides practical in-home support designed around the individual — helping people remain connected, independent and comfortable in their own homes and communities.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <button
            onClick={onOpenBooking}
            className="px-6 py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" /> Book a Support Visit
          </button>
          <a
            href="tel:+61421906041"
            className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 flex items-center gap-2 transition-all cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-teal-300" /> Call Directly (+61 421 906 041)
          </a>
        </div>
      </motion.div>

      {/* Services for Consumers */}
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-[#FAF5ED] p-8 rounded-3xl border border-[#E6E0D5] shadow-md hover:-translate-y-1 hover:border-[#0D9488] transition-all duration-300 space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-[#0D9488] flex items-center justify-center font-bold">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold text-[#0C1E30]">Personal Care & Companionship</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            Dignified support with daily routines, grooming, meal preparation, friendly social visits, and community access.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-[#FAF5ED] p-8 rounded-3xl border border-[#E6E0D5] shadow-md hover:-translate-y-1 hover:border-[#0D9488] transition-all duration-300 space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-[#0D9488] flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold text-[#0C1E30]">Nursing & Clinical Support</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            Registered nurses providing professional wound care, medication management, and health monitoring at home.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-[#FAF5ED] p-8 rounded-3xl border border-[#E6E0D5] shadow-md hover:-translate-y-1 hover:border-[#0D9488] transition-all duration-300 space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-[#0D9488] flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold text-[#0C1E30]">Home Maintenance & Gardening</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            Keeping your home safe, clean, and comfortable with reliable gardening, repairs, and domestic assistance.
          </p>
        </motion.div>
      </div>

    </div>
  );
};
