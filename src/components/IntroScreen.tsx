import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const DURATION_MS = 4000
const curtainEase: [number, number, number, number] = [0.76, 0, 0.24, 1]
const revealEase: [number, number, number, number] = [0.22, 1, 0.36, 1]
const LETTERS = 'MOROSSINO'.split('')

export function IntroScreen() {
  const [visible, setVisible] = useState(true)

  // Bloqueia scroll durante a intro
  useEffect(() => {
    if (!visible) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [visible])

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), DURATION_MS)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* ── Painel superior ── */}
          <motion.div
            key="intro-top"
            initial={{ y: 0 }}
            exit={{ y: '-101%' }}
            transition={{ duration: 1.1, ease: curtainEase }}
            className="fixed inset-x-0 top-0 z-[9999] h-1/2 overflow-hidden"
            style={{ background: '#161010' }}
          >
            <GrainOverlay />
            <CornerMark position="top-left" />
            <CornerMark position="top-right" />

            {/* Linha interna sutil — topo do split */}
            <motion.div
              className="absolute bottom-0 inset-x-0 h-px"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.0, delay: 1.0, ease: 'easeOut' }}
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(200,169,107,0.25) 30%, rgba(200,169,107,0.25) 70%, transparent 100%)',
                transformOrigin: 'center',
              }}
            />
          </motion.div>

          {/* ── Painel inferior ── */}
          <motion.div
            key="intro-bottom"
            initial={{ y: 0 }}
            exit={{ y: '101%' }}
            transition={{ duration: 1.1, ease: curtainEase }}
            className="fixed inset-x-0 bottom-0 z-[9999] h-1/2 overflow-hidden"
            style={{ background: '#161010' }}
          >
            <GrainOverlay />
            <CornerMark position="bottom-left" />
            <CornerMark position="bottom-right" />

            {/* Linha interna sutil — base do split */}
            <motion.div
              className="absolute top-0 inset-x-0 h-px"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.0, delay: 1.0, ease: 'easeOut' }}
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(200,169,107,0.25) 30%, rgba(200,169,107,0.25) 70%, transparent 100%)',
                transformOrigin: 'center',
              }}
            />

            {/* Barra de progresso dourada elegante */}
            <div
              className="absolute bottom-6 left-1/2 -translate-x-1/2"
              style={{ width: 'clamp(80px, 20vw, 160px)' }}
            >
              {/* Trilho */}
              <div
                className="relative h-px w-full overflow-hidden rounded-full"
                style={{ background: 'rgba(200,169,107,0.18)' }}
              >
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{
                    duration: (DURATION_MS - 700) / 1000,
                    delay: 0.7,
                    ease: 'linear',
                  }}
                  style={{ background: 'linear-gradient(90deg, rgba(200,169,107,0.6), rgba(232,212,154,1), rgba(200,169,107,0.6))' }}
                />
              </div>
            </div>
          </motion.div>

          {/* ── Conteúdo central ── */}
          <motion.div
            key="intro-content"
            className="pointer-events-none fixed inset-0 z-[10000] flex flex-col items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeIn' }}
          >
            {/* Glow ambiente */}
            <motion.div
              className="absolute"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, delay: 0.2, ease: 'easeOut' }}
              style={{
                width: 'clamp(260px, 60vw, 580px)',
                height: 'clamp(160px, 36vw, 340px)',
                background:
                  'radial-gradient(ellipse, rgba(200,169,107,0.13) 0%, transparent 68%)',
                pointerEvents: 'none',
              }}
            />

            {/* M — marca d'água */}
            <motion.div
              className="font-heading absolute select-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.042 }}
              transition={{ duration: 1.4, delay: 0.35 }}
              style={{
                fontSize: 'clamp(9rem, 25vw, 21rem)',
                color: 'var(--color-primary)',
                lineHeight: 1,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -58%)',
                letterSpacing: '-0.02em',
                pointerEvents: 'none',
              }}
            >
              M
            </motion.div>

            {/* Linha decorativa superior */}
            <motion.div
              className="mb-7 origin-center"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.45, ease: 'easeOut' }}
              style={{
                width: 'clamp(48px, 11vw, 96px)',
                height: '1px',
                background:
                  'linear-gradient(90deg, transparent, rgba(200,169,107,0.55), transparent)',
              }}
            />

            {/* MOROSSINO — letra por letra */}
            <div className="relative flex items-end">
              {/* Shimmer sweep (passa sobre o texto após o reveal) */}
              <motion.div
                className="pointer-events-none absolute inset-0 z-20"
                initial={{ x: '-120%' }}
                animate={{ x: '120%' }}
                transition={{ duration: 0.7, delay: 1.7, ease: 'easeInOut' }}
                style={{
                  background:
                    'linear-gradient(108deg, transparent 25%, rgba(255,248,238,0.14) 50%, transparent 75%)',
                }}
              />

              {LETTERS.map((letter, i) => (
                <div key={i} style={{ overflow: 'hidden' }}>
                  <motion.span
                    className="font-heading inline-block select-none"
                    initial={{ y: '115%' }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 0.74,
                      delay: 0.6 + i * 0.055,
                      ease: revealEase,
                    }}
                    style={{
                      fontSize: 'clamp(2.1rem, 7.8vw, 5.6rem)',
                      color: '#ede1d8',
                      letterSpacing: '0.22em',
                      fontWeight: 300,
                      lineHeight: 1.05,
                    }}
                  >
                    {letter}
                  </motion.span>
                </div>
              ))}
            </div>

            {/* Linha dourada */}
            <motion.div
              className="mt-5 origin-center"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 1.32, ease: 'easeOut' }}
              style={{
                width: 'clamp(110px, 30vw, 230px)',
                height: '1px',
                background:
                  'linear-gradient(90deg, transparent, var(--color-primary) 28%, var(--color-primary) 72%, transparent)',
              }}
            />

            {/* Diamante */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 1.85, ease: 'easeOut' }}
              style={{
                marginTop: 10,
                width: 5,
                height: 5,
                background: 'var(--color-primary)',
                transform: 'rotate(45deg)',
              }}
            />

            {/* Tagline */}
            <motion.p
              className="mt-5 select-none text-center"
              initial={{ opacity: 0, y: 9 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.05, ease: 'easeOut' }}
              style={{
                color: 'rgba(156,143,136,0.72)',
                fontSize: 'clamp(0.46rem, 1.65vw, 0.63rem)',
                letterSpacing: '0.38em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-body)',
              }}
            >
              Beleza &amp; Estética Premium · Sapucaia do Sul
            </motion.p>

            {/* Dots pulsantes */}
            <motion.div
              className="mt-8 flex items-center gap-[5px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 2.4 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={{ opacity: [0.15, 1, 0.15] }}
                  transition={{
                    duration: 1.1,
                    delay: i * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    display: 'block',
                    width: 3,
                    height: 3,
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                  }}
                />
              ))}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// ── Helpers ────────────────────────────────────────────────────────────────

function GrainOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        opacity: 0.04,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }}
    />
  )
}

type CornerPos = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

function CornerMark({ position }: { position: CornerPos }) {
  const isTop = position.startsWith('top')
  const isLeft = position.endsWith('left')
  const SIZE = 22

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.28 }}
      style={{
        position: 'absolute',
        ...(isTop ? { top: 22 } : { bottom: 22 }),
        ...(isLeft ? { left: 22 } : { right: 22 }),
        width: SIZE,
        height: SIZE,
      }}
    >
      {/* horizontal */}
      <span
        style={{
          position: 'absolute',
          ...(isTop ? { top: 0 } : { bottom: 0 }),
          ...(isLeft ? { left: 0 } : { right: 0 }),
          width: SIZE,
          height: 1,
          background: 'rgba(200,169,107,0.42)',
        }}
      />
      {/* vertical */}
      <span
        style={{
          position: 'absolute',
          ...(isTop ? { top: 0 } : { bottom: 0 }),
          ...(isLeft ? { left: 0 } : { right: 0 }),
          width: 1,
          height: SIZE,
          background: 'rgba(200,169,107,0.42)',
        }}
      />
    </motion.div>
  )
}
