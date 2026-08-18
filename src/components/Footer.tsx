import React from 'react';
import { Heart, Phone, Mail, MapPin, ShieldCheck, ArrowUp, Building2, UserCheck, Calendar, Lock } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenReferral: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenReferral }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0C1E30] text-slate-200 pt-16 pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-5 space-y-12 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2.5 rounded-2xl shadow-md inline-block">
                <img 
                  src="https://www.holisticinhomecare.com.au/wp-content/uploads/2025/03/HIHC_logo_wtag-lrg-1-768x283.png" 
                  alt="Holistic In-Home Care - Right By You" 
                  className="h-12 sm:h-14 w-auto object-contain"
                />
              </div>
            </div>

            <div className="space-y-1 text-left">
              <p className="text-xs font-serif font-bold text-teal-300">
                Reliable Care Capacity When You Need It.
              </p>
              <p className="text-xs text-slate-300 leading-relaxed max-w-sm font-normal">
                Holistic In-Home Care works alongside care organisations to provide the people, nursing and in-home services needed to keep care moving.
              </p>
              <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase pt-1">
                People • Care • Communication — Right By You
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-teal-300 text-[11px] px-3 py-1 rounded-full font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-300" />
                Support at Home & NDIS Provider
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-teal-300 text-[11px] px-3 py-1 rounded-full font-semibold">
                Registered RN Clinical Oversight
              </span>
            </div>
          </div>

          {/* For Care Organisations Column */}
          <div className="space-y-3 text-xs text-left">
            <span className="font-bold text-white uppercase tracking-wider block text-[11px]">
              For Care Organisations
            </span>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => onNavigate('care-organisations')} className="hover:text-teal-300 transition-colors text-left cursor-pointer">
                  Capacity Partnerships
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('care-organisations')} className="hover:text-teal-300 transition-colors text-left cursor-pointer">
                  Workforce Extension
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('care-organisations')} className="hover:text-teal-300 transition-colors text-left cursor-pointer">
                  Support at Home (SaH)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('care-organisations')} className="hover:text-teal-300 transition-colors text-left cursor-pointer">
                  Hospital Discharge Transitions
                </button>
              </li>
              <li>
                <button onClick={onOpenReferral} className="hover:text-teal-300 transition-colors font-semibold text-teal-300 text-left cursor-pointer">
                  Submit B2B Capacity Intake →
                </button>
              </li>
            </ul>
          </div>

          {/* Services & Coverage Column */}
          <div className="space-y-3 text-xs text-left">
            <span className="font-bold text-white uppercase tracking-wider block text-[11px]">
              Services & Coverage
            </span>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-teal-300 transition-colors text-left cursor-pointer">
                  Personal Care & Daily Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-teal-300 transition-colors text-left cursor-pointer">
                  Nursing & Clinical Care (RN)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-teal-300 transition-colors text-left cursor-pointer">
                  Complex & Behaviour Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-teal-300 transition-colors text-left cursor-pointer">
                  Gardening & Home Maintenance
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('regions')} className="hover:text-teal-300 transition-colors text-left cursor-pointer">
                  SA, Victoria & Darwin Locations
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('staff-portal')} className="hover:text-teal-300 transition-colors text-slate-400 flex items-center gap-1 pt-1 cursor-pointer">
                  <Lock className="w-3 h-3 text-teal-400" /> Staff Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Official Locations & Contact */}
          <div className="space-y-3 text-xs text-left">
            <span className="font-bold text-white uppercase tracking-wider block text-[11px]">
              Our Locations & Contact
            </span>
            <div className="space-y-3 text-slate-300">
              <div>
                <span className="text-[11px] font-bold text-teal-300 block">South Australia Offices:</span>
                <p className="text-[11px] text-slate-400">Level 3, 1-3 Metro Parade, Mawson Lakes 5095</p>
                <p className="text-[11px] text-slate-400">2/3 Greenhill Road, Wayville 5034</p>
              </div>

              <div>
                <span className="text-[11px] font-bold text-teal-300 block">Victoria Office:</span>
                <p className="text-[11px] text-slate-400">Level 32, 367 Collins Street, Melbourne 3000</p>
              </div>

              <div className="pt-1 space-y-1.5 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                  <a href="tel:+61421906041" className="hover:text-teal-300 font-bold text-white">
                    +61 421 906 041
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                  <a href="mailto:admin@holisticinhomecare.com.au" className="hover:text-teal-300 text-slate-300">
                    admin@holisticinhomecare.com.au
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Holistic In-Home Care. All rights reserved. Support at Home (SaH) & NDIS Registered Provider.</p>

          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('staff-portal')}
              className="text-slate-400 hover:text-teal-300 transition-colors cursor-pointer"
            >
              Staff Portal
            </button>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-300 hover:text-teal-300 transition-colors font-semibold px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
