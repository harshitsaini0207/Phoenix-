import { motion } from 'framer-motion';

interface PhoenixLogoProps {
  size?: number;
  animated?: boolean;
  showWordmark?: boolean;
  compact?: boolean;
  className?: string;
}

export function PhoenixLogo({
  size = 44,
  animated = false,
  showWordmark = true,
  compact = false,
  className = '',
}: PhoenixLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{ width: size, height: size }}
      >
        {/* Dual Red-Blue ambient radial glow */}
        <div
          className="absolute -inset-1.5 rounded-full blur-md opacity-75 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, rgba(37,99,235,0.65) 0%, rgba(239,68,68,0.65) 100%)',
          }}
        />

        {/* Official Phoenix Inferno Reborn Emblem Medallion */}
        <motion.div
          className="relative z-10 w-full h-full rounded-full bg-white p-[5%] overflow-hidden ring-2 ring-blue-500/50 shadow-[0_0_24px_rgba(239,68,68,0.35)]"
          initial={animated ? { scale: 0.45, opacity: 0, rotate: -14 } : false}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={
            animated
              ? { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
        >
          <img
            src="/phoenix-logo.png"
            alt="Phoenix Inferno Reborn Official Logo"
            className="w-full h-full object-contain rounded-full"
            draggable={false}
          />

          {/* Diagonal light sheen sweep on intro */}
          {animated && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.75) 50%, transparent 70%)',
              }}
              initial={{ x: '-120%' }}
              animate={{ x: '140%' }}
              transition={{ delay: 0.55, duration: 0.8, ease: 'easeInOut' }}
            />
          )}
        </motion.div>
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-extrabold tracking-[0.14em] text-gradient-fire ${
              compact ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'
            }`}
          >
            PHOENIX
          </span>
          <span
            className={`font-mono uppercase tracking-[0.26em] text-blue-300/85 ${
              compact ? 'text-[9px] mt-0.5' : 'text-[11px] mt-1'
            }`}
          >
            Inferno Reborn
          </span>
        </div>
      )}
    </div>
  );
}
