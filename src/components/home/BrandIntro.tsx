import { motion } from 'framer-motion'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function BrandIntro() {
  return (
    <section id="sobre" className="section-space">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Imagem entra da esquerda com hover scale */}
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="h-[520px] w-full overflow-hidden rounded-[32px] shadow-[var(--shadow-medium)]"
            >
              <img
                src="/images/sobre-fachada.jpg"
                alt="Fachada Estética Morossino"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </motion.div>

            {/* Detalhe decorativo no canto com linha SVG animada */}
            <div className="absolute -bottom-4 -left-4 h-32 w-32 -z-10">
              <svg
                width="128" height="128"
                viewBox="0 0 128 128"
                fill="none"
                className="absolute inset-0"
              >
                <motion.path
                  d="M4 124 L4 4 L124 4"
                  stroke="rgba(200,169,107,0.35)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
                />
              </svg>
            </div>
          </motion.div>

          {/* Texto entra da direita */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: 'easeOut', delay: 0.1 }}
          >
            <SectionHeading
              eyebrow="Sobre o MOROSSINO"
              title="Mais do que um salão, uma experiência de presença, autoestima e transformação."
              description="O MOROSSINO nasceu para oferecer uma experiência de beleza à altura de mulheres que valorizam cuidado, sofisticação e resultado. Aqui, cada atendimento vai além do procedimento."
            />

            <p className="mt-6 text-base leading-8 text-[var(--color-text-secondary)]">
              Em um ambiente acolhedor e elegante, técnica e sensibilidade caminham
              juntas para criar resultados que respeitam seu estilo, sua essência e
              o que faz você ser única.
            </p>

            {/* Citação da Thais */}
            <div
              className="mt-8 rounded-[20px] p-6"
              style={{
                background: 'linear-gradient(135deg, #fdf6ec 0%, #fdf0db 100%)',
                borderLeft: '3px solid #c8a96b',
              }}
            >
              <p
                className="font-heading text-[1.05rem] leading-[1.75] italic"
                style={{ color: '#4a3c34' }}
              >
                "Cada cliente que entra aqui merece sair se sentindo mais ela mesma — mais confiante, mais bonita, mais presente."
              </p>
              <p
                className="mt-3 text-xs font-semibold uppercase tracking-[0.22em]"
                style={{ color: '#9a6f3f' }}
              >
                — Thais Morossino
              </p>
            </div>

            <div className="mt-8">
              <Button href="#servicos" variant="secondary">
                Conhecer serviços
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
