import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Play } from 'lucide-react';
import { PhoenixLogo } from './PhoenixLogo';
import { FEST_CONFIG } from '../data/festData';
import { useFest, type IntroStyle } from '../context/FestContext';

const INTRO_OPTIONS: { id: IntroStyle; label: string }[] = [
  { id: 'slide', label: 'Rise & Slide' },
  { id: 'split', label: 'Red-Blue Split' },
  { id: 'orbital', label: 'Orbital Zoom' },
];

export function Footer() {
  const { introStyle, replayIntro } = useFest();

  return (
    <footer className="border-t border-white/10 bg-[#040610] text-slate-400 no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <PhoenixLogo size={40} compact />
            <p className="text-sm leading-relaxed text-slate-400">
              {FEST_CONFIG.collegeName}&apos;s flagship 2-day tech &amp; cultural fest spanning
              hackathons, robotics, esports, mystery quests, and live stage battles.
            </p>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-400">
              {FEST_CONFIG.datesLabel}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/events" className="hover:text-red-400 transition-colors">
                  Events &amp; Registration (13 Events)
                </Link>
              </li>
              <li>
                <Link to="/itinerary" className="hover:text-blue-400 transition-colors">
                  2-Day Itinerary &amp; Timings
                </Link>
              </li>
              <li>
                <Link to="/ambassador" className="hover:text-red-400 transition-colors">
                  Campus Ambassador Program
                </Link>
              </li>
              <li>
                <Link to="/directions" className="hover:text-blue-400 transition-colors">
                  College Directions &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Campus Helpdesk
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{FEST_CONFIG.campusAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{FEST_CONFIG.helpline}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-400 shrink-0" />
                <span>{FEST_CONFIG.email}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Preview Logo Animations
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Test different Red-Blue opening splash animations for the Phoenix logo:
            </p>
            <div className="flex flex-wrap gap-2">
              {INTRO_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => replayIntro(opt.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                    introStyle === opt.id
                      ? 'bg-gradient-to-r from-blue-600/25 to-red-600/25 border-blue-400/50 text-white'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:border-blue-400/40'
                  }`}
                >
                  <Play className="w-3 h-3" />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2027 {FEST_CONFIG.name}. All rights reserved.</p>
          <p className="font-mono">Built for {FEST_CONFIG.collegeName}</p>
        </div>
      </div>
    </footer>
  );
}
