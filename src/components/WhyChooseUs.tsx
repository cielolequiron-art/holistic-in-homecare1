import React from 'react';
import { ShieldCheck, Heart, Sliders, Award, Home, UserCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Trusted & Reliable',
      description: 'Fully licensed and insured with experienced, qualified care professionals who undergo rigorous SA background checks and ongoing clinical training.',
      badge: 'SA Accredited'
    },
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'We treat every client with dignity, respect, and warmth. Our empathetic team builds genuine relationships with clients and their families.',
      badge: 'Dignity First'
    },
    {
      icon: Sliders,
      title: 'Flexible & Responsive',
      description: 'We tailor every support plan to your client’s needs and routines, adapting quickly when health circumstances or funding levels change.',
      badge: 'SaH & NDIS Ready'
    },
    {
      icon: Award,
      title: 'Quality Focused',
      description: 'Committed to the highest standards of care, regular clinical reviews, transparent reporting, and continuous service improvement.',
      badge: 'Clinical Governance'
    }
  ];

  return (
    <section className="py-16 bg-[#FAF8F5] border-y border-[#E6E0D5] relative">
      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-5 relative z-10"
      >
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-50 text-[#0D9488] border border-teal-200 text-xs font-bold uppercase tracking-wider shadow-xs">
            <Heart className="w-3.5 h-3.5 text-[#0D9488] fill-[#0D9488]" />
            <span>Why Choose Holistic In-Home Care</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0C1E30] tracking-tight">
            Working With You to Keep <span className="italic font-serif text-[#0D9488]">Clients Comfortable at Home</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-normal">
            At Holistic In-Home Care, we believe everyone deserves to live safely and happily in their own home. Our team delivers flexible, dignified services aligned with Support at Home (SaH) expectations.
          </p>
        </div>

        {/* 3 Quick Highlight Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-md hover:border-[#0D9488] transition-all flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center shrink-0 shadow-md">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#0C1E30] text-lg">In Your Own Home</h3>
              <p className="text-sm text-slate-600 mt-1">
                Stay in the comfort and familiarity of your own space with dedicated daily support.
              </p>
            </div>
          </div>

          <div className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-md hover:border-[#0D9488] transition-all flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center shrink-0 shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#0C1E30] text-lg">Safe & Supported</h3>
              <p className="text-sm text-slate-600 mt-1">
                Professional nursing and personal care that keeps you safe and confident every day.
              </p>
            </div>
          </div>

          <div className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-md hover:border-[#0D9488] transition-all flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center shrink-0 shadow-md">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-[#0C1E30] text-lg">Your Way</h3>
              <p className="text-sm text-slate-600 mt-1">
                Flexible scheduling and care preferences tailored specifically to your unique needs.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Detailed Quality Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div 
                key={idx}
                className="bg-[#FAF5ED] p-6 rounded-3xl border border-[#E6E0D5] shadow-md hover:border-[#0D9488] transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-[#0C1E30] bg-white px-3 py-1 rounded-full border border-[#E6E0D5]">
                    {p.badge}
                  </span>
                </div>
                <h3 className="text-lg font-serif font-bold text-[#0C1E30] mb-2">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};
