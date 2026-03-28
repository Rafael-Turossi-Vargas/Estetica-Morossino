import { motion } from 'framer-motion'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export function FinalCTA() {
  return (
    <section className="section-space">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[40px] px-8 py-16 text-center shadow-[var(--shadow-large)] md:px-16 md:py-20"
          style={{
            background:
              'radial-gradient(circle at top left, rgba(232,207,200,0.55) 0%, transparent 45%), radial-gradient(circle at bottom right, rgba(200,169,107,0.35) 0%, transparent 40%), linear-gradient(135deg, #fff3ee 0%, #fdf5ef 50%, #fef8f2 100%)',
          }}
        >
          {/* Decoração: linhas diagonais sutis */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, var(--color-accent) 0, var(--color-accent) 1px, transparent 0, transparent 50%)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Ornamento tipográfico com rotação lenta e contínua */}
          <motion.p
            className="font-heading pointer-events-none absolute left-8 top-4 select-none text-[10rem] leading-none text-[var(--color-primary)]/[0.07] md:left-12"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          >
            M
          </motion.p>

          <div className="relative">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-accent)]"
            >
              Agendamento
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-heading mx-auto mt-5 max-w-3xl text-4xl leading-tight md:text-5xl lg:text-6xl"
            >
              Seu próximo momento de cuidado começa aqui.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--color-text-secondary)]"
            >
              Agende seu atendimento e viva uma experiência pensada para valorizar
              sua beleza com sofisticação, atenção e excelência em cada detalhe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 flex flex-wrap justify-center gap-4"
            >
              <Button
                href="https://wa.me/555134516782?text=Olá,%20gostaria%20de%20agendar%20um%20atendimento."
                target="_blank"
                rel="noreferrer"
              >
                Agendar agora
              </Button>

              <Button href="#contato" variant="secondary">
                Ver localização
              </Button>
            </motion.div>

            {/* Micro-copy de horário */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-5 text-xs text-[var(--color-text-light)]"
            >
              Atendemos de terça a sábado, das 9h às 20h · Sapucaia do Sul, RS
            </motion.p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
