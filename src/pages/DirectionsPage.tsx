import { useState } from 'react';
import {
  Bus,
  Car,
  Check,
  Compass,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  PhoneCall,
  Plane,
  ShieldAlert,
  TrainFront,
} from 'lucide-react';
import { CAMPUS_LANDMARKS, FEST_CONFIG, TRAVEL_MODES } from '../data/festData';

const MODE_ICONS: Record<string, typeof TrainFront> = {
  metro: TrainFront,
  bus: Bus,
  air: Plane,
  road: Car,
};

export function DirectionsPage() {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState(CAMPUS_LANDMARKS[0].id);
  const [activeMode, setActiveMode] = useState(TRAVEL_MODES[0].id);
  const [copied, setCopied] = useState(false);

  const selectedLandmark =
    CAMPUS_LANDMARKS.find((l) => l.id === selectedLandmarkId) || CAMPUS_LANDMARKS[0];
  const currentTravel = TRAVEL_MODES.find((m) => m.id === activeMode) || TRAVEL_MODES[0];

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${FEST_CONFIG.collegeName}, ${FEST_CONFIG.campusAddress}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* HEADER + ADDRESS BAR */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400">
            Campus Navigation &amp; Transit
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-2">
            College Directions &amp; Venue Map
          </h1>
          <p className="text-slate-400 mt-3 leading-relaxed">
            Find the fastest metro, bus, or road route to{' '}
            <strong className="text-slate-200">{FEST_CONFIG.collegeName}</strong> and explore all 6
            arenas hosting our 13 events across Day 1 and Day 2.
          </p>
        </div>

        <div className="rounded-2xl border border-blue-500/35 bg-[#0b1124] p-5 max-w-md w-full space-y-3">
          <div className="flex items-start gap-2.5 text-sm text-slate-200">
            <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-1" />
            <div>
              <div className="font-semibold text-white">{FEST_CONFIG.collegeName}</div>
              <div className="text-xs text-slate-400 mt-0.5">{FEST_CONFIG.campusAddress}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={FEST_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 text-xs font-bold text-white"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Open Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CAMPUS MAP */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 rounded-3xl border border-white/10 bg-[#0b1124] p-4 sm:p-6 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-300">
              <Compass className="w-4 h-4 text-red-400" />
              <span>Interactive Campus Blueprint — Click Any Arena Pin</span>
            </div>
            <span className="font-mono text-[11px] text-slate-500">N ↑</span>
          </div>

          <div className="relative w-full aspect-[16/10] rounded-2xl bg-[#050814] border border-white/10 overflow-hidden bg-ember-grid">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <path d="M 0 92 L 100 92" stroke="rgba(37,99,235,0.45)" strokeWidth="2.5" />
              <path
                d="M 22 92 L 22 82 L 48 48 L 50 18"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.4"
                strokeDasharray="2 2"
                fill="none"
              />
              <path
                d="M 48 48 L 24 28"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.2"
                strokeDasharray="2 2"
                fill="none"
              />
              <path
                d="M 48 48 L 76 34"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.2"
                strokeDasharray="2 2"
                fill="none"
              />
              <path
                d="M 48 48 L 72 62"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.2"
                strokeDasharray="2 2"
                fill="none"
              />
              <rect
                x="8"
                y="8"
                width="84"
                height="78"
                rx="4"
                fill="none"
                stroke="rgba(239,68,68,0.28)"
                strokeWidth="0.6"
              />
            </svg>

            <div className="absolute bottom-2 left-4 font-mono text-[10px] uppercase tracking-widest text-blue-300/85 pointer-events-none">
              Tech Corridor Road • Shuttle Stop 150m ←
            </div>

            {CAMPUS_LANDMARKS.map((lm) => {
              const active = lm.id === selectedLandmark.id;
              return (
                <button
                  key={lm.id}
                  onClick={() => setSelectedLandmarkId(lm.id)}
                  style={{ left: `${lm.x}%`, top: `${lm.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none"
                >
                  <div
                    className={`relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-red-600 text-white border-white scale-110 shadow-[0_0_24px_rgba(37,99,235,0.85)] z-20'
                        : 'bg-[#0e152e]/95 text-slate-200 border-blue-500/45 hover:border-red-400 hover:scale-105 z-10'
                    }`}
                  >
                    <span>{lm.code}</span>
                    <span className="hidden sm:inline font-sans font-semibold text-[11px]">
                      {lm.name.split('(')[0].trim()}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Landmark Detail Card */}
        <div className="lg:col-span-4 rounded-3xl border border-blue-500/35 bg-[#0b1124] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/40 font-mono text-xs font-bold text-blue-300">
                Zone {selectedLandmark.code} • {selectedLandmark.zone}
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold text-white">
              {selectedLandmark.name}
            </h2>
            <p className="text-sm text-slate-300 mt-3 leading-relaxed">
              {selectedLandmark.description}
            </p>

            <div className="mt-6">
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-slate-400 mb-2.5">
                Events &amp; Facilities Here
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedLandmark.eventsHosted.map((ev) => (
                  <span
                    key={ev}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-200"
                  >
                    {ev}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/10">
            <p className="text-xs text-slate-400 mb-2.5">Quick jump to campus zones:</p>
            <div className="flex flex-wrap gap-1.5">
              {CAMPUS_LANDMARKS.map((lm) => (
                <button
                  key={lm.id}
                  onClick={() => setSelectedLandmarkId(lm.id)}
                  className={`px-2.5 py-1 rounded-md font-mono text-[11px] border cursor-pointer ${
                    lm.id === selectedLandmark.id
                      ? 'bg-gradient-to-r from-blue-600 to-red-600 text-white border-transparent font-bold'
                      : 'bg-white/5 text-slate-400 border-white/10 hover:text-white'
                  }`}
                >
                  {lm.code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO REACH TABS */}
      <section>
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-red-400">
            City Connectivity
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
            How To Reach The Campus
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {TRAVEL_MODES.map((mode) => {
            const Icon = MODE_ICONS[mode.id] || Compass;
            const active = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => setActiveMode(mode.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-br from-blue-600/20 to-red-600/15 border-blue-400/50 text-white'
                    : 'bg-[#0b1124] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                <Icon className={`w-5 h-5 mb-2 ${active ? 'text-red-400' : 'text-slate-400'}`} />
                <div className="font-display text-base font-bold">{mode.title}</div>
                <div className="font-mono text-[11px] text-blue-300 mt-0.5">{mode.badge}</div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-6 sm:p-8">
          <h3 className="font-display text-xl font-bold text-white">{currentTravel.title}</h3>
          <p className="text-sm text-blue-200/90 mt-1">{currentTravel.summary}</p>

          <ol className="mt-5 space-y-3">
            {currentTravel.steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-600/30 to-red-600/30 border border-blue-400/40 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* GATE GUIDELINES & HELPLINE */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <ShieldAlert className="w-5 h-5 text-red-400" />
            <h3 className="font-display text-lg font-bold text-white">Gate Entry &amp; ID Rules</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
            <li>Carry a valid Physical College ID Card + your Digital Event Pass ID.</li>
            <li>Gate 1 opens at 8:00 AM on both days; overnight Hack-a-Thon teams stay in CS Atrium.</li>
            <li>Robo Race bots &amp; batteries must pass inspection at the Ground Zero Pit Desk.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <PhoneCall className="w-5 h-5 text-blue-400" />
            <h3 className="font-display text-lg font-bold text-white">
              Travel &amp; Accommodation Desk
            </h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Outstation teams needing hostel accommodation (Feb 18–21) or shuttle assistance can
            contact our Hospitality Desk between 8:00 AM and 10:00 PM.
          </p>
          <div className="mt-4 font-mono text-sm text-blue-300">
            Helpline: {FEST_CONFIG.helpline} • {FEST_CONFIG.email}
          </div>
        </div>
      </section>
    </div>
  );
}
