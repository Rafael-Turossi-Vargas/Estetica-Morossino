import { motion } from 'framer-motion'
import { Clock, MapPin, Phone } from 'lucide-react'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const infoCards = [
  {
    Icon: Phone,
    title: 'Telefone',
    content: (
      <a
        href="tel:+555134516782"
        className="text-sm leading-7 text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
      >
        (51) 3451-6782
      </a>
    ),
  },
  {
    Icon: MapPin,
    title: 'Endereço',
    content: (
      <p className="text-sm leading-7 text-[var(--color-text-secondary)]">
        Rua Nossa Senhora da Conceição, 876
        <br />
        Centro, Sapucaia do Sul, RS
      </p>
    ),
  },
  {
    Icon: Clock,
    title: 'Horário',
    content: (
      <p className="text-sm leading-7 text-[var(--color-text-secondary)]">
        Terça a sábado
        <br />
        Das 9h às 20h
      </p>
    ),
  },
]

export function ContactPreview() {
  return (
    <section id="contato" className="section-space bg-[var(--color-surface-alt)]">
      <Container>
        <SectionHeading
          eyebrow="Contato"
          title="Agende seu atendimento com praticidade e exclusividade."
          description="Fale com a equipe, encontre o salão com facilidade e escolha o melhor momento para viver sua experiência MOROSSINO."
          center
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Info cards — entram da esquerda escalonados */}
          <div className="grid gap-6">
            {infoCards.map(({ Icon, title, content }, i) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -3, boxShadow: '0 12px 36px rgba(36,28,24,0.12)', transition: { duration: 0.22 } }}
                className="flex items-start gap-5 rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-soft)]"
              >
                <div className="mt-0.5 flex shrink-0 rounded-2xl bg-[var(--color-secondary)]/50 p-3">
                  <Icon className="h-6 w-6 text-[var(--color-accent)]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[var(--color-text-primary)]">{title}</h3>
                  <div className="mt-2">{content}</div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* CTA panel — entra da direita */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            className="rounded-[32px] border border-[var(--color-border)] bg-[linear-gradient(180deg,#fff8f5_0%,#f4e7df_100%)] p-8 shadow-[var(--shadow-medium)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Atendimento direto
            </p>

            <h3 className="font-heading mt-4 text-4xl leading-tight text-[var(--color-text-primary)]">
              Reserve seu horário com facilidade pelo WhatsApp.
            </h3>

            <p className="mt-5 max-w-xl text-base leading-8 text-[var(--color-text-secondary)]">
              Um atendimento pensado para valorizar sua beleza com atenção,
              sofisticação e resultado. Fale com a equipe e agende seu momento.
            </p>

            <div className="mt-8">
              <Button
                href="https://wa.me/555134516782?text=Olá,%20gostaria%20de%20agendar%20um%20atendimento."
                target="_blank"
                rel="noreferrer"
              >
                Falar no WhatsApp
              </Button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
              className="mt-10 overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-white"
            >
              <iframe
                title="Mapa Morossino"
                src="https://www.google.com/maps?q=Rua%20Nossa%20Senhora%20da%20Conceição,%20876,%20Sapucaia%20do%20Sul,%20RS&output=embed"
                className="h-[280px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
