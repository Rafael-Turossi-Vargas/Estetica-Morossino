import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { authorityStats } from '../../data/siteContent'
import { Container } from '../ui/Container'

function CountUp({
  to,
  suffix,
  duration = 1.8,
}: {
  to: number
  suffix: string
  duration?: number
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })

  useEffect(() => {
    if (!inView) return
    let startTime: number | null = null

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / (duration * 1000), 1)
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setCount(Math.round(eased * to))
      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [inView, to, duration])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

function StatCard({ stat, index }: { stat: typeof authorityStats[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5%' })
  const isFirst = index === 0
  const isLast = index === authorityStats.length - 1

  const cornerClasses = isFirst
    ? 'rounded-tl-[28px] rounded-tr-[28px] md:rounded-tr-none md:rounded-bl-[28px]'
    : isLast
    ? 'rounded-bl-[28px] rounded-br-[28px] md:rounded-bl-none md:rounded-tr-[28px]'
    : ''

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center justify-center gap-2 bg-white/90 px-6 py-7 text-center backdrop-blur ${cornerClasses}`}
    >
      <span className="font-heading text-4xl font-medium leading-none text-[var(--color-text-primary)]">
        <CountUp to={stat.numericValue} suffix={stat.suffix} />
      </span>

      {/* Underline dourado que expande junto com o CountUp */}
      <motion.div
        className="h-px rounded-full"
        initial={{ width: 0 }}
        animate={inView ? { width: 32 } : { width: 0 }}
        transition={{ duration: 1.6, delay: 0.3, ease: 'easeOut' }}
        style={{ background: 'linear-gradient(90deg, rgba(200,169,107,0.4), #c8a96b, rgba(200,169,107,0.4))' }}
      />

      <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-text-light)]">
        {stat.label}
      </span>
    </div>
  )
}

export function AuthorityStrip() {
  return (
    <section className="pb-6 md:pb-8">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-border)] shadow-[var(--shadow-soft)] md:grid-cols-4"
        >
          {authorityStats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
