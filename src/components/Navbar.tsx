import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, Play, Ticket, X } from 'lucide-react';
import { PhoenixLogo } from './PhoenixLogo';
import { useFest } from '../context/FestContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/events', label: 'Events' },
  { to: '/itinerary', label: 'Itinerary' },
  { to: '/ambassador', label: 'Campus Ambassador' },
  { to: '/directions', label: 'Directions' },
];

export function Navbar({ onOpenPasses }: { onOpenPasses: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { registrations, replayIntro } = useFest();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050814]/85 backdrop-blur-xl no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          <Link to="/" className="shrink-0 focus:outline-none">
            <PhoenixLogo size={38} compact />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600/25 to-red-600/20 text-white border border-blue-500/40 shadow-[0_0_20px_-6px_rgba(37,99,235,0.6)]'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => replayIntro()}
              title="Replay Opening Logo Animation"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-blue-300 bg-white/5 hover:bg-blue-500/15 border border-white/10 hover:border-blue-500/35 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Intro</span>
            </button>

            <button
              onClick={onOpenPasses}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 text-white shadow-lg shadow-blue-950/50 transition-all cursor-pointer"
            >
              <Ticket className="w-4 h-4" />
              <span className="hidden sm:inline">My Passes</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-black/35 text-xs font-mono">
                {registrations.length}
              </span>
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-white/10 space-y-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600/20 to-red-600/20 text-white border border-blue-500/40'
                      : 'text-slate-300 hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                replayIntro();
              }}
              className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-blue-300 bg-blue-500/10 border border-blue-500/25 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Replay Logo Intro Animation</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
