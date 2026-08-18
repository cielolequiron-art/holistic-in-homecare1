import React, { useState } from 'react';
import { ShieldCheck, Check, Send, PhoneCall, Building2 } from 'lucide-react';

interface ReferralModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReferralModal: React.FC<ReferralModalProps> = ({ isOpen, onClose }) => {
  const [referrerType, setReferrerType] = useState('Support Coordinator / Case Manager');
  const [referrerName, setReferrerName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [referrerEmail, setReferrerEmail] = useState('');
  const [referrerPhone, setReferrerPhone] = useState('');
  
  const [clientName, setClientName] = useState('');
  const [clientSuburb, setClientSuburb] = useState('');
  const [fundingType, setFundingType] = useState('Support at Home (SaH)');
  const [serviceRequired, setServiceRequired] = useState('Nursing & Clinical Assessment');
  const [notes, setNotes] = useState('');

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FAF5ED] backdrop-blur-2xl rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-[#E6E0D5] space-y-6">
        
        <div className="flex items-center justify-between border-b border-[#E6E0D5] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-500/10 backdrop-blur-md border border-teal-200 text-teal-800 flex items-center justify-center font-bold shadow-xs">
              <Building2 className="w-5 h-5 text-teal-700" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Support Coordinator & GP Referral</h3>
              <p className="text-xs text-slate-500 font-medium">Holistic In-Home Care South Australia</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#FAF5ED] backdrop-blur-md text-slate-700 hover:bg-white flex items-center justify-center font-bold text-sm border border-white"
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <Check className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-slate-900">Referral Received!</h4>
            <p className="text-xs text-slate-600 max-w-md mx-auto font-medium">
              Our South Australia intake care manager will review the client details and respond within 2 business hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="p-3.5 bg-[#FAF5ED] backdrop-blur-md rounded-2xl border border-[#E6E0D5] text-xs text-teal-900 space-y-1 shadow-2xs">
              <span className="font-bold block">Service Commitment:</span>
              <p className="text-[11px] font-medium text-slate-700">We acknowledge all referrals within 2 hours. Fast-track registered nurse visits available for urgent post-hospital discharges in Adelaide.</p>
            </div>

            {/* Referrer Details */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">1. Referrer Information</span>
              
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-800 mb-1">Your Role *</label>
                  <select
                    value={referrerType}
                    onChange={(e) => setReferrerType(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-semibold"
                  >
                    <option value="Support Coordinator / Case Manager">Support Coordinator / Case Manager</option>
                    <option value="GP / Medical Officer">GP / Medical Officer</option>
                    <option value="Hospital Discharge Planner">Hospital Discharge Planner</option>
                    <option value="Family Member / Next of Kin">Family Member / Next of Kin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-800 mb-1">Organisation / Practice</label>
                  <input
                    type="text"
                    placeholder="e.g. Health SA / MyAgedCare Partner"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-800 mb-1">Referrer Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jessica Miller"
                    value={referrerName}
                    onChange={(e) => setReferrerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-800 mb-1">Email or Phone *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. jessica@organisation.org.au"
                    value={referrerEmail}
                    onChange={(e) => setReferrerEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Client Details */}
            <div className="space-y-2 pt-2 border-t border-[#E6E0D5]">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">2. Client & Service Requirements</span>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-800 mb-1">Client Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Robert Smith"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-800 mb-1">Client SA Suburb / Postcode *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Elizabeth, SA 5112"
                    value={clientSuburb}
                    onChange={(e) => setClientSuburb(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-800 mb-1">Funding Type</label>
                  <select
                    value={fundingType}
                    onChange={(e) => setFundingType(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-semibold"
                  >
                    <option value="Support at Home (SaH)">Support at Home (SaH)</option>
                    <option value="Home Care Package (HCP)">Home Care Package (HCP)</option>
                    <option value="NDIS Plan">NDIS Plan</option>
                    <option value="Private Funding">Private Funding</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-800 mb-1">Primary Care Service Needed</label>
                  <select
                    value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-semibold"
                  >
                    <option value="Nursing & Clinical Assessment">Nursing & Clinical Assessment</option>
                    <option value="Medication Administration">Medication Administration</option>
                    <option value="Wound Care & Dressing">Wound Care & Dressing</option>
                    <option value="Personal Support & Showering">Personal Support & Showering</option>
                    <option value="Respite Care">Respite Care</option>
                    <option value="Domestic Assistance">Domestic Assistance</option>
                    <option value="Occupational Therapy">Occupational Therapy</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-800 mb-1">Referral Notes / Care Goals</label>
                <textarea
                  rows={2}
                  placeholder="Provide context regarding mobility, clinical urgency, or preferred care days..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] text-xs text-slate-800 font-medium"
                />
              </div>
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-600 hover:bg-[#FAF5ED]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-lg shadow-teal-600/20 flex items-center gap-1.5 border border-white/20"
              >
                <Send className="w-3.5 h-3.5" /> Submit Referral
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
