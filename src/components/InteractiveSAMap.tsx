import React, { useState } from 'react';
import { MapPin, Navigation, Search, Users, Clock, ShieldCheck, ZoomIn, ZoomOut, RotateCcw, Compass, PhoneCall, CheckCircle2 } from 'lucide-react';
import { SA_REGIONS } from '../data/servicesData';

interface InteractiveSAMapProps {
  activeRegionId: string;
  onSelectRegion: (regionId: string) => void;
  suburbSearch: string;
  onSearchChange: (query: string) => void;
}

interface MapMarker {
  id: string;
  regionId: string;
  name: string;
  suburb: string;
  x: number; // percentage from left
  y: number; // percentage from top
  carers: number;
  responseTime: string;
  isPopular?: boolean;
}

const MAP_MARKERS: MapMarker[] = [
  { id: 'm1', regionId: 'metro-north', name: 'Northern Metro Hub', suburb: 'Mawson Lakes', x: 48, y: 32, carers: 28, responseTime: '< 15 mins', isPopular: true },
  { id: 'm2', regionId: 'metro-north', name: 'Gawler Regional', suburb: 'Gawler', x: 52, y: 22, carers: 14, responseTime: '< 20 mins' },
  { id: 'm3', regionId: 'metro-north', name: 'Salisbury Hub', suburb: 'Salisbury', x: 46, y: 36, carers: 22, responseTime: '< 15 mins' },
  { id: 'm4', regionId: 'metro-south', name: 'Southern Metro Hub', suburb: 'Marion', x: 42, y: 56, carers: 32, responseTime: '< 15 mins', isPopular: true },
  { id: 'm5', regionId: 'metro-south', name: 'Noarlunga Center', suburb: 'Noarlunga', x: 38, y: 68, carers: 18, responseTime: '< 20 mins' },
  { id: 'm6', regionId: 'metro-east', name: 'Eastern Suburbs', suburb: 'Burnside', x: 54, y: 44, carers: 24, responseTime: '< 12 mins', isPopular: true },
  { id: 'm7', regionId: 'hills', name: 'Adelaide Hills Hub', suburb: 'Mount Barker', x: 64, y: 54, carers: 16, responseTime: '< 25 mins' },
  { id: 'm8', regionId: 'fleurieu', name: 'Fleurieu Coast Hub', suburb: 'Victor Harbor', x: 45, y: 84, carers: 12, responseTime: '< 30 mins' },
];

