import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { useFest, type IntroStyle } from '../context/FestContext';
import { PhoenixLogo } from './PhoenixLogo';
import { EmberCanvas } from './EmberCanvas';

const STYLE_LABELS: Record<IntroStyle, string> = {
  slide: 'Inferno Rise & Slide',
  split: 'Red-Blue Gate Split',
  orbital: 'Ember Vortex & Zoom',
};

function IntroSplashInner({
  introStyle,
  closeIntro,
}: {
  introStyle: IntroStyle;
  closeIntro: () => void;
}) {
  const [phase, setPhase] = useState<'ignite' | 'lockup' | 'exit'>('ignite');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('lockup'), 850);
    const t2 = setTimeout(() => setPhase('exit'), 1950);
    const t3 = setTimeout(() => closeIntro(), 2750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [closeIntro]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden select-none"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
    >
      {/* Background Curtains */}
      {introStyle === 'split' ? (
        <>
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-[#040712] border-r border-blue-500/40"
            initial={{ x: 0 }}
            animate={phase === 'exit' ? { x: '-102%' } : { x: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-[#080510] border-l border-red-500/40"
            initial={{ x: 0 }}
            animate={phase === 'exit' ? { x: '102%' } : { x: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />
        </>
      ) : (
        <motion.div
          className="absolute inset-0 bg-[#050814]"
          initial={{ y: 0, opacity: 1 }}
          animate={
            phase === 'exit'
              ? introStyle === 'slide'
                ? { y: '-100%' }
                : { scale: 1.12, opacity: 0 }
              : { y: 0, opacity: 1 }
          }
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        />
      )}

      {/* Dual Red-Blue Rising Embers */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={phase === 'exit' ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <EmberCanvas density={65} className="w-full h-full" />
      </motion.div>

      {/* Dual Blue & Red Radial Glow */}
      <motion.div
        className="absolute w-[460px] h-[460px] rounded-full pointer-events-none blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 35% 50%, rgba(37,99,235,0.32) 0%, rgba(239,68,68,0.28) 55%, transparent 75%)',
        }}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={
          phase === 'exit'
            ? { scale: 1.8, opacity: 0 }
            : { scale: [0.6, 1.15, 1], opacity: [0, 0.9, 0.75] }
        }
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />

      {/* Orbital rings for 'orbital' preset */}
      {introStyle === 'orbital' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            className="w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-blue-500/50 border-dashed"
            initial={{ scale: 1.8, rotate: 0, opacity: 0 }}
            animate={
              phase === 'exit'
                ? { scale: 2.8, opacity: 0, rotate: 180 }
                : { scale: 1, rotate: 140, opacity: 0.85 }
            }
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="absolute w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-red-500/55"
            initial={{ scale: 0.4, rotate: 0, opacity: 0 }}
            animate={
              phase === 'exit'
                ? { scale: 3.2, opacity: 0 }
                : { scale: 1, rotate: -120, opacity: 0.8 }
            }
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      )}

      {/* Dual Shockwave Ring on Ignition */}
      <motion.div
        className="absolute w-40 h-40 rounded-full border-2 border-red-500/60 pointer-events-none"
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: [0.4, 2.7], opacity: [0.85, 0] }}
        transition={{ delay: 0.72, duration: 1.1, ease: 'easeOut' }}
      />
      <motion.div
        className="absolute w-40 h-40 rounded-full border-2 border-blue-400/60 pointer-events-none"
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: [0.4, 2.2], opacity: [0.85, 0] }}
        transition={{ delay: 0.85, duration: 1.0, ease: 'easeOut' }}
      />

      {/* Centerpiece Phoenix Logo & Wordmark */}
      <motion.div
        className="relative z-20 flex flex-col items-center text-center px-6"
        initial={{ y: 32, opacity: 0, scale: 0.85 }}
        animate={
          phase === 'exit'
            ? introStyle === 'slide'
              ? { y: '-38vh', x: '-30vw', scale: 0.48, opacity: 0 }
              : introStyle === 'orbital'
              ? { scale: 2.1, opacity: 0 }
              : { scale: 0.9, opacity: 0 }
            : { y: 0, x: 0, scale: 1, opacity: 1 }
        }
        transition={{
          duration: phase === 'exit' ? 0.75 : 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <PhoenixLogo size={172} animated showWordmark={false} />

        <div className="overflow-hidden mt-6">
          <motion.h1
            className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.18em] text-gradient-fire"
            initial={{ y: 50, opacity: 0 }}
            animate={
              phase === 'lockup' || phase === 'exit'
                ? { y: 0, opacity: 1 }
                : { y: 50, opacity: 0 }
            }
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            PHOENIX
          </motion.h1>
        </div>

        <div className="overflow-hidden mt-1.5">
          <motion.div
            className="flex items-center gap-3 font-mono text-xs sm:text-sm uppercase tracking-[0.38em] text-slate-200"
            initial={{ x: -60, opacity: 0 }}
            animate={
              phase === 'lockup' || phase === 'exit'
                ? { x: 0, opacity: 1 }
                : { x: -60, opacity: 0 }
            }
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="h-px w-6 sm:w-10 bg-gradient-to-r from-transparent to-blue-500" />
            <span>Inferno Reborn</span>
            <span className="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-red-500" />
          </motion.div>
        </div>

        <motion.p
          className="mt-4 text-[11px] font-mono uppercase tracking-[0.25em] text-slate-400"
          initial={{ opacity: 0 }}
          animate={phase === 'lockup' ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          2-Day TechFest • February 19–20, 2027
        </motion.p>
      </motion.div>

      {/* Bottom Preset Badge & Skip Button */}
      <div className="absolute bottom-6 inset-x-6 z-30 flex items-center justify-between text-xs text-slate-400">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 font-mono text-[11px]">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Animation: {STYLE_LABELS[introStyle]}</span>
        </div>
        <button
          onClick={closeIntro}
          className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-slate-200 transition-colors cursor-pointer"
        >
          <span>Skip Intro</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

export function IntroSplash() {
  const { introOpen, introStyle, closeIntro } = useFest();

  return (
    <AnimatePresence>
      {introOpen && (
        <IntroSplashInner
          key={`intro-${introStyle}`}
          introStyle={introStyle}
          closeIntro={closeIntro}
        />
      )}
    </AnimatePresence>
  );
}
