import React, { useState } from 'react';
import { SA_REGIONS } from '../data/servicesData';
import { MapPin, Users, Clock, Search, PhoneCall } from 'lucide-react';
import { InteractiveSAMap } from './InteractiveSAMap';

export const SARegionsSection: React.FC = () => {
  const [suburbSearch, setSuburbSearch] = useState('');
  const [activeRegionId, setActiveRegionId] = useState<string>('metro-north');

  const filteredRegions = SA_REGIONS.filter(r => {
    if (!suburbSearch.trim()) return true;
    const term = suburbSearch.toLowerCase();
    return r.name.toLowerCase().includes(term) || 
      r.keySuburbs.some(s => s.toLowerCase().includes(term));
  });

  return (
    <section id="regions" className="py-20 bg-[#FAF8F5] relative border-t border-[#E6E0D5]">
      <div className="max-w-7xl mx-auto px-5 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold tracking-widest text-[#0D9488] uppercase bg-teal-50 px-3.5 py-1 rounded-full border border-teal-200">
            South Australia & Multi-Region Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#0C1E30] tracking-tight">
            We Serve All of <span className="italic font-serif text-[#0D9488]">South Australia, Victoria & Darwin</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-normal">
            Our registered nurses and care coordinators are locally based across metropolitan Adelaide and surrounding regional hubs, with verified offices in Mawson Lakes, Wayville, and Melbourne.
          </p>
        </div>

        {/* Interactive SA Map Component */}
        <InteractiveSAMap
          activeRegionId={activeRegionId}
          onSelectRegion={(rId) => setActiveRegionId(rId)}
          suburbSearch={suburbSearch}
          onSearchChange={(q) => setSuburbSearch(q)}
        />

        {/* Search & Filter Bar */}
        <div className="max-w-xl mx-auto bg-white p-2.5 rounded-2xl border border-[#E6E0D5] shadow-md flex items-center gap-2">
          <Search className="w-5 h-5 text-[#0D9488] pl-1 shrink-0" />
          <input
            type="text"
            value={suburbSearch}
            onChange={(e) => setSuburbSearch(e.target.value)}
            placeholder="Search SA suburb or postcode (e.g. Mawson Lakes, Marion, Burnside, Gawler)..."
            className="w-full text-xs sm:text-sm text-slate-900 placeholder-slate-500 font-medium focus:outline-hidden py-1.5 bg-transparent"
          />
          {suburbSearch && (
            <button
              onClick={() => setSuburbSearch('')}
              className="text-xs text-slate-500 hover:text-slate-800 px-2 font-bold cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* SA Region Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRegions.map((region) => (
            <div
              key={region.id}
              onClick={() => setActiveRegionId(region.id)}
              className={`p-6 rounded-3xl bg-[#FAF5ED] border transition-all cursor-pointer shadow-sm hover:shadow-md space-y-4 ${
                activeRegionId === region.id ? 'border-[#0D9488] ring-2 ring-[#0D9488]/30 bg-white' : 'border-[#E6E0D5]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 text-[#0D9488] flex items-center justify-center font-bold text-xs shadow-xs">
                    <MapPin className="w-5 h-5 text-[#0D9488]" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#0C1E30]">{region.name}</h3>
                </div>
                <span className="text-[10px] font-bold text-[#0C1E30] bg-white px-2.5 py-1 rounded-full border border-[#E6E0D5] uppercase shadow-2xs">
                  {region.badge}
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {region.description}
              </p>

              {/* Suburb tags */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Key Suburbs Covered:</span>
                <div className="flex flex-wrap gap-1.5">
                  {region.keySuburbs.map((suburb, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[11px] font-semibold text-[#0C1E30] bg-white px-2.5 py-1 rounded-full border border-[#E6E0D5] shadow-2xs"
                    >
                      {suburb}
                    </span>
                  ))}
                </div>
              </div>

              {/* Region stats */}
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E6E0D5] text-xs">
                <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                  <Users className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span><strong className="text-[#0C1E30] font-bold">{region.careWorkersCount}</strong> Local Carers</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Response: <strong className="text-[#0C1E30] font-bold">{region.avgResponseTime}</strong></span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coverage Verification CTA */}
        <div className="bg-[#0C1E30] text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-xl font-serif font-bold text-white">Not sure if we cover your exact area?</h4>
            <p className="text-xs text-slate-300 font-normal">
              We are constantly expanding our care capacity. Contact our intake team to verify coverage for your postcode.
            </p>
          </div>

          <a
            href="tel:+61421906041"
            className="px-6 py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-extrabold text-xs tracking-wider shrink-0 flex items-center gap-2 transition-all cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" /> Call +61 421 906 041
          </a>
        </div>

      </div>
    </section>
  );
};
