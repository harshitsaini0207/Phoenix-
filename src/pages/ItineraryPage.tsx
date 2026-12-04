import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Clock,
  MapPin,
  Printer,
  Search,
  Sparkles,
  User,
} from 'lucide-react';
import { ITINERARY_ITEMS } from '../data/festData';
import { useFest } from '../context/FestContext';

const DAY_TABS = [
  { id: 'Day 1', label: 'Day 1 • Feb 19', sub: 'Red Ignition (8 Sessions)' },
  { id: 'Day 2', label: 'Day 2 • Feb 20', sub: 'Blue Reborn (9 Sessions)' },
  { id: 'ALL', label: 'All 2 Days', sub: 'Complete 13-Event Lineup' },
] as const;

export function ItineraryPage() {
  const { bookmarkedIds, toggleBookmark } = useFest();
  const [activeDay, setActiveDay] = useState<'Day 1' | 'Day 2' | 'ALL'>('Day 1');
  const [selectedVenue, setSelectedVenue] = useState<string>('All Venues');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [search, setSearch] = useState('');

  const venues = useMemo(() => {
    const unique = Array.from(new Set(ITINERARY_ITEMS.map((item) => item.venue)));
    return ['All Venues', ...unique];
  }, []);

  const filteredItems = useMemo(() => {
    return ITINERARY_ITEMS.filter((item) => {
      const matchDay = activeDay === 'ALL' || item.day === activeDay;
      const matchVenue = selectedVenue === 'All Venues' || item.venue === selectedVenue;
      const matchSaved = !onlyBookmarked || bookmarkedIds.includes(item.id);
      const q = search.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.venue.toLowerCase().includes(q) ||
        item.speakerOrLead.toLowerCase().includes(q);
      return matchDay && matchVenue && matchSaved && matchQuery;
    });
  }, [activeDay, selectedVenue, onlyBookmarked, search, bookmarkedIds]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400">
            2-Day Master Schedule
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-2">
            Fest Itinerary &amp; Timings
          </h1>
          <p className="text-slate-400 mt-3 max-w-2xl">
            Every ceremony and all 13 competitions across Day 1 and Day 2 listed with exact timings
            and campus venues. Bookmark sessions to build your personal schedule.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="no-print shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-sm font-semibold text-slate-200 cursor-pointer"
        >
          <Printer className="w-4 h-4 text-blue-400" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Day Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 no-print">
        {DAY_TABS.map((tab) => {
          const active = activeDay === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveDay(tab.id)}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-br from-blue-600/20 to-red-600/15 border-blue-400/50 shadow-lg'
                  : 'bg-[#0b1124] border-white/10 hover:border-white/25'
              }`}
            >
              <div className="font-display text-base font-bold text-white">{tab.label}</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-red-300 mt-0.5">
                {tab.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* Filter Toolbar */}
      <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-4 mb-8 flex flex-col md:flex-row gap-3 items-stretch md:items-center no-print">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by event, stage, or coordinator..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500/60 focus:outline-none text-sm text-white"
          />
        </div>

        <select
          value={selectedVenue}
          onChange={(e) => setSelectedVenue(e.target.value)}
          aria-label="Filter by Venue"
          className="px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500/60 focus:outline-none text-sm text-slate-200"
        >
          {venues.map((v) => (
            <option key={v} value={v} className="bg-[#0b1124]">
              {v}
            </option>
          ))}
        </select>

        <button
          onClick={() => setOnlyBookmarked((v) => !v)}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
            onlyBookmarked
              ? 'bg-red-500/20 border-red-500/50 text-red-200'
              : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/25'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${onlyBookmarked ? 'fill-current' : ''}`} />
          <span>My Schedule ({bookmarkedIds.length})</span>
        </button>
      </div>

      {/* Timeline List */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-white/15 bg-white/[0.02]">
          <Calendar className="w-9 h-9 text-slate-500 mx-auto mb-3" />
          <p className="text-slate-300 font-semibold">No schedule items match this view.</p>
          <button
            onClick={() => {
              setActiveDay('ALL');
              setSelectedVenue('All Venues');
              setOnlyBookmarked(false);
              setSearch('');
            }}
            className="mt-3 text-sm text-blue-400 hover:underline cursor-pointer"
          >
            Show full 2-day itinerary
          </button>
        </div>
      ) : (
        <div className="relative pl-6 sm:pl-8 border-l border-blue-500/35 space-y-6">
          {filteredItems.map((item) => {
            const bookmarked = bookmarkedIds.includes(item.id);
            return (
              <div key={item.id} className="relative">
                {/* Timeline Dot */}
                <span
                  className={`absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full border-2 ${
                    item.isHighlight
                      ? 'bg-red-500 border-blue-200 shadow-[0_0_12px_rgba(239,68,68,0.9)]'
                      : 'bg-[#0b1124] border-blue-500'
                  }`}
                />

                <div
                  className={`rounded-2xl border p-5 sm:p-6 transition-all ${
                    item.isHighlight
                      ? 'bg-gradient-to-r from-[#101833] via-[#0d1328] to-[#1d0e1c] border-blue-500/40'
                      : 'bg-[#0b1124] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/35 font-mono text-xs font-semibold text-blue-300">
                          <Clock className="w-3.5 h-3.5" />
                          {item.startTime} – {item.endTime}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 font-mono text-[11px] text-slate-300">
                          {item.day} • {item.category}
                        </span>
                        {item.isHighlight && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-red-500/15 border border-red-500/35 font-mono text-[11px] text-red-300">
                            <Sparkles className="w-3 h-3" />
                            Key Highlight
                          </span>
                        )}
                      </div>

                      <h2 className="font-display text-xl font-bold text-white">{item.title}</h2>
                      <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>

                      <div className="pt-1 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-red-400" />
                          {item.venue}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-blue-400" />
                          {item.speakerOrLead}
                        </span>
                      </div>
                    </div>

                    <div className="flex sm:flex-row lg:flex-col items-center lg:items-end gap-2.5 shrink-0 no-print">
                      <button
                        onClick={() => toggleBookmark(item.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          bookmarked
                            ? 'bg-red-500/20 border-red-500/50 text-red-200'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:border-blue-400/40'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
                        <span>{bookmarked ? 'Saved' : 'Add to Schedule'}</span>
                      </button>

                      {item.linkedEventId && (
                        <Link
                          to={`/events?highlight=${item.linkedEventId}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-red-600 text-xs font-semibold text-white hover:from-blue-500 hover:to-red-500"
                        >
                          <span>Register</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