export const InteractiveSAMap: React.FC<InteractiveSAMapProps> = ({
  activeRegionId,
  onSelectRegion,
  suburbSearch,
  onSearchChange,
}) => {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(MAP_MARKERS[0]);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [filterLayer, setFilterLayer] = useState<'all' | 'metro' | 'regional'>('all');

  const handleMarkerClick = (marker: MapMarker) => {
    setSelectedMarker(marker);
    onSelectRegion(marker.regionId);
  };

  const activeRegion = SA_REGIONS.find(r => r.id === activeRegionId) || SA_REGIONS[0];

  const visibleMarkers = MAP_MARKERS.filter(m => {
    if (filterLayer === 'metro') return m.regionId.startsWith('metro');
    if (filterLayer === 'regional') return !m.regionId.startsWith('metro');
    return true;
  });

  return (
    <div className="bg-[#FAF5ED] backdrop-blur-2xl rounded-3xl border border-[#E6E0D5] shadow-2xl p-6 lg:p-8 space-y-6 relative overflow-hidden">
      
      {/* Header & Controls Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200/60 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-bold uppercase tracking-widest text-teal-800 bg-teal-100/80 px-3 py-0.5 rounded-full">
              Live Interactive Map
            </span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
            South Australia Service Coverage & Care Dispatch
          </h3>
          <p className="text-xs text-slate-600 mt-0.5 font-medium">
            Explore Adelaide metropolitan and regional care hubs. Click pins to view live care teams & response times.
          </p>
        </div>

        {/* Layer Filters */}
        <div className="flex items-center gap-2 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/80">
          <button
            onClick={() => setFilterLayer('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filterLayer === 'all' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All SA
          </button>
          <button
            onClick={() => setFilterLayer('metro')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filterLayer === 'metro' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Adelaide Metro
          </button>
          <button
            onClick={() => setFilterLayer('regional')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filterLayer === 'regional' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Regional SA
          </button>
        </div>
      </div>

      {/* Main Map + Sidebar Container */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        
        {/* Interactive Map Visual Area */}
        <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-slate-200/80 bg-slate-900 shadow-inner group min-h-[420px] sm:min-h-[480px]">
          
          {/* Real Google Maps Embed for SEO and Interactivity */}
          <div className="w-full h-full min-h-[420px] sm:min-h-[480px] relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d418334.36162644846!2d138.61115984999998!3d-35.000766950000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa9e6af4bef710f4d%3A0x849048d403828506!2sHolistic%20In%20Home%20Care!5e0!3m2!1sen!2sph!4v1786984403394!5m2!1sen!2sph" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '480px' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="strict-origin-when-cross-origin"
              title="Holistic In-Home Care Office Location Map"
              className="w-full h-full absolute inset-0"
            />
          </div>

          {/* Map Controls Floating Overlay */}
          <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-2xl border border-white/20 shadow-xl text-white">
            <button
              onClick={() => setZoomLevel(prev => Math.min(prev + 0.2, 1.6))}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4 text-teal-300" />
            </button>
            <button
              onClick={() => setZoomLevel(prev => Math.max(prev - 0.2, 1))}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4 text-teal-300" />
            </button>
            <button
              onClick={() => setZoomLevel(1)}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              title="Reset View"
            >
              <RotateCcw className="w-4 h-4 text-teal-300" />
            </button>
          </div>

          {/* Map Status Bar Overlay */}
          <div className="absolute top-4 left-4 z-30 bg-slate-900/85 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/20 text-white text-xs flex items-center gap-2 shadow-lg">
            <Compass className="w-4 h-4 text-teal-400 animate-spin" style={{ animationDuration: '10s' }} />
            <span className="font-semibold text-slate-200">South Australia Care Map</span>
            <span className="text-[10px] bg-teal-500/20 text-teal-300 border border-teal-400/30 px-2 py-0.5 rounded-full font-bold">
              100% Registered Nurse Covered
            </span>
          </div>
        </div>

        {/* Selected Hub Details Panel */}
        <div className="lg:col-span-4 bg-[#FAF5ED] backdrop-blur-xl rounded-3xl border border-[#E6E0D5] p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
            <div>
              <span className="text-[10px] font-bold text-teal-800 uppercase tracking-widest bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-100">
                {activeRegion.badge}
              </span>
              <h4 className="text-xl font-extrabold text-slate-900 mt-1">
                {activeRegion.name}
              </h4>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-teal-500/10 text-teal-700 flex items-center justify-center font-bold shadow-xs">
              <Navigation className="w-5 h-5" />
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            {activeRegion.description}
          </p>

          {/* Suburbs Tag Cloud */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Key Suburbs Served:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeRegion.keySuburbs.map((sub, idx) => (
                <span
                  key={idx}
                  className="text-xs font-bold text-slate-800 bg-teal-50/80 border border-teal-200/80 px-3 py-1 rounded-xl"
                >
                  {sub}
                </span>
              ))}
            </div>
          </div>

          {/* Live Dispatch Metrics */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Care Workers</span>
              <div className="flex items-center gap-1.5 text-teal-800 font-extrabold text-base">
                <Users className="w-4 h-4 text-teal-600" />
                <span>{activeRegion.careWorkersCount} Active</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Dispatch Time</span>
              <div className="flex items-center gap-1.5 text-teal-800 font-extrabold text-base">
                <Clock className="w-4 h-4 text-teal-600" />
                <span>{activeRegion.avgResponseTime}</span>
              </div>
            </div>
          </div>

          {/* Suburb Search Quick Filter */}
          <div className="pt-2">
            <label className="text-[11px] font-bold text-slate-700 mb-1.5 block">
              Verify your suburb or postcode in SA:
            </label>
            <div className="flex items-center gap-2 bg-slate-100 p-2 rounded-2xl border border-slate-200">
              <Search className="w-4 h-4 text-slate-400 pl-1" />
              <input
                type="text"
                value={suburbSearch}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Type your suburb..."
                className="w-full text-xs text-slate-800 bg-transparent focus:outline-hidden font-medium"
              />
            </div>
          </div>

          {/* Call to action for this region */}
          <a
            href="tel:+61421906041"
            className="w-full py-3 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" /> Book Care Team in {activeRegion.name} (+61 421 906 041)
          </a>
        </div>

      </div>

    </div>
  );
};
