import React, { useState } from 'react';
import { 
  ShieldCheck, ArrowRight, CheckCircle2, Building2, Users, Clock, 
  Sparkles, PhoneCall, HeartHandshake, MapPin, Stethoscope, 
  Home, Send, Check, AlertCircle, Headphones, Award, Heart, Shield,
  Activity, Calendar, FileText, ChevronRight, UserCheck, ArrowDown
} from 'lucide-react';
import { motion } from 'motion/react';

interface B2BOverviewSectionsProps {
  onOpenBooking: () => void;
  onOpenReferral: () => void;
  onNavigate: (sectionId: string) => void;
}

export const B2BOverviewSections: React.FC<B2BOverviewSectionsProps> = ({
  onOpenBooking,
  onOpenReferral,
  onNavigate,
}) => {
  const [capacityForm, setCapacityForm] = useState({
    organisation: '',
    name: '',
    email: '',
    phone: '',
    location: 'South Australia (Adelaide Metro)',
    services: [] as string[],
    commencement: 'As soon as possible',
    frequency: 'Ongoing weekly support',
    notes: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleServiceToggle = (service: string) => {
    setCapacityForm(prev => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists ? prev.services.filter(s => s !== service) : [...prev.services, service]
      };
    });
  };

  const handleCapacitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="space-y-20 sm:space-y-24 py-8">
      
      {/* SECTION 7: THE CORE MESSAGE SECTION */}
      {/* "When demand increases, your responsibility doesn't." */}
      <section id="b2b-overview" className="max-w-7xl mx-auto px-5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#FAF5ED] rounded-3xl border border-[#E6E0D5] p-8 sm:p-12 lg:p-14 shadow-lg grid lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200 text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>For Care Organisations</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#0C1E30] tracking-tight leading-tight">
              When demand increases, <span className="italic font-serif text-[#0D9488]">your responsibility doesn’t.</span>
            </h2>
            
            <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
              <p>
                Care organisations need to keep delivering, even when workforce capacity is stretched, service requirements change or consumers need additional support.
              </p>
              <p className="font-bold text-[#0C1E30] text-base sm:text-lg border-l-3 border-[#0D9488] pl-4 py-0.5">
                Holistic In-Home Care works alongside your organisation to provide dependable people, care services and clinical capability when you need them.
              </p>
              <p className="text-slate-600 text-xs sm:text-sm">
                We understand that engaging a delivery partner must resolve operational bottlenecks rather than creating administrative friction. Our collaborative approach ensures seamless communication, responsive intake, and consistent care standards that protect your organisation's reputation.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById('capacity-form');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-7 py-3.5 rounded-2xl bg-[#0C1E30] hover:bg-[#132d47] text-white font-extrabold text-xs uppercase tracking-wider shadow-md flex items-center gap-2 transition-all cursor-pointer hover:scale-102 active:scale-98"
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-4 h-4 text-[#0D9488]" />
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('capacity-form');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-[#FAF8F5] text-[#0C1E30] border border-[#E6E0D5] font-bold text-xs uppercase tracking-wider shadow-xs flex items-center gap-2 transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#0D9488]" />
                <span>Check Service Capacity</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0C1E30] text-white p-8 rounded-3xl shadow-xl space-y-6 border border-white/10 relative overflow-hidden text-left">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0D9488]/15 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#0D9488]/20 border border-[#0D9488]/40 flex items-center justify-center text-teal-300">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-white">Partner Commitment</h3>
                <p className="text-xs text-teal-300">Reliable Support For Your Team</p>
              </div>
            </div>
            <ul className="space-y-3.5 text-xs text-slate-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>Immediate capacity checks and rapid intake coordination</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>Clinical oversight led by experienced Registered Nurses</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>Worker screening: Police checks, AHPRA validation & NDIS clearances</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <span>Unbroken respect for your relationship with the consumer</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* SECTION 8: HOW HOLISTIC SUPPORTS ORGANISATIONS (Four Premium Cards 01-04) */}
      <section className="max-w-7xl mx-auto px-5 space-y-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <span className="text-xs font-bold tracking-widest text-[#0D9488] uppercase bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
            Workforce & Service Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0C1E30] tracking-tight">
            How Holistic Supports Organisations
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-normal">
            Dependable care capacity tailored to your operational requirements and consumer care plans.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 01: Additional Capacity */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-[#FAF5ED] rounded-3xl p-6 border border-[#E6E0D5] shadow-xs hover:shadow-md hover:border-[#0D9488] transition-all space-y-4 text-left flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0C1E30] text-teal-300 flex items-center justify-center font-bold text-xs font-mono">
                01
              </div>
              <h3 className="text-lg font-serif font-bold text-[#0C1E30]">Additional Capacity</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Additional workforce when your organisation needs more people to deliver services.
              </p>
            </div>
            <div className="pt-3 border-t border-[#E6E0D5] text-[11px] text-[#0C1E30] font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Surge relief & flexible coverage</span>
            </div>
          </motion.div>

          {/* Card 02: Ongoing Service Delivery */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-[#FAF5ED] rounded-3xl p-6 border border-[#E6E0D5] shadow-xs hover:shadow-md hover:border-[#0D9488] transition-all space-y-4 text-left flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0C1E30] text-teal-300 flex items-center justify-center font-bold text-xs font-mono">
                02
              </div>
              <h3 className="text-lg font-serif font-bold text-[#0C1E30]">Ongoing Service Delivery</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Reliable people and coordinated service delivery for continuing consumer needs.
              </p>
            </div>
            <div className="pt-3 border-t border-[#E6E0D5] text-[11px] text-[#0C1E30] font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Consistent rosters & familiar carers</span>
            </div>
          </motion.div>

          {/* Card 03: Clinical & Complex Support */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-[#FAF5ED] rounded-3xl p-6 border border-[#E6E0D5] shadow-xs hover:shadow-md hover:border-[#0D9488] transition-all space-y-4 text-left flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0C1E30] text-teal-300 flex items-center justify-center font-bold text-xs font-mono">
                03
              </div>
              <h3 className="text-lg font-serif font-bold text-[#0C1E30]">Clinical & Complex Support</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Registered nursing and experienced support for consumers with more complex requirements.
              </p>
            </div>
            <div className="pt-3 border-t border-[#E6E0D5] text-[11px] text-[#0C1E30] font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>RN medication, wound & behaviour care</span>
            </div>
          </motion.div>

          {/* Card 04: Multi-Service Support */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="bg-[#FAF5ED] rounded-3xl p-6 border border-[#E6E0D5] shadow-xs hover:shadow-md hover:border-[#0D9488] transition-all space-y-4 text-left flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#0C1E30] text-teal-300 flex items-center justify-center font-bold text-xs font-mono">
                04
              </div>
              <h3 className="text-lg font-serif font-bold text-[#0C1E30]">Multi-Service Support</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Care, nursing and home services coordinated through one dependable partner.
              </p>
            </div>
            <div className="pt-3 border-t border-[#E6E0D5] text-[11px] text-[#0C1E30] font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Single point of contact for multiple services</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 9: MAKE THE PARTNERSHIP MODEL OBVIOUS */}
      <section id="partnership-model" className="max-w-7xl mx-auto px-5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#FAF8F5] rounded-3xl border border-[#E6E0D5] p-8 sm:p-12 shadow-md space-y-10"
        >
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold tracking-widest text-[#0D9488] uppercase bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
              Partnership Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0C1E30] tracking-tight">
              A Partner That Works Alongside You.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              We work alongside care organisations rather than replacing the relationship you have with your consumers.
            </p>
          </div>

          {/* 3-Step Visual Diagram */}
          <div className="grid md:grid-cols-3 gap-6 relative">
            
            {/* Step 1: Your Organisation */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6E0D5] shadow-xs text-left space-y-4 relative">
              <div className="w-12 h-12 rounded-2xl bg-[#0C1E30] text-white flex items-center justify-center shadow-md">
                <Building2 className="w-6 h-6 text-teal-300" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Step 01</span>
                <h3 className="text-xl font-serif font-bold text-[#0C1E30] mt-0.5">Your Organisation</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Needs additional capacity, specialist support or reliable service delivery to fulfill consumer care plans.
              </p>
              <div className="pt-2 text-[11px] font-semibold text-slate-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
                <span>Maintains primary funding & case management</span>
              </div>
            </div>

            {/* Step 2: Holistic In-Home Care (Highlighted Delivery Partner) */}
            <div className="bg-[#0C1E30] text-white p-6 sm:p-8 rounded-3xl border border-[#0D9488]/40 shadow-xl text-left space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#0D9488]/20 rounded-full blur-xl pointer-events-none" />
              <div className="w-12 h-12 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center shadow-md">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300 block">Delivery Partner</span>
                <h3 className="text-xl font-serif font-bold text-white mt-0.5">Holistic In-Home Care</h3>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                Provides experienced people, registered nursing, personal care, domestic services and clinical coordination.
              </p>
              <div className="pt-2 text-[11px] font-semibold text-teal-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Delivers care to agreed plan & schedules</span>
              </div>
            </div>

            {/* Step 3: Your Consumer */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E6E0D5] shadow-xs text-left space-y-4 relative">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF5ED] border border-[#E6E0D5] text-[#0D9488] flex items-center justify-center shadow-xs">
                <Heart className="w-6 h-6 text-[#0D9488]" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Step 03</span>
                <h3 className="text-xl font-serif font-bold text-[#0C1E30] mt-0.5">Your Consumer</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Receives reliable, compassionate and dignified support at home, feeling safe, respected and understood.
              </p>
              <div className="pt-2 text-[11px] font-semibold text-slate-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
                <span>Empowered independence & wellbeing</span>
              </div>
            </div>

          </div>
        </motion.div>
      </section>

      {/* SECTION 10: TRUST & CREDIBILITY SECTION */}
      {/* Verified information only: Support at Home, NDIS, My Aged Care, RNs, SA, VIC, Darwin */}
      <section className="max-w-7xl mx-auto px-5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#0C1E30] text-white rounded-3xl p-8 sm:p-10 border border-white/15 shadow-xl"
        >
          <div className="text-center mb-8 space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#0D9488] bg-white/10 px-3.5 py-1 rounded-full border border-white/10 inline-block">
              Verified Accreditation & Frameworks
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Trusted to Keep Care Moving
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
              Operating within strict Australian quality and clinical safety frameworks.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="space-y-1 pt-3 md:pt-0">
              <span className="text-teal-300 font-bold text-sm block">Support at Home</span>
              <span className="text-slate-300 text-xs">SaH Ready</span>
            </div>
            <div className="space-y-1 pt-3 md:pt-0">
              <span className="text-teal-300 font-bold text-sm block">NDIS Provider</span>
              <span className="text-slate-300 text-xs">Registered Partner</span>
            </div>
            <div className="space-y-1 pt-3 md:pt-0">
              <span className="text-teal-300 font-bold text-sm block">My Aged Care</span>
              <span className="text-slate-300 text-xs">Compliant Care</span>
            </div>
            <div className="space-y-1 pt-3 md:pt-0">
              <span className="text-teal-300 font-bold text-sm block">Registered Nurses</span>
              <span className="text-slate-300 text-xs">Clinical Oversight</span>
            </div>
            <div className="space-y-1 pt-3 md:pt-0">
              <span className="text-teal-300 font-bold text-sm block">South Australia</span>
              <span className="text-slate-300 text-xs">Metro & Regional</span>
            </div>
            <div className="space-y-1 pt-3 md:pt-0">
              <span className="text-teal-300 font-bold text-sm block">Victoria</span>
              <span className="text-slate-300 text-xs">Melbourne Hub</span>
            </div>
            <div className="space-y-1 pt-3 md:pt-0 col-span-2 md:col-span-1">
              <span className="text-teal-300 font-bold text-sm block">Darwin</span>
              <span className="text-slate-300 text-xs">Northern Territory</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 11: HUMAN SIDE OF THE BRAND */}
      {/* "Professional Care. Personal Connection." */}
      <section id="human-connection" className="max-w-7xl mx-auto px-5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#FAF5ED] rounded-3xl border border-[#E6E0D5] p-8 sm:p-12 lg:p-14 shadow-lg grid lg:grid-cols-12 gap-10 items-center text-left"
        >
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200 text-xs font-bold uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5 fill-[#0D9488]" />
              <span>The Human Standard</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[#0C1E30] tracking-tight leading-tight">
              Professional Care. <span className="italic font-serif text-[#0D9488]">Personal Connection.</span>
            </h2>

            <p className="text-lg sm:text-xl font-bold text-[#0C1E30]">
              Behind every service is a person who deserves to feel supported, respected and cared for.
            </p>

            <div className="space-y-4 text-slate-600 text-xs sm:text-sm leading-relaxed">
              <p>
                When a care organisation partners with Holistic, the ultimate beneficiary is an older adult or person with disability living in their own home. We never treat service delivery as a transactional roster box to tick.
              </p>
              <p>
                Our care professionals are selected for both technical competence and human warmth. They take the time to listen, provide gentle reassurance, and preserve consumer dignity at every visit.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="tel:+61421906041"
                className="px-6 py-3.5 rounded-2xl bg-[#0C1E30] hover:bg-[#132d47] text-white font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-teal-300" />
                <span>Speak With Our Team: +61 421 906 041</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-[#E6E0D5] bg-[#0C1E30] aspect-[4/3] sm:aspect-[16/11]">
              <img 
                src="https://i.imgur.com/8DoZA2R.jpeg" 
                alt="Care professional and older consumer discussing support and care planning together at home"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="mt-4 p-4 rounded-2xl bg-white border border-[#E6E0D5] shadow-xs text-xs text-slate-700 font-medium">
              <p className="italic text-[#0C1E30]">
                "The capacity we provide directly impacts a real person's daily comfort, independence and safety at home."
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 12: SERVICES (Organized by 4 categories) */}
      <section id="capability" className="max-w-7xl mx-auto px-5 space-y-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <span className="text-xs font-bold tracking-widest text-[#0D9488] uppercase bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
            Comprehensive Service Scope
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0C1E30] tracking-tight">
            Services We Deliver on Your Behalf
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-normal">
            All services are aligned with Support at Home (SaH), NDIS and My Aged Care standards.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Category 1: Personal & Home Care */}
          <div className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-xs hover:border-[#0D9488] transition-all space-y-4 text-left flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center shadow-xs">
                <Home className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#0C1E30]">Personal & Home Care</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Personal care, domestic assistance, companionship and daily in-home support.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-[#E6E0D5]">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Personal hygiene & dressing</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Meal preparation & cleaning</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Companionship & social visits</li>
              </ul>
            </div>
            <button 
              onClick={() => onNavigate('services')}
              className="text-xs font-bold text-[#0D9488] hover:text-[#0F766E] flex items-center gap-1 pt-2 cursor-pointer"
            >
              <span>Explore Home Services</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Category 2: Nursing & Clinical */}
          <div className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-xs hover:border-[#0D9488] transition-all space-y-4 text-left flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center shadow-xs">
                <Stethoscope className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#0C1E30]">Nursing & Clinical</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Registered nursing and clinical support for health monitoring and treatments.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-[#E6E0D5]">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Medication administration</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Complex wound management</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Diabetes & chronic disease care</li>
              </ul>
            </div>
            <button 
              onClick={() => onNavigate('services')}
              className="text-xs font-bold text-[#0D9488] hover:text-[#0F766E] flex items-center gap-1 pt-2 cursor-pointer"
            >
              <span>Explore Nursing Services</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Category 3: Complex Support */}
          <div className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-xs hover:border-[#0D9488] transition-all space-y-4 text-left flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center shadow-xs">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#0C1E30]">Complex Support</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Specialist support for consumers with higher or more complex behavioural needs.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-[#E6E0D5]">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Behaviour support plans</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> High-intensity personal care</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Hospital discharge transitions</li>
              </ul>
            </div>
            <button 
              onClick={() => onNavigate('services')}
              className="text-xs font-bold text-[#0D9488] hover:text-[#0F766E] flex items-center gap-1 pt-2 cursor-pointer"
            >
              <span>Explore Complex Support</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Category 4: Community & Other Support */}
          <div className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-xs hover:border-[#0D9488] transition-all space-y-4 text-left flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center shadow-xs">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#0C1E30]">Community & Other Support</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Community access, transport, respite, home maintenance and safety modifications.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-[#E6E0D5]">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Medical & social transport</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Respite care (day / overnight)</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" /> Garden care & property repairs</li>
              </ul>
            </div>
            <button 
              onClick={() => onNavigate('services')}
              className="text-xs font-bold text-[#0D9488] hover:text-[#0F766E] flex items-center gap-1 pt-2 cursor-pointer"
            >
              <span>Explore Community Care</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 13: COVERAGE HIGHLIGHT */}
      {/* Supporting Organisations Across Multiple Locations */}
      <section id="regions" className="max-w-7xl mx-auto px-5 space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <span className="text-xs font-bold tracking-widest text-[#0D9488] uppercase bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
            Geographic Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0C1E30] tracking-tight">
            Supporting Organisations Across Multiple Locations.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-normal">
            Holistic can support care organisations across South Australia, Victoria, and Darwin with reliable workforce and clinical capacity.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 text-left">
          
          {/* SA Card */}
          <div className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0D9488] bg-white px-3 py-1 rounded-full border border-[#E6E0D5]">Primary Hub</span>
              <MapPin className="w-5 h-5 text-[#0D9488]" />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#0C1E30]">South Australia</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Adelaide Metro (Northern, Southern, Eastern, Western suburbs), Adelaide Hills, Fleurieu Peninsula, and Regional SA.
            </p>
            <div className="pt-2 text-[11px] text-slate-500 font-medium space-y-1">
              <p>📍 Level 3, 1-3 Metro Parade, Mawson Lakes 5095</p>
              <p>📍 2/3 Greenhill Road, Wayville 5034</p>
            </div>
          </div>

          {/* Victoria Card */}
          <div className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0C1E30] bg-white px-3 py-1 rounded-full border border-[#E6E0D5]">Active Hub</span>
              <MapPin className="w-5 h-5 text-[#0D9488]" />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#0C1E30]">Victoria</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Greater Melbourne Metropolitan area and regional Victorian care support networks.
            </p>
            <div className="pt-2 text-[11px] text-slate-500 font-medium space-y-1">
              <p>📍 Level 32, 367 Collins Street, Melbourne 3000</p>
            </div>
          </div>

          {/* Darwin Card */}
          <div className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0C1E30] bg-white px-3 py-1 rounded-full border border-[#E6E0D5]">Capacity Region</span>
              <MapPin className="w-5 h-5 text-[#0D9488]" />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#0C1E30]">Darwin & NT</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Darwin metropolitan and surrounding regional territory care coordination capability.
            </p>
            <div className="pt-2 text-[11px] text-slate-500 font-medium space-y-1">
              <p>📍 Regional Delivery Coordination Network</p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 14: FINAL BUSINESS CTA & CAPACITY INTAKE FORM */}
      <section id="capacity-form" className="max-w-4xl mx-auto px-5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#0C1E30] text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/20 space-y-8 relative overflow-hidden text-left"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#0D9488]/15 rounded-full blur-3xl pointer-events-none" />

          {/* Section Header */}
          <div className="text-center space-y-3">
            <span className="text-xs font-bold tracking-widest text-teal-300 uppercase bg-white/10 px-3.5 py-1 rounded-full border border-white/20 inline-block">
              Workforce & Service Partnerships
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold tracking-tight">
              Need Additional Care Capacity?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Talk to Holistic In-Home Care about how we can support your organisation with reliable people, nursing and in-home services.
            </p>
          </div>

          {formSubmitted ? (
            <div className="py-12 text-center space-y-4 bg-slate-900/90 rounded-2xl border border-teal-500/30 p-8">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-400/30">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white">Capacity Enquiry Received</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                Thank you. Our intake and partnerships team has received your request and will review available workforce capacity within 2 business hours.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="mt-4 px-6 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleCapacitySubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Organisation / Provider Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Care Provider / Case Management Team"
                    value={capacityForm.organisation}
                    onChange={(e) => setCapacityForm({...capacityForm, organisation: e.target.value})}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-white/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 font-sans"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Your Name & Role *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins (Support Coordinator)"
                    value={capacityForm.name}
                    onChange={(e) => setCapacityForm({...capacityForm, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-white/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 font-sans"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Work Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="s.jenkins@organisation.com.au"
                    value={capacityForm.email}
                    onChange={(e) => setCapacityForm({...capacityForm, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-white/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 font-sans"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="+61 421 906 041"
                    value={capacityForm.phone}
                    onChange={(e) => setCapacityForm({...capacityForm, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-white/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Service Region / Location *</label>
                <select
                  value={capacityForm.location}
                  onChange={(e) => setCapacityForm({...capacityForm, location: e.target.value})}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-white/20 text-xs text-white font-semibold focus:outline-hidden focus:border-teal-400"
                >
                  <option value="South Australia (Adelaide Metro)">South Australia (Adelaide Metro North, South, East, West)</option>
                  <option value="South Australia (Regional SA / Hills / Fleurieu)">South Australia (Regional SA / Adelaide Hills / Fleurieu)</option>
                  <option value="Victoria">Victoria (Melbourne & Regional Victoria)</option>
                  <option value="Darwin">Darwin & Northern Territory</option>
                  <option value="Multi-Region">Multi-Region Partnership</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-300">Services Required (Select all that apply) *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    'Personal Care', 'Domestic Assistance', 'Social Support', 
                    'Transport', 'Respite Care', 'Nursing & Clinical', 
                    'Complex Support', 'Gardening & Upkeep', 'Home Maintenance'
                  ].map((srv) => {
                    const isChecked = capacityForm.services.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => handleServiceToggle(srv)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border text-left transition-all flex items-center justify-between cursor-pointer ${
                          isChecked 
                            ? 'bg-[#0D9488] border-teal-400 text-white font-bold' 
                            : 'bg-slate-900 border-white/15 text-slate-300 hover:border-white/30'
                        }`}
                      >
                        <span>{srv}</span>
                        {isChecked && <Check className="w-3.5 h-3.5 text-white" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Preferred Commencement Date</label>
                  <input
                    type="text"
                    placeholder="e.g. Immediate / Next Monday"
                    value={capacityForm.commencement}
                    onChange={(e) => setCapacityForm({...capacityForm, commencement: e.target.value})}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-white/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 font-sans"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Service Frequency</label>
                  <input
                    type="text"
                    placeholder="e.g. 3 hours per week / Daily / Roster"
                    value={capacityForm.frequency}
                    onChange={(e) => setCapacityForm({...capacityForm, frequency: e.target.value})}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-white/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Additional Service Requirements / Notes</label>
                <textarea
                  rows={3}
                  placeholder="Provide context regarding consumer needs, clinical support, or coordination requirements..."
                  value={capacityForm.notes}
                  onChange={(e) => setCapacityForm({...capacityForm, notes: e.target.value})}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-900 border border-white/20 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-teal-400 font-sans"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>Secure B2B intake. Consumer privacy and clinical governance assured.</span>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-extrabold text-xs uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-102 active:scale-98"
                  >
                    <span>PARTNER WITH US</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </form>
          )}
        </motion.div>
      </section>

    </div>
  );
};
