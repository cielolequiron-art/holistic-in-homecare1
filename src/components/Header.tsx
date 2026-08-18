import React, { useState } from 'react';
import { Phone, Calendar, Menu, X, Shield, Building2, Heart, ArrowRight, UserCheck, Lock } from 'lucide-react';
import { User } from 'firebase/auth';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenBooking: () => void;
  onOpenReferral: () => void;
  currentUser?: User | null;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  onOpenBooking,
  onOpenReferral,
  currentUser,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simplified primary public navigation as requested
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'care-organisations', label: 'For Care Organisations' },
    { id: 'consumers', label: 'For Consumers & Families' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'regions', label: 'Coverage' },
  ];

  const handleNavClick = (id: string) => {
    if (activeSection === 'home') {
      let targetId = id;
      if (id === 'care-organisations') targetId = 'b2b-overview';
      else if (id === 'services') targetId = 'capability';
      else if (id === 'consumers') targetId = 'audience-pathways';
      else if (id === 'about') targetId = 'human-connection';
      else if (id === 'regions') targetId = 'regions';
      else if (id === 'home') targetId = 'home';

      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setMobileMenuOpen(false);
        return;
      }
    }
    setActiveSection(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-xl border-b border-[#E6E0D5]/80 shadow-xs transition-all">
      {/* Top Announcement Bar: Deep Navy & Teal accent */}
      <div className="bg-[#0C1E30] text-white text-xs py-2 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-slate-200">
            <span className="inline-flex items-center gap-1.5 bg-teal-500/20 text-teal-300 border border-teal-400/30 px-2.5 py-0.5 rounded-full font-semibold text-[11px]">
              <Shield className="w-3 h-3 text-teal-400" /> Trusted Service Delivery & Capacity Partner
            </span>
            <span className="hidden md:inline text-slate-300 font-medium">
              Support at Home (SaH) • NDIS • My Aged Care • SA, Victoria & Darwin
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <a href="tel:+61421906041" className="flex items-center gap-1.5 text-teal-300 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5" /> +61 421 906 041
            </a>
            <span className="text-white/20 hidden sm:inline">|</span>
            <button 
              onClick={() => setActiveSection('staff-portal')} 
              className="text-slate-300 hover:text-white flex items-center gap-1 text-[11px] transition-colors"
            >
              <Lock className="w-3 h-3 text-teal-400" /> Staff Portal
            </button>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex items-center justify-between h-20">
          {/* Official Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <img 
              src="https://www.holisticinhomecare.com.au/wp-content/uploads/2025/03/HIHC_logo_wtag-lrg-1-768x283.png" 
              alt="Holistic In-Home Care - Right By You" 
              className="h-12 sm:h-14 w-auto object-contain group-hover:scale-102 transition-transform"
            />
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/70 p-1.5 rounded-2xl border border-[#E6E0D5] shadow-xs">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#0C1E30] text-white shadow-sm font-bold'
                      : 'text-slate-700 hover:text-[#0C1E30] hover:bg-[#FAF5ED]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenReferral}
              className="px-4 py-2.5 rounded-2xl text-xs font-bold text-[#0C1E30] bg-white hover:bg-slate-100 border border-[#E6E0D5] shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-teal-700" /> Partner With Us
            </button>
            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-2 cursor-pointer hover:shadow-lg"
            >
              <Calendar className="w-4 h-4" /> Check Service Capacity
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="px-3.5 py-2 rounded-xl bg-[#0D9488] text-white text-xs font-bold sm:hidden flex items-center gap-1 cursor-pointer"
            >
              Capacity
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 bg-white border border-[#E6E0D5]"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E6E0D5] bg-[#FAF8F5] px-5 pt-4 pb-6 space-y-3 shadow-2xl animate-in fade-in slide-in-from-top-2">
          <div className="grid gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold flex items-center justify-between transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#0C1E30] text-white font-bold'
                    : 'text-slate-800 hover:bg-white'
                }`}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="pt-3 border-t border-[#E6E0D5] flex flex-col gap-3">
            <a href="tel:+61421906041" className="flex items-center gap-2 text-sm font-bold text-[#0C1E30]">
              <Phone className="w-4 h-4 text-[#0D9488]" /> +61 421 906 041
            </a>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onOpenReferral();
                  setMobileMenuOpen(false);
                }}
                className="py-3 rounded-xl bg-white border border-[#E6E0D5] text-[#0C1E30] text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Building2 className="w-3.5 h-3.5 text-teal-700" /> Partner With Us
              </button>
              <button
                onClick={() => {
                  setActiveSection('staff-portal');
                  setMobileMenuOpen(false);
                }}
                className="py-3 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5" /> Staff Login
              </button>
            </div>
            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
            >
              <Calendar className="w-4 h-4" /> CHECK SERVICE CAPACITY
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

