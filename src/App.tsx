import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { B2BOverviewSections } from './components/B2BOverviewSections';
import { CareOrganisationsPage } from './components/CareOrganisationsPage';
import { ConsumersFamiliesPage } from './components/ConsumersFamiliesPage';
import { AboutPage } from './components/AboutPage';
import { ServicesSection } from './components/ServicesSection';
import { AutomatedScheduler } from './components/AutomatedScheduler';
import { CarePlanStudio } from './components/CarePlanStudio';
import { SARegionsSection } from './components/SARegionsSection';
import { SectionDivider } from './components/SectionDivider';
import { AiBookingChatbot } from './components/AiBookingChatbot';
import { ReferralModal } from './components/ReferralModal';
import { GoogleDriveCareVault } from './components/GoogleDriveCareVault';
import { StaffPoliciesPortal } from './components/StaffPoliciesPortal';
import { Footer } from './components/Footer';
import { SEOHead } from './components/SEOHead';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CareService } from './types';
import { Bot, Calendar, Sparkles, X, ArrowUp } from 'lucide-react';
import { subscribeAuth, staffLogout } from './utils/staffAuth';
import { User } from 'firebase/auth';
import { motion, useScroll } from 'motion/react';

const seoConfig: Record<string, { title: string; description: string }> = {
  home: {
    title: 'Holistic In-Home Care | Service Delivery & Care Capacity Partner',
    description: 'Holistic In-Home Care is a trusted service delivery and capacity partner for care organisations across South Australia, Victoria and Darwin. We provide in-home care, nursing and home support services, helping providers and case managers deliver reliable care when additional workforce or service capacity is needed.',
  },
  'care-organisations': {
    title: 'For Care Organisations & Support Coordinators | Holistic In-Home Care',
    description: 'Partner with Holistic In-Home Care to expand service capacity, manage Support at Home (SaH) programs, and ensure reliable nursing and care delivery.',
  },
  consumers: {
    title: 'Support for Consumers & Families | Holistic In-Home Care',
    description: 'Person-centred in-home care, nursing, personal support, and companionship designed around your independence and lifestyle.',
  },
  services: {
    title: 'Our Care Services | Holistic In-Home Care',
    description: 'Explore our comprehensive range of in-home care, nursing, clinical support, personal care, and home maintenance services.',
  },
  about: {
    title: 'About Us | Holistic In-Home Care',
    description: 'Learn about Holistic In-Home Care, our clinical governance, experienced care teams, and commitment to reliable support across South Australia, Victoria and Darwin.',
  },
  scheduler: {
    title: 'Bookings & Capacity Check | Holistic In-Home Care',
    description: 'Check service capacity and schedule in-home support visits with our secure booking system.',
  },
  'care-plan': {
    title: 'Care Plan Studio | Holistic In-Home Care',
    description: 'Build and customize your personalized in-home support plan with our interactive care plan builder.',
  },
  regions: {
    title: 'SA & Regional Coverage | Holistic In-Home Care',
    description: 'View our service coverage areas across metropolitan Adelaide, regional South Australia, Victoria, and Darwin.',
  },
  'ai-assistant': {
    title: 'AI Care & Partnerships Assistant | Holistic In-Home Care',
    description: 'Chat with our AI assistant to instantly check service availability, explore care options, and coordinate support packages.',
  },
  'drive-vault': {
    title: 'Google Drive Care Records Vault | Holistic In-Home Care',
    description: 'Securely manage, sync, and collaborate on care plans, clinical reports, and support agreements in Google Drive.',
  },
  'staff-portal': {
    title: 'Staff Portal & Policies Procedures Hub | Holistic In-Home Care',
    description: 'Secure staff portal for accessing clinical governance policies, Support at Home operating procedures, infection control protocols, and compliance logs.',
  },
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollActiveSection, setScrollActiveSection] = useState('home');
  const [isReferralOpen, setIsReferralOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // Floating AI Chat widget state
  const [isFloatingChatOpen, setIsFloatingChatOpen] = useState(false);
  const [initialAiQuery, setInitialAiQuery] = useState<string | undefined>(undefined);
  const [prefilledBookingService, setPrefilledBookingService] = useState<string | undefined>(undefined);

  const { scrollYProgress } = useScroll();

  React.useEffect(() => {
    const unsubscribe = subscribeAuth((user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    const handleGlobalScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleGlobalScroll, { passive: true });
    handleGlobalScroll();
    return () => window.removeEventListener('scroll', handleGlobalScroll);
  }, []);

  React.useEffect(() => {
    if (activeSection !== 'home') {
      setScrollActiveSection(activeSection);
      return;
    }

    const handleScroll = () => {
      const sections = [
        { id: 'home', navId: 'home' },
        { id: 'b2b-overview', navId: 'care-organisations' },
        { id: 'capability', navId: 'services' },
        { id: 'regions', navId: 'regions' },
        { id: 'capacity-form', navId: 'scheduler' },
      ];

      const scrollPosition = window.scrollY + 250;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollPosition) {
          setScrollActiveSection(sec.navId);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBookingWithService = (service?: CareService) => {
    if (service) {
      setPrefilledBookingService(service.title);
    }
    setActiveSection('scheduler');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAiConsultationWithService = (serviceTitle: string) => {
    setInitialAiQuery(`Tell me more about your ${serviceTitle} services and how our care organization can partner with Holistic.`);
    setActiveSection('ai-assistant');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentSeo = seoConfig[activeSection] || seoConfig.home;
  const isDashboard = activeSection === 'staff-portal';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-teal-500 selection:text-white">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-[#0D9488] origin-left z-50 pointer-events-none"
      />

      {/* Dynamic SEO Meta Tags */}
      <SEOHead
        title={currentSeo.title}
        description={currentSeo.description}
      />

      {/* Top Header (Hidden on dashboard / portal) */}
      {!isDashboard && (
        <Header
          activeSection={scrollActiveSection}
          setActiveSection={setActiveSection}
          onOpenBooking={() => handleNavigate('scheduler')}
          onOpenReferral={() => setIsReferralOpen(true)}
          currentUser={currentUser}
          onLogout={() => staffLogout()}
        />
      )}

      {/* Main Content Render with Error Boundary */}
      <main>
        <ErrorBoundary>
          {activeSection === 'home' && (
            <>
              <HeroSection
                onOpenBooking={() => {
                  const el = document.getElementById('capacity-form');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    handleNavigate('scheduler');
                  }
                }}
                onOpenChat={() => handleNavigate('ai-assistant')}
                onNavigate={handleNavigate}
              />
              <SectionDivider variant="curve" fromColor="#FAF8F5" toColor="#FAF5ED" />
              <B2BOverviewSections
                onOpenBooking={() => handleNavigate('scheduler')}
                onOpenReferral={() => setIsReferralOpen(true)}
                onNavigate={handleNavigate}
              />
              <SectionDivider variant="wave" fromColor="#FAF5ED" toColor="#FAF8F5" />
              <SARegionsSection />
            </>
          )}

          {activeSection === 'care-organisations' && (
            <CareOrganisationsPage
              onOpenBooking={() => handleNavigate('scheduler')}
              onOpenReferral={() => setIsReferralOpen(true)}
            />
          )}

          {activeSection === 'consumers' && (
            <ConsumersFamiliesPage
              onOpenBooking={() => handleNavigate('scheduler')}
              onOpenChat={() => handleNavigate('ai-assistant')}
            />
          )}

          {activeSection === 'services' && (
            <div className="py-12">
              <ServicesSection
                onSelectServiceForBooking={handleOpenBookingWithService}
                onOpenAiConsultation={handleOpenAiConsultationWithService}
              />
            </div>
          )}

          {activeSection === 'about' && (
            <AboutPage />
          )}

          {activeSection === 'scheduler' && (
            <div className="py-12">
              <AutomatedScheduler prefilledService={prefilledBookingService} />
            </div>
          )}

          {activeSection === 'care-plan' && (
            <div className="py-12">
              <CarePlanStudio />
            </div>
          )}

          {activeSection === 'regions' && (
            <div className="py-12">
              <SARegionsSection />
            </div>
          )}

          {activeSection === 'ai-assistant' && (
            <div className="py-12 max-w-7xl mx-auto px-5">
              <AiBookingChatbot
                onTriggerBooking={(service) => {
                  if (service) setPrefilledBookingService(service);
                  handleNavigate('scheduler');
                }}
                onTriggerCarePlan={() => handleNavigate('care-plan')}
                initialQuery={initialAiQuery}
              />
            </div>
          )}

          {activeSection === 'drive-vault' && (
            <div className="py-12">
              <GoogleDriveCareVault />
            </div>
          )}

          {activeSection === 'staff-portal' && (
            <div className="py-6">
              <StaffPoliciesPortal setActiveSection={setActiveSection} />
            </div>
          )}
        </ErrorBoundary>
      </main>

      {/* Referral Modal */}
      <ReferralModal
        isOpen={isReferralOpen}
        onClose={() => setIsReferralOpen(false)}
      />

      {/* Footer (Hidden on dashboard / portal) */}
      {!isDashboard && (
        <Footer
          onNavigate={handleNavigate}
          onOpenReferral={() => setIsReferralOpen(true)}
        />
      )}

      {/* Floating Quick AI & Booking Trigger Button (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {isFloatingChatOpen && (
          <div className="bg-slate-900 border border-teal-500/40 text-white p-4 rounded-2xl shadow-2xl max-w-sm w-80 space-y-3 text-xs animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span className="font-bold">Holistic Partnerships Assistant</span>
              </div>
              <button
                onClick={() => setIsFloatingChatOpen(false)}
                className="text-slate-400 hover:text-white text-xs"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Need to check service capacity or coordinate support staff for your organisation?
            </p>
            <div className="grid gap-2 pt-1">
              <button
                onClick={() => {
                  setIsFloatingChatOpen(false);
                  handleNavigate('home');
                  setTimeout(() => {
                    const el = document.getElementById('capacity-form');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="w-full py-2 bg-teal-600 hover:bg-teal-500 font-bold text-white rounded-xl text-center flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" /> Check Service Capacity
              </button>
              <button
                onClick={() => {
                  setIsFloatingChatOpen(false);
                  handleNavigate('ai-assistant');
                }}
                className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold rounded-xl text-center flex items-center justify-center gap-1.5 border border-slate-700"
              >
                <Bot className="w-3.5 h-3.5" /> Open AI Assistant
              </button>
            </div>
          </div>
        )}

        {showBackToTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3 rounded-full bg-slate-900 hover:bg-slate-800 text-teal-300 font-bold shadow-xl shadow-slate-900/30 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 border border-teal-500/30"
            aria-label="Back to Top"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={() => setIsFloatingChatOpen(!isFloatingChatOpen)}
          className="px-4 py-3 rounded-full bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-xl shadow-teal-600/30 flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 border border-teal-400/40"
          aria-label="Open AI Assistant"
        >
          <Bot className="w-5 h-5" />
          <span className="hidden sm:inline">Capacity Assistant</span>
        </button>
      </div>

    </div>
  );
};
