import React from 'react';
import { ShieldCheck, Building2, Users, CheckCircle2, ArrowRight, PhoneCall, Stethoscope, Calendar, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface CareOrganisationsPageProps {
  onOpenBooking: () => void;
  onOpenReferral: () => void;
}

export const CareOrganisationsPage: React.FC<CareOrganisationsPageProps> = ({
  onOpenBooking,
  onOpenReferral,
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
          <Building2 className="w-3.5 h-3.5" /> For Care Organisations & Support Coordinators
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight max-w-3xl leading-tight text-white">
          Your trusted capacity and service-delivery partner across <span className="italic font-serif text-[#0D9488]">South Australia, Victoria & Darwin</span>.
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
          We work alongside aged-care providers, Support at Home organisations, hospitals, and case managers to deliver reliable care, nursing, and home services when internal teams reach capacity.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <button
            onClick={onOpenBooking}
            className="px-6 py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" /> Check Service Capacity
          </button>
          <a
            href="tel:+61421906041"
            className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 flex items-center gap-2 transition-all cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-teal-300" /> Contact Partnerships (+61 421 906 041)
          </a>
        </div>
      </motion.div>

      {/* Organisations We Support */}
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-[#FAF5ED] p-8 rounded-3xl border border-[#E6E0D5] shadow-md hover:-translate-y-1 hover:border-[#0D9488] transition-all duration-300 space-y-3"
        >
          <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-[#0D9488] flex items-center justify-center font-bold">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold text-[#0C1E30]">Support at Home Providers</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            Reliable workforce extension for approved providers managing SaH levels 1–4 across metropolitan and regional areas.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-[#FAF5ED] p-8 rounded-3xl border border-[#E6E0D5] shadow-md hover:-translate-y-1 hover:border-[#0D9488] transition-all duration-300 space-y-3"
        >
          <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-[#0D9488] flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold text-[#0C1E30]">Case Managers & Coordinators</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            Streamlined referral workflows with transparent communication, prompt commencement, and reliable escalation protocols.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-[#FAF5ED] p-8 rounded-3xl border border-[#E6E0D5] shadow-md hover:-translate-y-1 hover:border-[#0D9488] transition-all duration-300 space-y-3"
        >
          <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 text-[#0D9488] flex items-center justify-center font-bold">
            <Stethoscope className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold text-[#0C1E30]">Hospitals & Discharge Teams</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            Post-hospital transition support, clinical nursing, and personal care ready to commence seamlessly upon patient discharge.
          </p>
        </motion.div>
      </div>

      {/* Why Work With Us & Quality Standards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-[#FAF8F5] rounded-3xl p-8 sm:p-12 border border-[#E6E0D5] shadow-lg grid lg:grid-cols-2 gap-10"
      >
        <div className="space-y-4">
          <span className="text-xs font-bold text-[#0D9488] uppercase tracking-widest bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Low Risk Partnership
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0C1E30]">Built to make your team’s job easier.</h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Every external provider your organisation engages creates another relationship your team needs to manage. Our service model is designed around responsive communication, reliable service delivery, and full respect for your existing consumer relationships.
          </p>
          <ul className="space-y-2 text-xs text-slate-700 font-medium">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Responsive communication & capacity confirmation</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Professional worker screening & police clearances</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Nursing & clinical governance oversight</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Clear reporting and structured escalation protocols</li>
          </ul>
        </div>

        <div className="bg-[#0C1E30] text-white p-8 rounded-3xl shadow-xl space-y-6 flex flex-col justify-between border border-white/10">
          <div className="space-y-3">
            <span className="text-xs font-bold text-teal-300 uppercase tracking-wider block">Partnership Intake</span>
            <h3 className="text-xl font-serif font-extrabold text-white">Ready to expand your organisation's capacity?</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Send us your service requirements and our partnerships team will review operational capacity promptly.
            </p>
          </div>
          <div className="space-y-3">
            <button
              onClick={onOpenBooking}
              className="w-full py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <span>Check Service Capacity</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-center text-slate-400">Direct partnership enquiries: <a href="tel:+61421906041" className="text-teal-300 underline font-bold">+61 421 906 041</a></p>
          </div>
        </div>
      </motion.div>

    </div>
  );
};
