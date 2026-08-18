import React, { useState } from 'react';
import { CARE_SERVICES } from '../data/servicesData';
import { CareService, ServiceCategory } from '../types';
import { 
  Heart, Home, RefreshCw, Car, Users, Wrench, Archive, Trash2, 
  Pill, ClipboardCheck, Activity, Droplet, Brain, UserCheck, MessageSquare,
  Check, ArrowRight, Calendar, Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesSectionProps {
  onSelectServiceForBooking: (service: CareService) => void;
  onOpenAiConsultation: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForBooking,
  onOpenAiConsultation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategory>('all');

  // Map string icon names to Lucide icon components
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart': return <Heart className="w-5 h-5" />;
      case 'Home': return <Home className="w-5 h-5" />;
      case 'RefreshCw': return <RefreshCw className="w-5 h-5" />;
      case 'Car': return <Car className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'Wrench': return <Wrench className="w-5 h-5" />;
      case 'Archive': return <Archive className="w-5 h-5" />;
      case 'Trash2': return <Trash2 className="w-5 h-5" />;
      case 'Pill': return <Pill className="w-5 h-5" />;
      case 'ClipboardCheck': return <ClipboardCheck className="w-5 h-5" />;
      case 'Activity': return <Activity className="w-5 h-5" />;
      case 'Droplet': return <Droplet className="w-5 h-5" />;
      case 'Brain': return <Brain className="w-5 h-5" />;
      case 'UserCheck': return <UserCheck className="w-5 h-5" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5" />;
      default: return <Heart className="w-5 h-5" />;
    }
  };

  const filteredServices = selectedCategory === 'all' 
    ? CARE_SERVICES 
    : CARE_SERVICES.filter(s => s.category === selectedCategory);

  const homeCareServices = CARE_SERVICES.filter(s => s.category === 'home-care');
  const nursingServices = CARE_SERVICES.filter(s => s.category === 'nursing');
  const alliedHealthServices = CARE_SERVICES.filter(s => s.category === 'allied-health');

  return (
    <section id="services" className="py-20 bg-[#FAF8F5] relative border-y border-[#E6E0D5]">
      <div className="max-w-7xl mx-auto px-5 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3"
        >
          <span className="text-xs font-bold tracking-widest text-[#0D9488] uppercase bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
            Support at Home & Clinical Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0C1E30] tracking-tight">
            Our Comprehensive <span className="italic font-serif text-[#0D9488]">Care Services</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-normal">
            All services are delivered in accordance with the SaH care plan created by your team and the client. We follow and reinforce the plan, supporting each client at a pace that feels safe, comfortable, and respectful to their needs.
          </p>
        </motion.div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-12 p-1.5 bg-white rounded-full border border-[#E6E0D5] max-w-fit mx-auto shadow-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0C1E30] text-white shadow-md'
                : 'text-slate-700 hover:bg-[#FAF5ED]'
            }`}
          >
            All Services ({CARE_SERVICES.length})
          </button>
          <button
            onClick={() => setSelectedCategory('home-care')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === 'home-care'
                ? 'bg-[#0D9488] text-white shadow-md'
                : 'text-[#0C1E30] hover:bg-[#FAF5ED]'
            }`}
          >
            Home Care Services ({homeCareServices.length})
          </button>
          <button
            onClick={() => setSelectedCategory('nursing')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === 'nursing'
                ? 'bg-[#0D9488] text-white shadow-md'
                : 'text-[#0C1E30] hover:bg-[#FAF5ED]'
            }`}
          >
            Nursing Services ({nursingServices.length})
          </button>
          <button
            onClick={() => setSelectedCategory('allied-health')}
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === 'allied-health'
                ? 'bg-[#0D9488] text-white shadow-md'
                : 'text-[#0C1E30] hover:bg-[#FAF5ED]'
            }`}
          >
            Allied Health Services ({alliedHealthServices.length})
          </button>
        </div>

        {/* Section View rendering */}
        {selectedCategory === 'all' ? (
          <div className="space-y-16">
            {/* 1. Home Care Services */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#E6E0D5]">
                <div className="w-10 h-10 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center font-bold shadow-md">
                  <Home className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#0C1E30]">Home Care Services</h3>
                  <p className="text-xs text-slate-500 font-medium">Personalized daily support, domestic help, transport & maintenance</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {homeCareServices.map(service => (
                  <ServiceCard 
                    key={service.id} 
                    service={service} 
                    onBook={onSelectServiceForBooking}
                    onConsult={onOpenAiConsultation}
                    renderIcon={renderIcon}
                  />
                ))}
              </div>
            </motion.div>

            {/* 2. Nursing Services */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#E6E0D5]">
                <div className="w-10 h-10 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center font-bold shadow-md">
                  <Pill className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#0C1E30]">Nursing Services</h3>
                  <p className="text-xs text-slate-500 font-medium">Clinical care, medication, wound management, and chronic condition monitoring</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {nursingServices.map(service => (
                  <ServiceCard 
                    key={service.id} 
                    service={service} 
                    onBook={onSelectServiceForBooking}
                    onConsult={onOpenAiConsultation}
                    renderIcon={renderIcon}
                  />
                ))}
              </div>
            </motion.div>

            {/* 3. Allied Health Services */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#E6E0D5]">
                <div className="w-10 h-10 rounded-2xl bg-[#0D9488] text-white flex items-center justify-center font-bold shadow-md">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#0C1E30]">Allied Health Services</h3>
                  <p className="text-xs text-slate-500 font-medium">Occupational therapy and speech therapy for independence and communication</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                {alliedHealthServices.map(service => (
                  <ServiceCard 
                    key={service.id} 
                    service={service} 
                    onBook={onSelectServiceForBooking}
                    onConsult={onOpenAiConsultation}
                    renderIcon={renderIcon}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                onBook={onSelectServiceForBooking}
                onConsult={onOpenAiConsultation}
                renderIcon={renderIcon}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

interface ServiceCardProps {
  service: CareService;
  onBook: (service: CareService) => void;
  onConsult: (title: string) => void;
  renderIcon: (name: string) => React.ReactNode;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onBook, onConsult, renderIcon }) => {
  return (
    <div className="bg-[#FAF5ED] backdrop-blur-xl rounded-3xl border border-[#E6E0D5] shadow-xl shadow-slate-200/50 hover:bg-white/75 hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      <div className="p-6 space-y-4">
        {/* Icon & Title */}
        <div className="flex items-start justify-between gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 text-white flex items-center justify-center group-hover:scale-110 transition-transform shrink-0 shadow-md shadow-teal-600/20 border border-white/30">
            {renderIcon(service.icon)}
          </div>
          {service.sahCode && (
            <span className="text-[10px] font-bold text-slate-600 bg-[#FAF5ED] backdrop-blur-md px-2.5 py-1 rounded-full border border-[#E6E0D5] uppercase">
              {service.sahCode}
            </span>
          )}
        </div>

        <div>
          <h4 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
            {service.title}
          </h4>
          <p className="text-xs text-slate-500 font-medium mt-0.5">{service.tagline}</p>
        </div>

        {/* Why This Matters Callout Box */}
        <div className="p-3.5 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-700 space-y-1 shadow-xs">
          <span className="font-bold text-teal-800 block">Why This Matters:</span>
          <p className="leading-relaxed text-[12px]">{service.whyItMatters}</p>
        </div>

        {/* Benefits Checklist */}
        <div className="space-y-1.5 pt-1">
          <span className="text-xs font-bold text-slate-900 block">Benefits:</span>
          <ul className="space-y-1.5 text-xs text-slate-600">
            {service.benefits.map((b, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                <span className="leading-tight">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="p-4 bg-white/40 backdrop-blur-md border-t border-[#E6E0D5] flex items-center justify-between gap-2">
        <button
          onClick={() => onConsult(service.title)}
          className="text-xs font-bold text-slate-600 hover:text-teal-700 flex items-center gap-1 hover:underline"
        >
          <Sparkles className="w-3.5 h-3.5 text-teal-600" />
          <span>Ask AI</span>
        </button>

        <button
          onClick={() => onBook(service)}
          className="px-4 py-2 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition-all flex items-center gap-1.5 border border-white/20"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Visit</span>
        </button>
      </div>
    </div>
  );
};
