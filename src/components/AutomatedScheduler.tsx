import React, { useState } from 'react';
import { CareVisitBooking, CareService, ServiceCategory } from '../types';
import { CARE_SERVICES, SA_REGIONS } from '../data/servicesData';
import { 
  Calendar as CalendarIcon, Clock, MapPin, UserCheck, ShieldCheck, CheckCircle2, 
  Plus, AlertCircle, Trash2, Download, Filter, Sparkles, PhoneCall, Check
} from 'lucide-react';

interface AutomatedSchedulerProps {
  prefilledService?: string;
}

export const AutomatedScheduler: React.FC<AutomatedSchedulerProps> = ({ prefilledService }) => {
  // Mock active scheduled visits
  const [scheduledVisits, setScheduledVisits] = useState<CareVisitBooking[]>([
    {
      id: 'v-101',
      clientName: 'Margaret Evans',
      clientPhone: '0412 345 678',
      suburb: 'Mawson Lakes, SA',
      serviceId: 'wound-dressing',
      serviceTitle: 'Wound Dressing & Clinical Review',
      category: 'nursing',
      date: '2026-07-27',
      timeSlot: 'Morning (8am - 12pm)',
      fundingType: 'Support at Home (SaH)',
      assignedStaff: {
        name: 'RN Sarah Jenkins',
        role: 'Registered Nurse',
        rating: 4.9,
        avatar: 'https://images.unsplash.com/photo-1594824813570-78a33562633f?auto=format&fit=crop&q=80&w=200'
      },
      status: 'Confirmed',
      specialNotes: 'Post-hip surgery wound check. Webster-pak medication review.',
      createdAt: '2026-07-26'
    },
    {
      id: 'v-102',
      clientName: 'Arthur Campbell',
      clientPhone: '0422 987 654',
      suburb: 'Marion, SA',
      serviceId: 'personal-support',
      serviceTitle: 'Personal Support & Shower Assistance',
      category: 'home-care',
      date: '2026-07-28',
      timeSlot: 'Morning (8am - 12pm)',
      fundingType: 'Home Care Package (HCP)',
      assignedStaff: {
        name: 'David Chen',
        role: 'Senior Care Worker',
        rating: 4.8,
        avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200'
      },
      status: 'Scheduled',
      specialNotes: 'Morning shower routine and breakfast preparation.',
      createdAt: '2026-07-25'
    }
  ]);

  // Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('nursing');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(prefilledService ? CARE_SERVICES.find(s => s.title.includes(prefilledService))?.id || 'medication-administration' : 'medication-administration');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [suburb, setSuburb] = useState('Mawson Lakes, SA');
  const [selectedDate, setSelectedDate] = useState('2026-07-29');
  const [timeSlot, setTimeSlot] = useState<'Morning (8am - 12pm)' | 'Afternoon (12pm - 4pm)' | 'Evening (4pm - 8pm)' | 'Flexible'>('Morning (8am - 12pm)');
  const [fundingType, setFundingType] = useState<'Support at Home (SaH)' | 'Home Care Package (HCP)' | 'NDIS' | 'Private Funding'>('Support at Home (SaH)');
  const [specialNotes, setSpecialNotes] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Filter state for scheduled visits list
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Handle Form Submit
  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !selectedDate) return;

    const matchedService = CARE_SERVICES.find(s => s.id === selectedServiceId) || CARE_SERVICES[0];

    // Mock staff assignment based on service category
    let staffName = 'RN Sarah Jenkins';
    let staffRole = 'Registered Nurse';
    if (matchedService.category === 'home-care') {
      staffName = 'David Chen';
      staffRole = 'Support Worker';
    } else if (matchedService.category === 'allied-health') {
      staffName = 'Emily Taylor';
      staffRole = 'Occupational Therapist';
    }

    const newBooking: CareVisitBooking = {
      id: `v-${Date.now()}`,
      clientName,
      clientPhone,
      suburb,
      serviceId: matchedService.id,
      serviceTitle: matchedService.title,
      category: matchedService.category,
      date: selectedDate,
      timeSlot,
      fundingType,
      assignedStaff: {
        name: staffName,
        role: staffRole,
        rating: 4.9,
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200'
      },
      status: 'Confirmed',
      specialNotes,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setScheduledVisits(prev => [newBooking, ...prev]);
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setIsModalOpen(false);
      // Reset form
      setClientName('');
      setClientPhone('');
      setSpecialNotes('');
    }, 1800);
  };

  const handleCancelVisit = (id: string) => {
    if (confirm('Are you sure you want to cancel this scheduled visit?')) {
      setScheduledVisits(prev => prev.filter(v => v.id !== id));
    }
  };

  const handleExportICal = (visit: CareVisitBooking) => {
    const icalContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Holistic In-Home Care SA//NONSGML v1.0//EN
BEGIN:VEVENT
SUMMARY:Holistic Care Visit - ${visit.serviceTitle}
DESCRIPTION:Client: ${visit.clientName}\\nService: ${visit.serviceTitle}\\nFunding: ${visit.fundingType}\\nStaff: ${visit.assignedStaff?.name || 'Assigned Nurse'}
LOCATION:${visit.suburb}
DTSTART:${visit.date.replace(/-/g, '')}T080000Z
DTEND:${visit.date.replace(/-/g, '')}T120000Z
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icalContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `holistic-visit-${visit.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredVisits = filterStatus === 'all' 
    ? scheduledVisits 
    : scheduledVisits.filter(v => v.status.toLowerCase() === filterStatus.toLowerCase());

  return (
    <section id="scheduler" className="py-20 bg-white/30 backdrop-blur-md relative border-t border-white/60">
      <div className="max-w-7xl mx-auto px-5 space-y-10 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold tracking-widest text-teal-800 uppercase bg-[#FAF5ED] backdrop-blur-md px-3.5 py-1 rounded-full border border-white shadow-xs">
              Automated Visit Dispatch & Calendar
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Automated <span className="text-teal-700">Care Scheduler</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-normal">
              Schedule nursing assessments, respite care, or personal support visits across South Australia. Automated staffing matching ensures certified local care workers.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white font-extrabold text-sm shadow-xl shadow-teal-600/25 hover:shadow-2xl transition-all flex items-center gap-2 shrink-0 border border-white/20"
          >
            <Plus className="w-5 h-5" />
            <span>Schedule New Care Visit</span>
          </button>
        </div>

        {/* Live Calendar & Visit Dashboard Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Left Column: Scheduled Visit List */}
          <div className="lg:col-span-8 bg-[#FAF5ED] backdrop-blur-xl rounded-3xl border border-[#E6E0D5] p-6 sm:p-8 shadow-2xl shadow-slate-200/50 space-y-6">
            
            {/* Filter bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-white/60">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
                <CalendarIcon className="w-5 h-5 text-teal-700" />
                <h3>Upcoming Scheduled Visits ({scheduledVisits.length})</h3>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <Filter className="w-3.5 h-3.5 text-slate-500" />
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-3.5 py-1.5 rounded-full font-bold transition-all ${
                    filterStatus === 'all' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-700 hover:bg-[#FAF5ED]'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterStatus('confirmed')}
                  className={`px-3.5 py-1.5 rounded-full font-bold transition-all ${
                    filterStatus === 'confirmed' ? 'bg-teal-700 text-white shadow-md' : 'text-slate-700 hover:bg-[#FAF5ED]'
                  }`}
                >
                  Confirmed
                </button>
              </div>
            </div>

            {/* Visit Cards */}
            {filteredVisits.length === 0 ? (
              <div className="text-center py-12 text-slate-500 space-y-3">
                <CalendarIcon className="w-12 h-12 text-slate-400 mx-auto" />
                <p className="font-semibold text-base">No scheduled visits matching this filter.</p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-4 py-2 bg-teal-600 text-white font-bold text-xs rounded-2xl shadow-md"
                >
                  Schedule First Visit
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredVisits.map((visit) => (
                  <div
                    key={visit.id}
                    className="p-5 rounded-2xl border border-[#E6E0D5] bg-[#FAF5ED] backdrop-blur-md hover:bg-white/90 transition-all shadow-xs space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-teal-900 bg-[#FAF5ED] backdrop-blur-md px-3 py-0.5 rounded-full border border-white">
                            {visit.fundingType}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">• {visit.suburb}</span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900 mt-1">
                          {visit.serviceTitle}
                        </h4>
                        <p className="text-xs text-slate-600">Client: <span className="font-semibold text-slate-800">{visit.clientName}</span> ({visit.clientPhone})</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-800 border border-emerald-300 text-xs font-bold flex items-center gap-1 backdrop-blur-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Confirmed
                        </span>
                      </div>
                    </div>

                    {/* Date, Time & Staff */}
                    <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-white/60 text-xs">
                      <div className="flex items-center gap-2 text-slate-700">
                        <Clock className="w-4 h-4 text-teal-600" />
                        <span className="font-semibold">{visit.date}</span>
                        <span className="text-slate-500 font-medium">({visit.timeSlot})</span>
                      </div>

                      {visit.assignedStaff && (
                        <div className="flex items-center gap-2">
                          <img
                            src={visit.assignedStaff.avatar}
                            alt={visit.assignedStaff.name}
                            className="w-6 h-6 rounded-full object-cover border border-white shadow-xs"
                          />
                          <div>
                            <span className="font-bold text-slate-900">{visit.assignedStaff.name}</span>
                            <span className="text-[11px] text-slate-500 block font-medium">{visit.assignedStaff.role}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {visit.specialNotes && (
                      <p className="text-xs text-slate-600 italic bg-[#FAF5ED] backdrop-blur-xs p-2.5 rounded-xl border border-[#E6E0D5]">
                        Note: "{visit.specialNotes}"
                      </p>
                    )}

                    {/* Visit Actions */}
                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => handleExportICal(visit)}
                        className="text-xs font-bold text-teal-700 hover:text-teal-900 flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" /> Download Calendar File (.ics)
                      </button>

                      <button
                        onClick={() => handleCancelVisit(visit.id)}
                        className="text-xs text-rose-600 hover:text-rose-800 font-bold flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Cancel Visit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: SA Regional Staff Matching & Quick Info */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Registered Care Team Highlight */}
            <div className="bg-slate-900/85 backdrop-blur-2xl text-white rounded-3xl p-6 shadow-2xl border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-teal-300 font-bold text-sm">
                <ShieldCheck className="w-5 h-5 text-teal-300" />
                <span>SA Local Staff Matcher</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed font-normal">
                Our automated engine matches registered nurses and qualified care workers located within 15km of your client’s suburb in South Australia.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/15 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-200 font-bold shrink-0">
                    RN
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Registered Nurses (RN)</span>
                    <span className="text-[11px] text-slate-300">Clinical reviews, wound dressing, medication admin</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/15 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-200 font-bold shrink-0">
                    PC
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Personal Care & Support Workers</span>
                    <span className="text-[11px] text-slate-300">Showering, domestic assistance, respite, transport</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/15 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-200 font-bold shrink-0">
                    AH
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Allied Health Specialists</span>
                    <span className="text-[11px] text-slate-300">Occupational therapists & speech pathologists</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-center">
                <a
                  href="tel:+61421906041"
                  className="inline-flex items-center gap-2 text-xs font-bold text-teal-300 hover:text-white transition-colors"
                >
                  <PhoneCall className="w-4 h-4" /> Need phone dispatch? Call +61 421 906 041
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Booking Form Modal - Frosted Glass */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF5ED] backdrop-blur-2xl rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-[#E6E0D5] space-y-6">
            
            <div className="flex items-center justify-between border-b border-[#E6E0D5] pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Schedule In-Home Care Visit</h3>
                <p className="text-xs text-slate-500 font-medium">Automated dispatch & staff matching for South Australia</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#FAF5ED] backdrop-blur-md text-slate-700 hover:bg-white flex items-center justify-center font-bold text-sm border border-white"
              >
                ✕
              </button>
            </div>

            {bookingSuccess ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">Visit Scheduled Successfully!</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto font-medium">
                  Matched local care worker assigned. An SMS and calendar confirmation have been prepared.
                </p>
              </div>
            ) : (
              <form onSubmit={handleScheduleVisit} className="space-y-4">
                
                {/* Category & Service Selection */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Care Category</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => {
                        const cat = e.target.value as ServiceCategory;
                        setSelectedCategory(cat);
                        const firstInCat = CARE_SERVICES.find(s => s.category === cat);
                        if (firstInCat) setSelectedServiceId(firstInCat.id);
                      }}
                      className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-semibold"
                    >
                      <option value="home-care">Home Care Services</option>
                      <option value="nursing">Nursing Services</option>
                      <option value="allied-health">Allied Health Services</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Specific Service</label>
                    <select
                      value={selectedServiceId}
                      onChange={(e) => setSelectedServiceId(e.target.value)}
                      className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-semibold"
                    >
                      {CARE_SERVICES.filter(s => s.category === selectedCategory).map(s => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Client Info */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Client Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Margaret Evans"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Contact Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0412 345 678"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                    />
                  </div>
                </div>

                {/* Suburb & Funding */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">SA Suburb / Postcode</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mawson Lakes, SA"
                      value={suburb}
                      onChange={(e) => setSuburb(e.target.value)}
                      className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Funding Type</label>
                    <select
                      value={fundingType}
                      onChange={(e) => setFundingType(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-semibold"
                    >
                      <option value="Support at Home (SaH)">Support at Home (SaH)</option>
                      <option value="Home Care Package (HCP)">Home Care Package (HCP)</option>
                      <option value="NDIS">NDIS Funded</option>
                      <option value="Private Funding">Private Funding</option>
                    </select>
                  </div>
                </div>

                {/* Date & Time Slot */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Visit Date *</label>
                    <input
                      type="date"
                      required
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">Time Slot Window</label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-semibold"
                    >
                      <option value="Morning (8am - 12pm)">Morning (8am - 12pm)</option>
                      <option value="Afternoon (12pm - 4pm)">Afternoon (12pm - 4pm)</option>
                      <option value="Evening (4pm - 8pm)">Evening (4pm - 8pm)</option>
                      <option value="Flexible">Flexible / Anytime</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Special Clinical or Entry Instructions</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Key in lockbox 1234. Client has mobility frame."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-600 hover:bg-[#FAF5ED]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-lg shadow-teal-600/20 border border-white/20"
                  >
                    Confirm & Dispatch Visit
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}
    </section>
  );
};
