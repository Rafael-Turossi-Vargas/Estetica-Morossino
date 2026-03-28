import { motion, useInView } from 'framer-motion'
import { Gem, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { differentials } from '../../data/siteContent'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const icons = [HeartHandshake, Sparkles, Gem, ShieldCheck]

function DifferentialCard({
  item,
  index,
}: {
  item: { title: string; description: string }
  index: number
}) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })
  const Icon = icons[index]
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.09, ease: 'easeOut' }}
      whileHover={{ y: -4, boxShadow: '0 16px 48px rgba(36,28,24,0.12)' }}
      className="relative overflow-hidden rounded-[28px] border border-[var(--color-border)] p-8 shadow-[var(--shadow-soft)] transition-colors duration-300"
      style={{ background: 'linear-gradient(160deg, #ffffff 0%, #fdf8f2 100%)' }}
    >
      {/* Número watermark no fundo */}
      <span
        className="font-heading pointer-events-none absolute right-4 top-1 select-none leading-none"
        style={{
          fontSize: '5.5rem',
          color: 'rgba(200,169,107,0.07)',
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        {num}
      </span>

      {/* Ícone com animação de entrada */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotate: -12 }}
        animate={inView ? { scale: 1, opacity: 1, rotate: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.1 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative inline-flex rounded-2xl p-3"
        style={{ background: 'linear-gradient(135deg, #f5e9cc 0%, #ead9a8 100%)' }}
      >
        <Icon className="h-6 w-6" strokeWidth={1.5} style={{ color: '#9a7030' }} />
      </motion.div>

      <h3 className="relative mt-6 text-xl font-semibold text-[var(--color-text-primary)]">
        {item.title}
      </h3>

      {/* Linha dourada sutil abaixo do título */}
      <motion.div
        className="mt-2 h-px w-8"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.3 + index * 0.08, ease: 'easeOut' }}
        style={{
          background: 'linear-gradient(90deg, #c8a96b, transparent)',
          transformOrigin: 'left',
        }}
      />

      <p className="relative mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">
        {item.description}
      </p>
    </motion.article>
  )
}

export function Differentials() {
  return (
    <section
      className="section-space"
      style={{ background: 'linear-gradient(180deg, #fefcf9 0%, #fdf6ec 50%, #fefcf9 100%)' }}
    >
      <Container>
        <SectionHeading
          eyebrow="Diferenciais"
          title="O cuidado está nos detalhes. O diferencial também."
          description="A verdadeira experiência premium está na soma entre técnica, sensibilidade, ambiente e resultado."
          center
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {differentials.map((item, index) => (
            <DifferentialCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}
