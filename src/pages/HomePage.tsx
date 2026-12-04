import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CalendarClock,
  Compass,
  Flame,
  Megaphone,
  Play,
  Sparkles,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { EmberCanvas } from '../components/EmberCanvas';
import { PhoenixLogo } from '../components/PhoenixLogo';
import { FEST_CONFIG, FEST_EVENTS } from '../data/festData';
import { useFest, type IntroStyle } from '../context/FestContext';

function calcRemaining(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function useCountdown(targetIso: string) {
  const [time, setTime] = useState(() => calcRemaining(targetIso));

  useEffect(() => {
    const id = setInterval(() => setTime(calcRemaining(targetIso)), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  return time;
}

const ANIMATION_PRESETS: {
  id: IntroStyle;
  title: string;
  desc: string;
  tag: string;
}[] = [
  {
    id: 'slide',
    title: 'Inferno Rise & Slide',
    desc: 'Red-Blue wings ignite with embers, wordmark slides in, and the logo glides smoothly to the navbar as the curtain lifts.',
    tag: 'Recommended Default',
  },
  {
    id: 'split',
    title: 'Red-Blue Gate Split',
    desc: 'Phoenix emblem sparks along the center seam and splits the blue & crimson gates dramatically left and right.',
    tag: 'Theatrical',
  },
  {
    id: 'orbital',
    title: 'Ember Vortex & Zoom',
    desc: 'Twin Red & Blue orbital rings converge on the crest before zooming seamlessly into the hero section.',
    tag: 'High Energy',
  },
];

export function HomePage() {
  const countdown = useCountdown(FEST_CONFIG.targetDateIso);
  const { introStyle, replayIntro } = useFest();
  const featuredEvents = FEST_EVENTS.filter((e) => e.featured).slice(0, 3);

  return (
    <div className="relative overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[86vh] flex items-center bg-ember-grid border-b border-white/10">
        <EmberCanvas density={56} className="absolute inset-0 w-full h-full opacity-90" />

        {/* Dual Blue + Red Ambient Radial Glows */}
        <div
          className="absolute -top-32 left-1/4 -translate-x-1/2 w-[560px] h-[420px] rounded-full blur-[130px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(37,99,235,0.28) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -top-24 right-1/4 translate-x-1/2 w-[560px] h-[420px] rounded-full blur-[130px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(239,68,68,0.24) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              className="lg:col-span-7 space-y-7"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/15 to-red-500/15 border border-blue-500/35 text-blue-200 text-xs font-mono uppercase tracking-[0.2em]">
                <Flame className="w-3.5 h-3.5 text-red-400" />
                <span>2-Day Fest • {FEST_CONFIG.datesLabel}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.03]">
                <span className="text-white">PHOENIX</span>
                <br />
                <span className="text-gradient-fire">INFERNO REBORN</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Two high-octane days at <strong className="text-white">{FEST_CONFIG.collegeName}</strong> featuring
                13 powerhouse events — from 24H Hack-a-Thon, Robo Race, and Bug Bounty to Game
                Night, IPL Auction, Crime Scene Investigation, and Talent Hunt.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 text-white font-semibold shadow-xl shadow-blue-950/50 transition-all"
                >
                  <span>Register for 13 Events</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/itinerary"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 hover:bg-blue-500/15 border border-white/15 hover:border-blue-400/40 text-slate-100 font-semibold transition-all"
                >
                  <CalendarClock className="w-4 h-4 text-blue-400" />
                  <span>2-Day Itinerary</span>
                </Link>

                <Link
                  to="/directions"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/5 hover:bg-red-500/15 border border-white/15 hover:border-red-400/40 text-slate-100 font-semibold transition-all"
                >
                  <Compass className="w-4 h-4 text-red-400" />
                  <span>College Directions</span>
                </Link>
              </div>

              {/* Countdown Timer */}
              <div className="pt-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-400 mb-3">
                  2-Day Ignition Countdown
                </p>
                <div className="grid grid-cols-4 gap-2.5 max-w-md">
                  {[
                    { label: 'Days', value: countdown.days, color: 'text-blue-400' },
                    { label: 'Hours', value: countdown.hours, color: 'text-red-400' },
                    { label: 'Mins', value: countdown.minutes, color: 'text-blue-400' },
                    { label: 'Secs', value: countdown.seconds, color: 'text-red-400' },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-xl bg-[#0b1124]/90 border border-white/10 px-3 py-3 text-center backdrop-blur-md"
                    >
                      <div className="font-mono text-2xl sm:text-3xl font-bold text-white">
                        {String(unit.value).padStart(2, '0')}
                      </div>
                      <div className={`font-mono text-[10px] uppercase tracking-widest mt-1 ${unit.color}`}>
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Showcase Card */}
            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div className="relative rounded-3xl border border-blue-500/30 bg-gradient-to-b from-[#0f172a]/95 via-[#0b1022]/95 to-[#160b18]/95 p-8 shadow-2xl glow-ember">
                <div className="flex flex-col items-center text-center">
                  <div className="p-2.5 rounded-full bg-gradient-to-br from-blue-500/20 to-red-500/20 border border-white/15 mb-5">
                    <PhoenixLogo size={168} showWordmark={false} />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-blue-400">
                    {FEST_CONFIG.edition}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-white mt-2">
                    2 Days. 13 Arenas.
                  </h2>
                  <p className="text-sm text-slate-400 mt-2 max-w-sm">
                    Hack-a-Thon, Game Jam, Robo Race, Bug Bounty, Game Night, IPL Auction, Crime
                    Scene Investigation &amp; more across February 19–20.
                  </p>

                  <div className="w-full grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-white/10 text-left">
                    <div className="rounded-xl bg-blue-500/10 border border-blue-500/25 p-3.5">
                      <Trophy className="w-4 h-4 text-blue-400 mb-1.5" />
                      <div className="font-display text-lg font-bold text-white">13 Events</div>
                      <div className="text-xs text-slate-400">Across 2 Action Days</div>
                    </div>
                    <div className="rounded-xl bg-red-500/10 border border-red-500/25 p-3.5">
                      <Users className="w-4 h-4 text-red-400 mb-1.5" />
                      <div className="font-display text-lg font-bold text-white">₹4.2L+</div>
                      <div className="text-xs text-slate-400">Total Prize Pool</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CORE FEST PORTALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-blue-400">
              Navigate The Fest
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
              Everything You Need For Phoenix
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Jump straight into event registration, full 2-day timings, campus ambassador perks, or
            campus navigation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              to: '/events',
              icon: Zap,
              title: '13 Fest Events',
              desc: 'Register for Hack-a-Thon, Robo Race, Game Night, IPL Auction, CSI & more with QR passes.',
              cta: 'Register Now',
              accent: 'from-blue-600/20 to-red-600/10 border-blue-500/35',
              iconColor: 'text-blue-400',
            },
            {
              to: '/itinerary',
              icon: CalendarClock,
              title: '2-Day Itinerary',
              desc: 'Complete Day 1 & Day 2 schedule with exact timings, venues, and personal bookmarks.',
              cta: 'View Timings',
              accent: 'from-red-600/20 to-blue-600/10 border-red-500/35',
              iconColor: 'text-red-400',
            },
            {
              to: '/ambassador',
              icon: Megaphone,
              title: 'Campus Ambassador',
              desc: 'Represent Phoenix at your college, earn VIP passes, hoodies, LOR & cash rewards.',
              cta: 'Apply as CA',
              accent: 'from-blue-600/20 to-indigo-600/10 border-blue-500/35',
              iconColor: 'text-blue-400',
            },
            {
              to: '/directions',
              icon: Compass,
              title: 'College Directions',
              desc: 'Interactive campus map, metro/bus routes, fest shuttles, and Google Maps pin.',
              cta: 'Get Directions',
              accent: 'from-red-600/20 to-rose-600/10 border-red-500/35',
              iconColor: 'text-red-400',
            },
          ].map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className={`group rounded-2xl border bg-gradient-to-br ${card.accent} p-6 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                <div
                  className={`w-11 h-11 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center ${card.iconColor} mb-5 group-hover:scale-105 transition-transform`}
                >
                  <card.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">{card.title}</h3>
                <p className="text-sm text-slate-300/90 mt-2 leading-relaxed">{card.desc}</p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-300 group-hover:text-red-300 group-hover:gap-2.5 transition-all">
                <span>{card.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* LOGO ENTRANCE ANIMATION LAB */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-3xl border border-white/10 bg-[#0b1124] p-7 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-7">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-red-400">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>Opening Logo Animation Studio</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                Choose Your Favorite Entrance Animation
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                By default, opening the site plays{' '}
                <strong className="text-slate-200">Inferno Rise &amp; Slide</strong>. Click any
                Red-Blue style below to preview it live.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ANIMATION_PRESETS.map((preset) => {
              const active = introStyle === preset.id;
              return (
                <div
                  key={preset.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                    active
                      ? 'bg-gradient-to-br from-blue-600/15 to-red-600/15 border-blue-400/50 shadow-[0_0_24px_-8px_rgba(37,99,235,0.5)]'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-blue-300">
                        {preset.tag}
                      </span>
                      {active && (
                        <span className="text-[11px] font-mono text-emerald-400">● Active</span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{preset.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{preset.desc}</p>
                  </div>

                  <button
                    onClick={() => replayIntro(preset.id)}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-blue-600 hover:to-red-600 border border-white/10 hover:border-transparent text-sm font-semibold text-slate-200 hover:text-white transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Preview Animation</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED EVENTS PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-red-400">
              Flagship Arenas
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2">
              Featured Showdowns
            </h2>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-red-400 transition-colors"
          >
            <span>See all {FEST_EVENTS.length} events</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredEvents.map((ev) => (
            <div
              key={ev.id}
              className="rounded-2xl border border-white/10 bg-[#0b1124] p-6 flex flex-col justify-between hover:border-blue-500/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-blue-500/15 border border-blue-500/35 font-mono text-[11px] text-blue-300">
                    {ev.category}
                  </span>
                  <span className="font-mono text-xs text-red-400 font-semibold">
                    {ev.prizePool}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">{ev.title}</h3>
                <p className="text-sm text-slate-400 mt-2">{ev.tagline}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>
                  {ev.day} • {ev.venue}
                </span>
                <Link
                  to={`/events?highlight=${ev.id}`}
                  className="inline-flex items-center gap-1 font-semibold text-blue-400 hover:text-red-400"
                >
                  <span>Register</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CAMPUS AMBASSADOR BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-r from-[#0c1633] via-[#12122b] to-[#260d1c] p-8 sm:p-12">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/35 text-red-300 text-xs font-mono uppercase tracking-wider mb-4">
                <Award className="w-3.5 h-3.5" />
                <span>Applications Open</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Become a Phoenix Campus Ambassador
              </h2>
              <p className="text-slate-300 mt-3 leading-relaxed">
                Lead your college contingent across both days, share your unique referral code,
                unlock exclusive merchandise, VIP stage access, Letters of Recommendation, and up to
                ₹5,000 in rewards.
              </p>
            </div>
            <Link
              to="/ambassador"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-500 hover:to-red-500 text-white font-bold shadow-xl transition-all"
            >
              <span>Join Ambassador Program</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
