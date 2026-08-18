import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, Stethoscope, Home, Activity, ArrowRight, 
  Building2, Calendar, Search, ShieldCheck, MapPin, 
  CheckCircle2, UserCheck, Clock, Sparkles 
} from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onOpenChat: () => void;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onOpenChat,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [isMobile]);

  // Subtle scroll parallax: shifts content slightly slower than page scroll speed for premium depth
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const yContent = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 60]);
  const yCards = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 85]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.95]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onOpenChat();
    }
  };

  const handlePartnerClick = () => {
    const el = document.getElementById('capacity-form') || document.getElementById('partnership-model');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('care-organisations');
    }
  };

  const handleCapacityClick = () => {
    const el = document.getElementById('capacity-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onOpenBooking();
    }
  };

  return (
    <section 
      ref={heroRef}
      id="home" 
      className="relative overflow-hidden bg-[#FAF8F5] pt-8 pb-16 lg:pt-14 lg:pb-20 border-b border-[#E6E0D5]"
    >
      {/* ========================================================================= */}
      {/* LAYER 1: RESPONSIVE STRATEGY (Branded Ken Burns Image on Mobile vs Video on Desktop) */}
      {/* ========================================================================= */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        <div className="absolute inset-0 w-full h-full">
          {isMobile ? (
            /* Mobile: Branded Poster Image with Subtle Ken Burns Zoom Effect (No background video) */
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: [0.95, 1, 0.95] }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full z-0 flex items-center justify-center bg-[#FAF8F5]"
            >
              <img
                src="https://i.imgur.com/aFpWxyt.png"
                alt="Holistic In-Home Caregiver and Patient"
                className="w-full h-full object-contain object-center"
              />
            </motion.div>
          ) : (
            /* Desktop: Full Background Video with Fallback Poster */
            <>
              <img
                src="https://i.imgur.com/jUev7rr.jpeg"
                alt=""
                className={`absolute inset-0 z-10 w-full h-full object-cover object-[center_right] transition-opacity duration-1000 ${
                  videoLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              />

              <div className="absolute top-1/2 left-1/2 -translate-x-[calc(50%-10px)] -translate-y-1/2 w-[135%] lg:w-[115%] h-[135%] lg:h-[115%] min-w-[177.77vh] min-h-[56.25vw] aspect-video">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/_ZElAe48jbI?autoplay=1&mute=1&loop=1&playlist=_ZElAe48jbI&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&disablekb=1&enablejsapi=1&playsinline=1"
                  title="Holistic In-Home Care Hero Video"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  onLoad={() => {
                    setTimeout(() => setVideoLoaded(true), 1000);
                  }}
                  className="w-full h-full object-cover object-[center_right] border-0 pointer-events-none"
                  tabIndex={-1}
                />
              </div>
            </>
          )}

          {/* Invisible interactive blocker overlay to prevent any control popups */}
          <div className="absolute inset-0 z-20 pointer-events-auto bg-transparent" />
        </div>
      </div>

      {/* ========================================================================= */}
      {/* LAYER 2: CINEMATIC GRADIENT OVERLAY (Text Contrast & Soft Visual Blend)   */}
      {/* ========================================================================= */}
      {/* Horizontal gradient: semi-transparent on mobile for crystal clear image visibility, opaque on desktop */}
      <div 
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-[#FAF8F5]/75 sm:from-[#FAF8F5] via-[#FAF8F5]/40 sm:via-[#FAF8F5]/90 via-70% sm:via-45% lg:via-55% to-transparent"
        aria-hidden="true"
      />
      {/* Vertical subtle blends for seamless top header & bottom section transitions */}
      <div 
        className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-[#FAF8F5]/40 sm:from-[#FAF8F5]/80 via-transparent to-[#FAF8F5]/60 sm:to-[#FAF8F5]"
        aria-hidden="true"
      />
      {/* Ambient brand color illumination */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#0D9488]/10 rounded-full blur-3xl pointer-events-none z-[1]" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#0C1E30]/5 rounded-full blur-3xl pointer-events-none z-[1]" />

      {/* ========================================================================= */}
      {/* LAYER 3 & 4: HERO CONTENT, TYPOGRAPHY, CTAS & FLOATING UI CARDS          */}
      {/* ========================================================================= */}
      <motion.div 
        style={{ y: yContent, opacity: heroOpacity }}
        className="max-w-7xl mx-auto px-5 space-y-12 relative z-10"
      >
        
        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[520px] lg:min-h-[580px]">
          
          {/* Left Column: Core Positioning, Messaging & CTAs (in Negative Space) */}
          <div className="lg:col-span-7 space-y-6 text-left relative z-20">
            
            {/* Pill Badge */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C1E30]/8 text-[#0C1E30] border border-[#0C1E30]/15 text-xs font-bold tracking-wide uppercase shadow-xs backdrop-blur-xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#0D9488] animate-pulse" />
              <span>Service Delivery & Workforce Capacity Partner</span>
            </motion.div>

            {/* Primary Headline */}
            <motion.h1 
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-[#0C1E30] tracking-tight leading-[1.12]"
            >
              Reliable Care Capacity <span className="italic font-serif text-[#0D9488]">When You Need It.</span>
            </motion.h1>

            {/* Core Business Proposition */}
            <motion.p 
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-xl font-bold text-[#0C1E30] leading-snug border-l-4 border-[#0D9488] pl-4 py-1 bg-white/40 backdrop-blur-xs rounded-r-xl"
            >
              Holistic In-Home Care works alongside care organisations to provide the people, nursing and in-home services needed to keep care moving.
            </motion.p>

            {/* Hero Supporting Message */}
            <motion.p 
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-2xl font-normal"
            >
              Whether you need additional workforce capacity, ongoing service delivery, complex support or nursing expertise, Holistic provides experienced people and coordinated care to help your organisation meet the needs of the people you support.
            </motion.p>

            {/* Hero CTAs */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-2"
            >
              <button
                onClick={handlePartnerClick}
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] rounded-2xl bg-[#0C1E30] hover:bg-[#132d47] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#0C1E30]/20 transition-all flex items-center justify-center gap-2.5 cursor-pointer hover:scale-102 active:scale-98"
              >
                <span>PARTNER WITH US</span>
                <ArrowRight className="w-4 h-4 text-[#0D9488]" />
              </button>
              <button
                onClick={handleCapacityClick}
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer hover:shadow-lg hover:scale-102 active:scale-98"
              >
                <Calendar className="w-4 h-4" />
                <span>CHECK SERVICE CAPACITY</span>
              </button>
            </motion.div>

            {/* Verified Trust Strip */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs font-semibold text-[#0C1E30]"
            >
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Support at Home (SaH)</span>
              <span className="text-[#E6E0D5] hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> NDIS Provider</span>
              <span className="text-[#E6E0D5] hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> My Aged Care</span>
              <span className="text-[#E6E0D5] hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#0D9488]" /> Registered Nurses</span>
              <span className="text-[#E6E0D5] hidden sm:inline">•</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#0D9488]" /> SA • VIC • Darwin</span>
            </motion.div>

            {/* Quick Capacity Assistant Search Box */}
            <motion.div 
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="pt-1 max-w-xl"
            >
              <form onSubmit={handleSearch} className="relative flex items-center bg-white/95 rounded-2xl p-1.5 shadow-sm border border-[#E6E0D5] backdrop-blur-xs">
                <Search className="w-4 h-4 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ask our Capacity Assistant about services, staffing, or locations..."
                  className="w-full px-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden font-sans"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#0C1E30] hover:bg-slate-800 text-white text-xs font-bold shrink-0 transition-colors cursor-pointer"
                >
                  Ask Holistic
                </button>
              </form>
            </motion.div>

          </div>

          {/* Right Column: Absolutely Positioned Glassmorphism Floating Cards Over Negative Space (Hidden on Mobile) */}
          <motion.div 
            style={{ y: yCards }}
            className="hidden md:block lg:col-span-5 relative min-h-[460px] lg:min-h-[500px]"
          >
            {/* FLOATING CARD 1: Care Plan Updated (Top Right) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute top-6 right-2 lg:right-4 z-20 animate-float-1 glassmorphism p-4 rounded-2xl text-left max-w-xs transition-all hover:scale-102 cursor-default"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#0D9488]/15 border border-[#0D9488]/30 flex items-center justify-center shrink-0 text-[#0D9488] shadow-xs">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#0C1E30] block">Care Plan Updated</span>
                  <span className="text-[11px] text-slate-500 font-medium">Support at Home (SaH) Level 4</span>
                </div>
              </div>
            </motion.div>

            {/* FLOATING CARD 2: Caregiver Assigned (Middle Left of Video Focal Area) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="absolute top-1/2 -translate-y-1/2 left-2 lg:-left-4 z-20 animate-float-2 glassmorphism p-4 rounded-2xl text-left max-w-xs transition-all hover:scale-102 cursor-default"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#0C1E30]/10 border border-[#0C1E30]/20 flex items-center justify-center shrink-0 text-[#0C1E30] shadow-xs">
                  <UserCheck className="w-4.5 h-4.5 text-[#0D9488]" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#0C1E30] block">Caregiver Assigned</span>
                  <span className="text-[11px] text-slate-500 font-medium">RN Clinical Match & Roster</span>
                </div>
              </div>
            </motion.div>

            {/* FLOATING CARD 3: Visit Confirmed (Bottom Right) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute bottom-6 right-2 lg:right-6 z-20 animate-float-3 glassmorphism p-4 rounded-2xl text-left max-w-xs transition-all hover:scale-102 cursor-default"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 text-emerald-600 shadow-xs">
                  <Calendar className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#0C1E30] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Visit Confirmed
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">Adelaide Metro • 09:30 AM</span>
                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>

        {/* ========================================================================= */}
        {/* FOUR KEY CAPABILITIES (Immediately beneath hero messaging)               */}
        {/* ========================================================================= */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pt-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Capability 1 */}
            <div className="bg-[#FAF5ED]/95 backdrop-blur-xs p-5 rounded-2xl border border-[#E6E0D5] shadow-xs hover:border-[#0D9488] transition-all space-y-2 text-left group">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E6E0D5] text-[#0C1E30] group-hover:text-[#0D9488] group-hover:border-[#0D9488] flex items-center justify-center transition-colors">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-serif font-bold text-[#0C1E30]">Additional Workforce Capacity</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Extra people when your organisation needs more delivery capacity.
              </p>
            </div>

            {/* Capability 2 */}
            <div className="bg-[#FAF5ED]/95 backdrop-blur-xs p-5 rounded-2xl border border-[#E6E0D5] shadow-xs hover:border-[#0D9488] transition-all space-y-2 text-left group">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E6E0D5] text-[#0C1E30] group-hover:text-[#0D9488] group-hover:border-[#0D9488] flex items-center justify-center transition-colors">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-serif font-bold text-[#0C1E30]">Complex & High-Need Support</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Experienced support for consumers with more complex or higher support requirements.
              </p>
            </div>

            {/* Capability 3 */}
            <div className="bg-[#FAF5ED]/95 backdrop-blur-xs p-5 rounded-2xl border border-[#E6E0D5] shadow-xs hover:border-[#0D9488] transition-all space-y-2 text-left group">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E6E0D5] text-[#0C1E30] group-hover:text-[#0D9488] group-hover:border-[#0D9488] flex items-center justify-center transition-colors">
                <Stethoscope className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-serif font-bold text-[#0C1E30]">Nursing & Clinical Services</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Registered nursing and clinical capability when specialist support is required.
              </p>
            </div>

            {/* Capability 4 */}
            <div className="bg-[#FAF5ED]/95 backdrop-blur-xs p-5 rounded-2xl border border-[#E6E0D5] shadow-xs hover:border-[#0D9488] transition-all space-y-2 text-left group">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#E6E0D5] text-[#0C1E30] group-hover:text-[#0D9488] group-hover:border-[#0D9488] flex items-center justify-center transition-colors">
                <Home className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-serif font-bold text-[#0C1E30]">Home & Personal Care</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Reliable delivery of personal care, domestic assistance and in-home support.
              </p>
            </div>

          </div>
        </motion.div>

      </motion.div>
    </section>
  );
};
