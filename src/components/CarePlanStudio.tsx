import React, { useState } from 'react';
import { PersonalizedCarePlan } from '../types';
import { INITIAL_CARE_PLAN } from '../data/servicesData';
import { 
  FileText, Sparkles, RefreshCw, CheckCircle2, AlertCircle, Plus, 
  Calendar, User, DollarSign, Download, Printer, Heart, Activity, Clock
} from 'lucide-react';

export const CarePlanStudio: React.FC = () => {
  const [carePlan, setCarePlan] = useState<PersonalizedCarePlan>(INITIAL_CARE_PLAN);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'plan' | 'logs' | 'ai-updater'>('plan');

  // AI Care Plan Generator Form State
  const [clientName, setClientName] = useState(carePlan.clientName);
  const [suburb, setSuburb] = useState(carePlan.suburb);
  const [age, setAge] = useState(carePlan.age.toString());
  const [fundingType, setFundingType] = useState(carePlan.fundingType);
  const [primaryConditions, setPrimaryConditions] = useState('Post-surgical hip recovery, mild osteoarthritis');
  const [careGoalsInput, setCareGoalsInput] = useState('Achieve complete wound healing, maintain safe indoor transfers, zero medication errors');
  const [recentChanges, setRecentChanges] = useState('Client recently reported mild instability when standing in morning; family requests additional OT assessment and shower support.');

  // New Note Form State
  const [newLogNote, setNewLogNote] = useState('');
  const [newLogAuthor, setNewLogAuthor] = useState('Family Coordinator / RN');
  const [generationStep, setGenerationStep] = useState<number>(1);

  const handleGenerateCarePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setGenerationStep(1);

    const stepInterval = setInterval(() => {
      setGenerationStep(prev => (prev < 3 ? prev + 1 : 3));
    }, 700);

    try {
      const res = await fetch('/api/generate-care-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName,
          suburb,
          age,
          fundingType,
          primaryConditions,
          careGoals: careGoalsInput,
          recentChanges,
        }),
      });

      const data = await res.json();
      if (data.success && data.carePlan) {
        setGenerationStep(3);
        const generated = data.carePlan;
        
        const updatedPlan: PersonalizedCarePlan = {
          id: `cp-${Date.now()}`,
          clientName,
          age: parseInt(age) || 80,
          suburb,
          fundingType,
          summaryTitle: generated.summaryTitle || 'Personalized In-Home Care Plan',
          clientOverview: generated.clientOverview || 'Updated client profile and health goals.',
          recommendedServices: generated.recommendedServices || carePlan.recommendedServices,
          careGoals: (generated.careGoals || []).map((g: any, idx: number) => ({
            id: `g-${idx}`,
            goal: g.goal,
            actionItems: g.actionItems || [],
            targetTimeline: g.targetTimeline || '4 Weeks',
            progressPercent: 30
          })),
          medicationAndClinicalNotes: generated.medicationAndClinicalNotes || 'Clinical notes updated.',
          recommendedAlliedHealth: generated.recommendedAlliedHealth || 'Allied Health support adjusted.',
          estimatedBudgetMonthlySaH: generated.estimatedBudgetMonthlySaH || '$1,650 / month (100% covered under SaH)',
          lastUpdated: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          nextReviewDate: 'In 30 Days',
          recentCareLogs: [
            {
              id: `log-${Date.now()}`,
              date: `${new Date().toLocaleDateString()} - AI Plan Revision`,
              author: 'Holistic Care AI Engine',
              role: 'Clinical Care Planner',
              note: `Care plan revised based on reported changes: "${recentChanges.slice(0, 80)}..."`,
            },
            ...carePlan.recentCareLogs
          ]
        };

        setCarePlan(updatedPlan);
        setActiveTab('plan');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to generate AI care plan update. Please check network connection.');
    } finally {
      clearInterval(stepInterval);
      setIsGenerating(false);
      setGenerationStep(1);
    }
  };

  const handleAddLogNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogNote.trim()) return;

    const newLog = {
      id: `log-${Date.now()}`,
      date: `${new Date().toLocaleDateString()} - ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      author: newLogAuthor,
      role: 'Registered Coordinator',
      note: newLogNote,
    };

    setCarePlan(prev => ({
      ...prev,
      recentCareLogs: [newLog, ...prev.recentCareLogs]
    }));

    setNewLogNote('');
  };

  const handlePrintPlan = () => {
    window.print();
  };

  return (
    <section id="care-plan" className="py-20 bg-white/40 backdrop-blur-md relative border-y border-white/60">
      <div className="max-w-7xl mx-auto px-5 space-y-10 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/60 pb-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold tracking-widest text-teal-800 uppercase bg-[#FAF5ED] backdrop-blur-md px-3.5 py-1 rounded-full border border-white shadow-xs">
              Personalized Care Plan Updates & Family Portal
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Personalized <span className="text-teal-700">Care Plan Studio</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-normal">
              Monitor active care goals, view service allocation, review registered nurse notes, and generate instant AI care plan adjustments when health needs evolve.
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex items-center gap-2 bg-white/40 backdrop-blur-xl p-1.5 rounded-2xl shrink-0 border border-[#E6E0D5] shadow-xs">
            <button
              onClick={() => setActiveTab('plan')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'plan' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-700 hover:bg-[#FAF5ED]'
              }`}
            >
              Active Care Plan
            </button>

            <button
              onClick={() => setActiveTab('logs')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'logs' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-700 hover:bg-[#FAF5ED]'
              }`}
            >
              Daily Care Logs ({carePlan.recentCareLogs.length})
            </button>

            <button
              onClick={() => setActiveTab('ai-updater')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'ai-updater' ? 'bg-teal-700 text-white shadow-md' : 'text-teal-900 hover:bg-[#FAF5ED]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-teal-600" /> AI Care Adjuster
            </button>
          </div>
        </div>

        {/* Tab 1: Active Care Plan View */}
        {activeTab === 'plan' && (
          <div className="space-y-8">
            
            {/* Top Plan Overview Card */}
            <div className="bg-slate-900/85 backdrop-blur-2xl text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/10 space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-teal-500/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-teal-300 font-bold text-xl shadow-inner">
                    {carePlan.clientName.charAt(0)}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-teal-300 bg-teal-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-teal-500/40 uppercase">
                      {carePlan.fundingType}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-1">{carePlan.clientName}, {carePlan.age}</h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                      <span>{carePlan.suburb}</span> • <span>Updated: {carePlan.lastUpdated}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrintPlan}
                    className="px-4 py-2 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-xs font-semibold text-white flex items-center gap-1.5"
                  >
                    <Printer className="w-4 h-4" /> Print Care Summary
                  </button>
                  <button
                    onClick={() => setActiveTab('ai-updater')}
                    className="px-4 py-2 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-teal-500/20"
                  >
                    <Sparkles className="w-4 h-4" /> Revise Plan
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-12 gap-6 text-xs text-slate-300">
                <div className="md:col-span-8 space-y-2">
                  <h4 className="font-bold text-white text-base">{carePlan.summaryTitle}</h4>
                  <p className="leading-relaxed text-slate-200">{carePlan.clientOverview}</p>
                </div>

                <div className="md:col-span-4 bg-slate-950/60 backdrop-blur-md p-4 rounded-2xl border border-white/15 space-y-2">
                  <span className="text-[11px] font-bold text-teal-300 uppercase tracking-wider block">
                    Funding & Review Status
                  </span>
                  <div className="text-sm font-bold text-white">{carePlan.estimatedBudgetMonthlySaH}</div>
                  <div className="text-slate-300 flex items-center gap-1 text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-teal-300" />
                    <span>Next Review Due: {carePlan.nextReviewDate}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Recommended Services Breakdown Table */}
            <div className="bg-[#FAF5ED] backdrop-blur-xl rounded-3xl border border-[#E6E0D5] p-6 sm:p-8 shadow-2xl shadow-slate-200/50 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">Weekly Care Service Allocation</h3>
                <span className="text-xs text-slate-500 font-medium">Delivered by Holistic In-Home Care SA</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#E6E0D5] bg-[#FAF5ED] backdrop-blur-md text-slate-700 font-bold">
                      <th className="py-3 px-4 rounded-l-2xl">Service Name</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Weekly Hours</th>
                      <th className="py-3 px-4">Schedule / Frequency</th>
                      <th className="py-3 px-4 rounded-r-2xl">Clinical Rationale</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/60">
                    {carePlan.recommendedServices.map((srv, idx) => (
                      <tr key={idx} className="hover:bg-[#FAF5ED] transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">{srv.serviceName}</td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border border-white ${
                            srv.category === 'nursing' ? 'bg-teal-100/80 text-teal-900' :
                            srv.category === 'allied-health' ? 'bg-sky-100/80 text-sky-900' : 'bg-slate-100/80 text-slate-800'
                          }`}>
                            {srv.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-900">{srv.weeklyHours} hrs / week</td>
                        <td className="py-3.5 px-4 text-slate-700 font-medium">{srv.frequency}</td>
                        <td className="py-3.5 px-4 text-slate-600 italic">{srv.rationale}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Care Goals & Progress Cards */}
            <div className="bg-[#FAF5ED] backdrop-blur-xl rounded-3xl border border-[#E6E0D5] p-6 sm:p-8 shadow-2xl shadow-slate-200/50 space-y-6">
              <h3 className="text-xl font-bold text-slate-900">Personalized Health & Mobility Goals</h3>

              <div className="grid md:grid-cols-3 gap-6">
                {carePlan.careGoals.map((g, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-[#E6E0D5] bg-[#FAF5ED] backdrop-blur-md space-y-3 flex flex-col justify-between shadow-xs">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-teal-800">Goal #{idx + 1}</span>
                        <span className="text-[11px] font-semibold text-slate-500">Target: {g.targetTimeline}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm">{g.goal}</h4>

                      <ul className="space-y-1 text-xs text-slate-600 pt-1">
                        {g.actionItems.map((act, aIdx) => (
                          <li key={aIdx} className="flex items-start gap-1.5">
                            <span className="text-teal-600 font-bold">•</span>
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#E6E0D5] space-y-1">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-slate-600">Goal Progress</span>
                        <span className="text-teal-700">{g.progressPercent}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-teal-600 h-full rounded-full transition-all duration-500"
                          style={{ width: `${g.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clinical Notes & Allied Health Section */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#FAF5ED] backdrop-blur-xl p-6 rounded-3xl border border-[#E6E0D5] space-y-2 shadow-lg">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Activity className="w-4 h-4 text-teal-600" />
                  Medication & Clinical Status
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  {carePlan.medicationAndClinicalNotes}
                </p>
              </div>

              <div className="bg-[#FAF5ED] backdrop-blur-xl p-6 rounded-3xl border border-[#E6E0D5] space-y-2 shadow-lg">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Heart className="w-4 h-4 text-teal-600" />
                  Allied Health & OT Recommendations
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed font-normal">
                  {carePlan.recommendedAlliedHealth}
                </p>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Daily Care Logs Feed */}
        {activeTab === 'logs' && (
          <div className="bg-[#FAF5ED] backdrop-blur-xl rounded-3xl border border-[#E6E0D5] p-6 sm:p-8 shadow-2xl shadow-slate-200/50 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E0D5]">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Daily Care Logs & Nurse Notes</h3>
                <p className="text-xs text-slate-500 font-medium">Real-time updates recorded after every visit</p>
              </div>

              <span className="text-xs font-bold text-teal-900 bg-[#FAF5ED] backdrop-blur-md px-3.5 py-1 rounded-full border border-white shadow-xs">
                Margaret Evans Care Log
              </span>
            </div>

            {/* Add New Note Box */}
            <form onSubmit={handleAddLogNote} className="p-4 rounded-2xl bg-[#FAF5ED] backdrop-blur-md border border-[#E6E0D5] space-y-3 shadow-xs">
              <span className="text-xs font-bold text-slate-800 block">Add New Observation or Family Note:</span>
              <textarea
                rows={2}
                required
                placeholder="e.g. Margaret completed morning walks smoothly. Vital signs checked."
                value={newLogNote}
                onChange={(e) => setNewLogNote(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#FAF5ED] border border-white text-xs text-slate-800"
              />
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  placeholder="Author Name / Role"
                  value={newLogAuthor}
                  onChange={(e) => setNewLogAuthor(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-[#E6E0D5] text-xs w-48 bg-[#FAF5ED]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-600/20"
                >
                  Post Note to Plan Log
                </button>
              </div>
            </form>

            {/* Logs timeline */}
            <div className="space-y-4 pt-2">
              {carePlan.recentCareLogs.map((log) => (
                <div key={log.id} className="p-4 rounded-2xl border border-[#E6E0D5] bg-[#FAF5ED] backdrop-blur-md space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{log.author}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-teal-700 font-semibold">{log.role}</span>
                    </div>
                    <span className="text-slate-400 font-medium">{log.date}</span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed">{log.note}</p>

                  {log.vitals && (
                    <div className="text-[11px] font-bold text-emerald-800 bg-emerald-500/20 p-2 rounded-xl border border-emerald-300/40 inline-block">
                      Vitals Record: {log.vitals}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        )}

        {/* Tab 3: AI Care Plan Adjuster */}
        {activeTab === 'ai-updater' && (
          <div className="bg-slate-900/85 backdrop-blur-2xl text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/10 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-teal-300 text-xs font-bold uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Clinical Care Plan Generator</span>
              </div>
              <h3 className="text-2xl font-bold text-white">Generate or Adjust Care Plan</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Describe any health changes, mobility updates, or new care requirements. Gemini AI will recalculate required service hours, revise care objectives, and update the Support at Home care plan structure.
              </p>
            </div>

            <form onSubmit={handleGenerateCarePlan} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Client Full Name</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/20 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">SA Suburb / Region</label>
                  <input
                    type="text"
                    required
                    value={suburb}
                    onChange={(e) => setSuburb(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/20 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Age</label>
                  <input
                    type="number"
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/20 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Funding Framework</label>
                  <select
                    value={fundingType}
                    onChange={(e) => setFundingType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/20 text-xs text-white font-semibold"
                  >
                    <option value="Support at Home (SaH) Level 1">SaH Level 1</option>
                    <option value="Support at Home (SaH) Level 2">SaH Level 2</option>
                    <option value="Support at Home (SaH) Level 3">SaH Level 3</option>
                    <option value="Support at Home (SaH) Level 4">SaH Level 4</option>
                    <option value="NDIS Plan">NDIS Plan</option>
                    <option value="Private Funding">Private Funding</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Primary Medical & Health Conditions</label>
                <input
                  type="text"
                  required
                  value={primaryConditions}
                  onChange={(e) => setPrimaryConditions(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/20 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Recent Health Changes or Family Requests *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe recent events (e.g., fall, post-hospital discharge, increased pain, shower assistance requirement...)"
                  value={recentChanges}
                  onChange={(e) => setRecentChanges(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/20 text-xs text-white"
                />
              </div>

              <div className="pt-2 space-y-4">
                {isGenerating && (
                  <div className="bg-slate-950/80 border border-teal-500/30 p-5 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-teal-300">
                      <span className="flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Generation in Progress (Step {generationStep} of 3)
                      </span>
                      <span>{Math.round((generationStep / 3) * 100)}% Complete</span>
                    </div>

                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-teal-400 to-emerald-400 h-full transition-all duration-500"
                        style={{ width: `${(generationStep / 3) * 100}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 text-[11px]">
                      <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${
                        generationStep >= 1 ? 'bg-teal-950/40 border-teal-500/40 text-teal-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-500'
                      }`}>
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                          generationStep > 1 ? 'bg-teal-500 text-slate-950' : generationStep === 1 ? 'bg-teal-400/20 text-teal-300 border border-teal-400 animate-pulse' : 'bg-slate-800 text-slate-600'
                        }`}>1</div>
                        <span>1. Validating Client Profile</span>
                      </div>

                      <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${
                        generationStep >= 2 ? 'bg-teal-950/40 border-teal-500/40 text-teal-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-500'
                      }`}>
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                          generationStep > 2 ? 'bg-teal-500 text-slate-950' : generationStep === 2 ? 'bg-teal-400/20 text-teal-300 border border-teal-400 animate-pulse' : 'bg-slate-800 text-slate-600'
                        }`}>2</div>
                        <span>2. SaH Allocation & Hours</span>
                      </div>

                      <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${
                        generationStep >= 3 ? 'bg-teal-950/40 border-teal-500/40 text-teal-200 font-bold' : 'bg-slate-900 border-slate-800 text-slate-500'
                      }`}>
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                          generationStep === 3 ? 'bg-teal-400/20 text-teal-300 border border-teal-400 animate-pulse' : 'bg-slate-800 text-slate-600'
                        }`}>3</div>
                        <span>3. Finalizing AI Care Goals</span>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 text-slate-950 font-extrabold text-xs shadow-xl shadow-teal-500/20 flex items-center gap-2 disabled:opacity-50 border border-white/20"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Gemini AI is generating updated Care Plan (Step {generationStep}/3)...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate Revised AI Care Plan</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </section>
  );
};
