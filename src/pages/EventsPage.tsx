import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Filter,
  Info,
  MapPin,
  Phone,
  Search,
  Sparkles,
  Ticket,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { FEST_EVENTS, type FestEvent } from '../data/festData';
import { useFest, type EventRegistration } from '../context/FestContext';

const CATEGORIES = [
  'All',
  'Tech & Coding',
  'Robotics & Innovation',
  'Gaming & Esports',
  'Cultural & Stage',
  'Strategy & Mystery',
] as const;

const DAYS = ['All Days', 'Day 1', 'Day 2'] as const;

export function EventsPage() {
  const [searchParams] = useSearchParams();
  const { registerForEvent, isRegistered, getRegistration, ambassador } = useFest();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDay, setSelectedDay] = useState<string>('All Days');
  const [query, setQuery] = useState('');

  const [rulesEvent, setRulesEvent] = useState<FestEvent | null>(null);
  const [regEvent, setRegEvent] = useState<FestEvent | null>(null);
  const [createdPass, setCreatedPass] = useState<EventRegistration | null>(null);

  const [leaderName, setLeaderName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('');
  const [branchYear, setBranchYear] = useState('');
  const [teamName, setTeamName] = useState('');
  const [teammates, setTeammates] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [formError, setFormError] = useState('');

  const openRegistration = useCallback(
    (ev: FestEvent) => {
      setRegEvent(ev);
      const existing = getRegistration(ev.id);
      setCreatedPass(existing || null);
      setFormError('');
      if (ambassador?.caCode) {
        setReferralCode((prev) => prev || ambassador.caCode);
      }
    },
    [ambassador?.caCode, getRegistration]
  );

  useEffect(() => {
    const highlightId = searchParams.get('highlight');
    if (highlightId) {
      const target = FEST_EVENTS.find((e) => e.id === highlightId);
      if (target) {
        openRegistration(target);
      }
    }
  }, [searchParams, openRegistration]);

  const filteredEvents = useMemo(() => {
    return FEST_EVENTS.filter((ev) => {
      const matchesCat = selectedCategory === 'All' || ev.category === selectedCategory;
      const matchesDay = selectedDay === 'All Days' || ev.day === selectedDay;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.tagline.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q);
      return matchesCat && matchesDay && matchesQuery;
    });
  }, [selectedCategory, selectedDay, query]);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regEvent) return;

    if (!leaderName.trim() || !email.trim() || !phone.trim() || !college.trim()) {
      setFormError('Please fill in all required delegate details.');
      return;
    }

    if (regEvent.maxTeam > 1 && regEvent.minTeam > 1 && !teamName.trim()) {
      setFormError('Please enter a Team Name for this team event.');
      return;
    }

    const pass = registerForEvent({
      eventId: regEvent.id,
      eventTitle: regEvent.title,
      day: regEvent.day,
      time: regEvent.time,
      venue: regEvent.venue,
      leaderName: leaderName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      college: college.trim(),
      branchYear: branchYear.trim() || 'Not specified',
      teamName: teamName.trim() || undefined,
      teammates: teammates.trim() || undefined,
      referralCode: referralCode.trim() || undefined,
    });

    setCreatedPass(pass);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-3xl mb-10">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400">
          2-Day Event Lineup • All 13 Competitions
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white mt-2">
          Events &amp; Student Registration
        </h1>
        <p className="text-slate-400 mt-3 leading-relaxed">
          Register online for any of our 13 events across Day 1 and Day 2 to receive an instant QR
          Digital Pass. Carry your college ID card along with your pass ID at check-in.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-4 sm:p-5 mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Hack-a-Thon, Robo Race, IPL Auction, CSI..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500/60 focus:outline-none text-sm text-white placeholder:text-slate-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-red-400 shrink-0" />
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              aria-label="Filter by Day"
              className="px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500/60 focus:outline-none text-sm text-slate-200"
            >
              {DAYS.map((d) => (
                <option key={d} value={d} className="bg-[#0b1124]">
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-blue-600 to-red-600 text-white border-transparent shadow-lg'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:border-blue-400/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-white/15 bg-white/[0.02]">
          <p className="text-slate-300 font-semibold">No events matched your filters.</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSelectedDay('All Days');
              setQuery('');
            }}
            className="mt-3 text-sm text-blue-400 hover:underline cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((ev) => {
            const registered = isRegistered(ev.id);
            return (
              <article
                key={ev.id}
                className="rounded-2xl border border-white/10 bg-[#0b1124] p-6 flex flex-col justify-between hover:border-blue-500/45 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-blue-500/15 border border-blue-500/35 font-mono text-[11px] text-blue-300">
                      {ev.category}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-md font-mono text-[11px] border ${
                        ev.day === 'Day 1'
                          ? 'bg-red-500/15 border-red-500/35 text-red-300'
                          : 'bg-blue-500/15 border-blue-500/35 text-blue-300'
                      }`}
                    >
                      {ev.day}
                    </span>
                  </div>

                  <h2 className="font-display text-xl font-bold text-white">{ev.title}</h2>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">{ev.tagline}</p>

                  <div className="mt-5 space-y-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>
                        {ev.date} • {ev.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <span>{ev.venue}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>
                        Team: {ev.teamSize} • Fee: <strong className="text-white">{ev.entryFee}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Trophy className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <span className="text-red-300 font-semibold">Prize Pool: {ev.prizePool}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2.5">
                  <button
                    onClick={() => setRulesEvent(ev)}
                    className="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>Rules</span>
                  </button>

                  <button
                    onClick={() => openRegistration(ev)}
                    className={`flex-1 px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      registered
                        ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30'
                        : 'bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 text-white shadow-lg'
                    }`}
                  >
                    {registered ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Registered • View Pass</span>
                      </>
                    ) : (
                      <>
                        <Ticket className="w-4 h-4" />
                        <span>Register Now</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* RULES & INFO MODAL */}
      {rulesEvent && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#0b1124] p-6 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
                  {rulesEvent.category} • {rulesEvent.difficulty}
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  {rulesEvent.title}
                </h3>
              </div>
              <button
                onClick={() => setRulesEvent(null)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-300 mt-4 leading-relaxed">{rulesEvent.description}</p>

            <div className="mt-5">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-red-300 mb-2.5">
                Official Rules &amp; Guidelines
              </h4>
              <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
                {rulesEvent.rules.map((rule, idx) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl bg-white/[0.03] border border-white/10 p-4 text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                <span>
                  Event Coordinator: <strong className="text-white">{rulesEvent.coordinator}</strong> (
                  {rulesEvent.coordinatorPhone})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-red-400" />
                <span>
                  {rulesEvent.day} ({rulesEvent.date}) • {rulesEvent.time} @ {rulesEvent.venue}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setRulesEvent(null)}
                className="px-4 py-2 rounded-xl bg-white/5 text-sm text-slate-300 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const target = rulesEvent;
                  setRulesEvent(null);
                  openRegistration(target);
                }}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-red-600 text-sm font-semibold text-white cursor-pointer"
              >
                Proceed to Register
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REGISTRATION MODAL */}
      {regEvent && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-xl rounded-2xl border border-blue-500/35 bg-[#0b1124] p-6 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
                  {createdPass ? 'Registration Confirmed' : 'Event Registration'}
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  {regEvent.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {regEvent.day} • {regEvent.time} • {regEvent.venue}
                </p>
              </div>
              <button
                onClick={() => setRegEvent(null)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {createdPass ? (
              <div className="py-6 space-y-5">
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                  <h4 className="font-display text-xl font-bold text-white">
                    You&apos;re Registered for {createdPass.eventTitle}!
                  </h4>
                  <p className="text-sm text-slate-300 mt-1">
                    Your Digital Event Pass has been saved to &ldquo;My Passes&rdquo;.
                  </p>
                  <div className="mt-4 inline-block px-4 py-2 rounded-xl bg-black/50 border border-emerald-400/40 font-mono text-base font-bold tracking-widest text-emerald-300">
                    PASS ID: {createdPass.passId}
                  </div>
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 text-sm space-y-1.5 text-slate-300">
                  <div>
                    <span className="text-slate-400">Delegate Name:</span>{' '}
                    <strong className="text-white">{createdPass.leaderName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">College:</span> {createdPass.college}
                  </div>
                  {createdPass.teamName && (
                    <div>
                      <span className="text-slate-400">Team Name:</span> {createdPass.teamName}
                    </div>
                  )}
                  <div>
                    <span className="text-slate-400">Entry Fee:</span> {regEvent.entryFee} (Payable
                    at desk if applicable)
                  </div>
                </div>

                <button
                  onClick={() => setRegEvent(null)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-red-600 font-semibold text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="mt-5 space-y-4">
                {formError && (
                  <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-xs text-red-200">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Full Name (Team Lead) *
                    </label>
                    <input
                      type="text"
                      required
                      value={leaderName}
                      onChange={(e) => setLeaderName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      College Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@college.edu"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Branch &amp; Year
                    </label>
                    <input
                      type="text"
                      value={branchYear}
                      onChange={(e) => setBranchYear(e.target.value)}
                      placeholder="CSE • 3rd Year"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    College / University Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="Phoenix Institute of Engineering & Technology"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                  />
                </div>

                {regEvent.maxTeam > 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Team Name {regEvent.minTeam > 1 ? '*' : '(Optional)'}
                      </label>
                      <input
                        type="text"
                        required={regEvent.minTeam > 1}
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        placeholder="Team BlueFlame"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Teammate Names ({regEvent.teamSize})
                      </label>
                      <input
                        type="text"
                        value={teammates}
                        onChange={(e) => setTeammates(e.target.value)}
                        placeholder="Riya, Karan, Dev"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Campus Ambassador Referral Code (Optional)
                  </label>
                  <div className="relative">
                    <Sparkles className="w-4 h-4 text-blue-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={referralCode}
                      onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                      placeholder="e.g. PIR-HARSHIT24"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm font-mono text-blue-200 placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-400">
                    Entry Fee: <strong className="text-slate-200">{regEvent.entryFee}</strong>
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 font-semibold text-sm text-white shadow-lg cursor-pointer"
                  >
                    Generate Event Pass
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
