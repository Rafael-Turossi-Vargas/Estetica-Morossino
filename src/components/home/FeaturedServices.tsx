import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Droplets, Eye, Feather, Gem, Scissors, Sparkles, type LucideIcon } from 'lucide-react'
import { services } from '../../data/siteContent'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  Droplets,
  Scissors,
  Feather,
  Eye,
  Gem,
}

function TiltCard({
  children,
  ctaLabel,
}: {
  children: React.ReactNode
  ctaLabel: string
}) {
  const ref = useRef<HTMLElement>(null)
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6
    el.style.transform = `perspective(900px) rotateX(${-y}deg) rotateY(${x}deg) translateY(-6px)`
    el.style.boxShadow = '0 24px 60px rgba(36,28,24,0.14)'
  }

  const handleMouseLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)'
    el.style.boxShadow = '0 4px 24px rgba(36,28,24,0.09)'
    setHovered(false)
  }

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      whileTap={{ scale: 0.97 }}
      style={{
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        willChange: 'transform',
        boxShadow: '0 4px 24px rgba(36,28,24,0.09)',
        border: '1px solid rgba(200,169,107,0.22)',
      }}
      className="cursor-default rounded-[28px] bg-white p-8"
    >
      {children}

      {/* Botão personalizado com nome do serviço */}
      <a
        href="https://wa.me/555134516782?text=Olá,%20gostaria%20de%20agendar%20um%20atendimento."
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.75rem] font-semibold tracking-[0.06em] transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_4px_16px_rgba(154,96,48,0.25)]"
        style={{
          background: 'linear-gradient(120deg, #c8a96b 0%, #e8d49a 50%, #d4b472 100%)',
          color: '#3a2c1e',
          border: '1px solid rgba(200,169,107,0.4)',
        }}
      >
        {ctaLabel}
        <span
          style={{
            display: 'inline-block',
            transition: 'transform 0.2s ease',
            transform: hovered ? 'translateX(4px)' : 'translateX(0)',
          }}
        >
          →
        </span>
      </a>
    </motion.article>
  )
}

export function FeaturedServices() {
  return (
    <section
      id="servicos"
      className="section-space"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f5e8c8 40%, #fdf3dc 70%, #ffffff 100%)' }}
    >
      <Container>
        <SectionHeading
          eyebrow="Serviços"
          title="Atendimentos pensados para valorizar sua beleza com elegância e personalidade."
          description="Do detalhe que ilumina o rosto à transformação que redefine a presença, cada serviço é realizado com olhar técnico, acabamento refinado e foco total na sua melhor versão."
          center
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Sparkles

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: index * 0.07, ease: 'easeOut' }}
              >
                <TiltCard ctaLabel={`Agendar ${service.title}`}>
                  {/* Ícone com fundo dourado */}
                  <div
                    className="inline-flex rounded-2xl p-3"
                    style={{ background: 'linear-gradient(135deg, #f5e9cc 0%, #ead9a8 100%)' }}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.6} style={{ color: '#9a7030' }} />
                  </div>

                  <h3
                    className="font-heading mt-5 text-[1.85rem] leading-tight"
                    style={{ color: '#1e1612' }}
                  >
                    {service.title}
                  </h3>

                  <div
                    className="mt-3 h-px w-10"
                    style={{ background: 'linear-gradient(90deg, #c8a96b, transparent)' }}
                  />

                  <p className="mt-4 text-[0.875rem] leading-7" style={{ color: '#4a3c34' }}>
                    {service.description}
                  </p>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
