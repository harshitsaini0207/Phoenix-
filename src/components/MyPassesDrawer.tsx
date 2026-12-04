import { Calendar, MapPin, QrCode, Ticket, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFest } from '../context/FestContext';

export function MyPassesDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { registrations } = useFest();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex justify-end bg-black/75 backdrop-blur-sm no-print">
      <div className="relative w-full max-w-md bg-[#090e1f] border-l border-white/10 h-full flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Ticket className="w-5 h-5 text-red-400" />
            <h2 className="font-display text-lg font-bold text-white">My Digital Event Passes</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {registrations.length === 0 ? (
            <div className="text-center py-14 px-4 rounded-2xl border border-dashed border-white/15 bg-white/[0.02]">
              <QrCode className="w-10 h-10 text-slate-500 mx-auto mb-3" />
              <p className="text-slate-200 font-semibold">No Event Passes Yet</p>
              <p className="text-sm text-slate-400 mt-1 mb-5">
                Register for any of our 13 competitions to generate your instant QR entry pass.
              </p>
              <Link
                to="/events"
                onClick={onClose}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-red-600 text-sm font-semibold text-white"
              >
                Browse Events
              </Link>
            </div>
          ) : (
            registrations.map((reg) => (
              <div
                key={reg.passId}
                className="relative overflow-hidden rounded-2xl border border-blue-500/35 bg-gradient-to-br from-[#0f172a] via-[#11152c] to-[#1d0f1d] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded bg-blue-500/20 border border-blue-500/35 font-mono text-[11px] text-blue-300">
                      {reg.passId}
                    </span>
                    <h3 className="font-display text-base font-bold text-white mt-2">
                      {reg.eventTitle}
                    </h3>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-red-400">
                    <QrCode className="w-7 h-7" />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-dashed border-white/15 space-y-1.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span>
                      {reg.day} • {reg.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-red-400" />
                    <span>{reg.venue}</span>
                  </div>
                  <div className="pt-1 text-slate-400">
                    Delegate: <span className="text-slate-200 font-medium">{reg.leaderName}</span>
                    {reg.teamName ? ` (Team: ${reg.teamName})` : ''}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
