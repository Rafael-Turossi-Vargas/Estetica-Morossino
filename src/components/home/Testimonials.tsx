import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { testimonials } from '../../data/siteContent'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

function QuoteIcon() {
  return (
    <svg width="36" height="28" viewBox="0 0 36 28" fill="none" aria-hidden>
      <path
        d="M0 28V17.2C0 13.0667 1.06667 9.6 3.2 6.8C5.38667 3.94667 8.69333 1.86667 13.12 0.56L14.96 3.76C12.6667 4.56 10.8267 5.73333 9.44 7.28C8.10667 8.82667 7.41333 10.72 7.36 12.96H13.44V28H0ZM20.16 28V17.2C20.16 13.0667 21.2267 9.6 23.36 6.8C25.5467 3.94667 28.8533 1.86667 33.28 0.56L35.12 3.76C32.8267 4.56 30.9867 5.73333 29.6 7.28C28.2667 8.82667 27.5733 10.72 27.52 12.96H33.6V28H20.16Z"
        fill="currentColor"
      />
    </svg>
  )
}

// IDs únicos por estrela para evitar conflito de linearGradient
function Stars({ count, uid }: { count: number; uid: string }) {
  const total = 5
  return (
    <div className="flex items-center gap-[3px]">
      {Array.from({ length: total }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id={`sg-${uid}-${i}`} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#d4b06b" />
              <stop offset="1" stopColor="#c8a96b" />
            </linearGradient>
          </defs>
          <path
            d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
            fill={i < count ? `url(#sg-${uid}-${i})` : 'rgba(200,169,107,0.2)'}
          />
        </svg>
      ))}
    </div>
  )
}

function TestimonialCard({ testimonial, uid }: { testimonial: typeof testimonials[0]; uid: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-8"
      style={{ border: '1px solid rgba(200,169,107,0.25)', boxShadow: '0 4px 28px rgba(36,28,24,0.08)' }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
    >
      {/* Barra dourada no topo */}
      <div
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ background: 'linear-gradient(90deg, transparent, #c8a96b 30%, #e8d49a 60%, transparent)' }}
      />

      {/* Aspas decorativas */}
      <div className="mb-4" style={{ color: 'rgba(200,169,107,0.25)' }}>
        <QuoteIcon />
      </div>

      {/* Estrelas — total sempre 5, preenchidas por count */}
      <Stars count={testimonial.rating} uid={uid} />

      {/* Texto sem aspas duplas adicionais (QuoteIcon já representa as aspas) */}
      <p className="mt-5 flex-1 text-[0.9rem] leading-[1.85]" style={{ color: '#4a3c34' }}>
        {testimonial.text}
      </p>

      {/* Divisória dourada */}
      <div
        className="mt-7 mb-5 h-px"
        style={{ background: 'linear-gradient(90deg, rgba(200,169,107,0.4), transparent)' }}
      />

      {/* Autor */}
      <div className="flex items-center gap-4">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold tracking-wide text-white"
          style={{ background: 'linear-gradient(135deg, #c8a96b 0%, #e8d49a 50%, #b8895a 100%)' }}
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-[0.875rem] font-bold" style={{ color: '#1e1612' }}>
            {testimonial.name}
          </p>
          <p className="mt-[2px] text-[0.62rem] font-semibold uppercase tracking-[0.22em]" style={{ color: '#9a6f3f' }}>
            {testimonial.role}
          </p>
          {testimonial.date && (
            <p className="mt-[1px] text-[0.58rem] text-[var(--color-text-light)]">{testimonial.date}</p>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section
      id="depoimentos"
      className="section-space"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #fdf6ec 50%, #ffffff 100%)' }}
    >
      <Container>
        <SectionHeading
          eyebrow="Depoimentos"
          title="Quem vive a experiência, sente a diferença."
          description="A confiança de quem escolhe o MOROSSINO nasce do cuidado em cada etapa do atendimento e da consistência dos resultados."
          center
        />

        {/* Desktop: 3 colunas */}
        <div className="mt-14 hidden gap-6 md:grid md:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} uid={`d${i}`} />
          ))}
        </div>

        {/* Mobile: carrossel com 1 card visível */}
        <div className="mt-14 md:hidden">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
              >
                <TestimonialCard
                  testimonial={testimonials[activeIndex]}
                  uid={`m${activeIndex}`}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicadores */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Depoimento ${i + 1}`}
                className="transition-all duration-200"
                style={{
                  width: i === activeIndex ? 24 : 8,
                  height: 8,
                  borderRadius: 99,
                  background: i === activeIndex ? '#c8a96b' : 'rgba(200,169,107,0.3)',
                }}
              />
            ))}
          </div>

          {/* Setas */}
          <div className="mt-4 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => setActiveIndex(i => (i - 1 + testimonials.length) % testimonials.length)}
              className="flex h-10 w-10 items-center justify-center rounded-full border text-sm transition-colors"
              style={{ borderColor: 'rgba(200,169,107,0.4)', color: '#9a6f3f' }}
              aria-label="Anterior"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(i => (i + 1) % testimonials.length)}
              className="flex h-10 w-10 items-center justify-center rounded-full border text-sm transition-colors"
              style={{ borderColor: 'rgba(200,169,107,0.4)', color: '#9a6f3f' }}
              aria-label="Próximo"
            >
              →
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}
