import { useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  Flame,
  Gift,
  Megaphone,
  Share2,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { AMBASSADOR_TIERS, CA_LEADERBOARD } from '../data/festData';
import { useFest } from '../context/FestContext';

const RESPONSIBILITIES = [
  {
    icon: Megaphone,
    title: 'Spread the Inferno',
    desc: 'Promote Phoenix Inferno Reborn across your college clubs, WhatsApp groups, and campus notice boards.',
  },
  {
    icon: Users,
    title: 'Build Your Contingent',
    desc: 'Drive registrations across all 13 events using your personal referral code so your college leads the board.',
  },
  {
    icon: Share2,
    title: 'Digital Buzz Creator',
    desc: 'Share official reels, Hack-a-Thon, Game Night, and cultural announcements on Instagram & LinkedIn.',
  },
  {
    icon: ShieldCheck,
    title: 'Point of Contact',
    desc: 'Guide participants from your campus regarding 2-day timings, travel routes, and accommodation.',
  },
];

export function AmbassadorPage() {
  const { ambassador, submitAmbassador } = useFest();
  const [simulatedReferrals, setSimulatedReferrals] = useState(18);
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [college, setCollege] = useState('');
  const [city, setCity] = useState('');
  const [yearBranch, setYearBranch] = useState('');
  const [socialHandle, setSocialHandle] = useState('');
  const [expectedReach, setExpectedReach] = useState(20);

  const activeTier =
    [...AMBASSADOR_TIERS]
      .reverse()
      .find((t) => simulatedReferrals >= t.referralsRequired) || null;

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !college.trim()) return;
    submitAmbassador({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      college: college.trim(),
      city: city.trim() || 'India',
      yearBranch: yearBranch.trim() || 'Undergraduate',
      socialHandle: socialHandle.trim() || '@student',
      expectedReach,
    });
  };

  const copyCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-blue-500/35 bg-gradient-to-br from-[#0c1633] via-[#101229] to-[#240d1d] p-8 sm:p-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-500/35 text-blue-200 text-xs font-mono uppercase tracking-[0.22em] mb-4">
            <Flame className="w-3.5 h-3.5 text-red-400" />
            <span>Campus Ambassador Program</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Be The Face Of <span className="text-gradient-fire">Phoenix Inferno Reborn</span> On
            Your Campus
          </h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg leading-relaxed">
            Represent our 2-day flagship fest at your institution, rally innovators &amp; gamers,
            and unlock official hoodies, VIP Pro-Show passes, signed Letters of Recommendation, and
            cash rewards.
          </p>
        </div>
      </section>

      {/* RESPONSIBILITIES */}
      <section>
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400">
            Role &amp; Impact
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
            What You&apos;ll Do As An Ambassador
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RESPONSIBILITIES.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#0b1124] p-6 hover:border-blue-500/40 transition-colors"
            >
              <div
                className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${
                  idx % 2 === 0
                    ? 'bg-blue-500/15 border-blue-500/35 text-blue-400'
                    : 'bg-red-500/15 border-red-500/35 text-red-400'
                }`}
              >
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REWARD TIERS + INTERACTIVE SIMULATOR */}
      <section className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-red-400">
              Tiered Perks
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
              Referral Milestones &amp; Rewards
            </h2>
          </div>

          <div className="rounded-2xl border border-blue-500/35 bg-[#0e152e] px-5 py-4 min-w-[280px] sm:min-w-[360px]">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-mono uppercase tracking-wider text-slate-400">
                Simulate Your Referrals
              </span>
              <span className="font-mono font-bold text-blue-300">
                {simulatedReferrals} Registrations →{' '}
                {activeTier ? activeTier.name : 'Keep Going!'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={40}
              value={simulatedReferrals}
              onChange={(e) => setSimulatedReferrals(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AMBASSADOR_TIERS.map((tier) => {
            const unlocked = simulatedReferrals >= tier.referralsRequired;
            return (
              <div
                key={tier.name}
                className={`rounded-2xl border p-6 transition-all ${
                  unlocked
                    ? 'border-blue-500/50 bg-gradient-to-b from-[#111938] to-[#0b1124] shadow-[0_0_28px_-10px_rgba(37,99,235,0.55)]'
                    : 'border-white/10 bg-[#0b1124] opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${tier.color}`}
                  >
                    {tier.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-300">
                    {tier.referralsRequired}+ Referrals
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white flex items-center gap-2">
                  <Gift className="w-5 h-5 text-red-400" />
                  {tier.name}
                </h3>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          unlocked ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-white/10 text-xs font-mono">
                  {unlocked ? (
                    <span className="text-emerald-400">
                      ✓ Unlocked at {simulatedReferrals} referrals
                    </span>
                  ) : (
                    <span className="text-slate-500">
                      Needs {tier.referralsRequired - simulatedReferrals} more referrals
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* APPLICATION FORM + LEADERBOARD */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0b1124] p-6 sm:p-8">
          {ambassador ? (
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                <CheckCircle2 className="w-4 h-4" />
                <span>Campus Ambassador Active</span>
              </div>

              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Welcome aboard, {ambassador.name}!
                </h2>
                <p className="text-sm text-slate-400 mt-1.5">
                  Representing <strong className="text-slate-200">{ambassador.college}</strong> (
                  {ambassador.city})
                </p>
              </div>

              <div className="rounded-2xl border border-blue-500/40 bg-gradient-to-r from-blue-600/20 to-red-600/15 p-5">
                <div className="text-xs font-mono uppercase tracking-widest text-blue-300 mb-2">
                  Your Unique Referral Code
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold tracking-widest text-white">
                    {ambassador.caCode}
                  </span>
                  <button
                    onClick={() => copyCode(ambassador.caCode)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 text-white font-bold text-xs cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-300 mt-3">
                  Tell students from your college to enter{' '}
                  <code className="px-1.5 py-0.5 rounded bg-black/50 text-blue-300">
                    {ambassador.caCode}
                  </code>{' '}
                  when registering on the Events page!
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 text-xs text-slate-400 space-y-1">
                <div>
                  <span className="text-slate-500">Email:</span> {ambassador.email}
                </div>
                <div>
                  <span className="text-slate-500">Social Handle:</span> {ambassador.socialHandle}
                </div>
                <div>
                  <span className="text-slate-500">Target Contingent:</span>{' '}
                  {ambassador.expectedReach} delegates
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleApply} className="space-y-4">
              <div className="mb-2">
                <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
                  Instant Onboarding
                </span>
                <h2 className="font-display text-2xl font-bold text-white mt-1">
                  Apply For Campus Ambassador
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Submit your details to generate your personalized Phoenix Referral Code right
                  away.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Harshit Sharma"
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
                    placeholder="harshit@college.edu"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    WhatsApp Number *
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
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bengaluru"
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
                  placeholder="Your College Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Branch &amp; Year
                  </label>
                  <input
                    type="text"
                    value={yearBranch}
                    onChange={(e) => setYearBranch(e.target.value)}
                    placeholder="B.Tech CSE • 2nd Year"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Instagram / LinkedIn Handle
                  </label>
                  <input
                    type="text"
                    value={socialHandle}
                    onChange={(e) => setSocialHandle(e.target.value)}
                    placeholder="@harshit.dev"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Expected Contingent Size ({expectedReach} students)
                </label>
                <input
                  type="range"
                  min={5}
                  max={60}
                  value={expectedReach}
                  onChange={(e) => setExpectedReach(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 font-bold text-sm text-white shadow-xl inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Activate Ambassador Code</span>
              </button>
            </form>
          )}
        </div>

        {/* Leaderboard */}
        <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-[#0b1124] p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-6">
            <Trophy className="w-5 h-5 text-red-400" />
            <h2 className="font-display text-xl font-bold text-white">Top Campus Ambassadors</h2>
          </div>

          <div className="space-y-3">
            {CA_LEADERBOARD.map((entry) => (
              <div
                key={entry.rank}
                className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                      entry.rank === 1
                        ? 'bg-gradient-to-br from-blue-500 to-red-500 text-white'
                        : entry.rank === 2
                        ? 'bg-blue-500 text-white'
                        : entry.rank === 3
                        ? 'bg-red-500 text-white'
                        : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    #{entry.rank}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">{entry.name}</div>
                    <div className="text-xs text-slate-400">{entry.college}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm font-bold text-blue-300">
                    {entry.referrals}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500">referrals</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-blue-500/10 border border-blue-500/25 p-4 flex items-start gap-3 text-xs text-slate-300">
            <Award className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>
              Leaderboard updates live as delegates register with CA codes. Top 3 Ambassadors are
              felicitated on the Closing Stage on Day 2!
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
