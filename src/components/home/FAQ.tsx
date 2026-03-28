import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { faqs } from '../../data/siteContent'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section
      className="section-space"
      style={{ background: 'linear-gradient(180deg, #fefcf9 0%, #fdf6ec 50%, #fefcf9 100%)' }}
    >
      {/* Schema.org FAQ para SEO rico no Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(faq => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Tire suas dúvidas"
          description="Tudo o que você precisa saber para agendar com praticidade."
          center
        />

        <div className="mx-auto mt-14 max-w-4xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={`overflow-hidden rounded-[20px] border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[var(--color-primary)]/40 bg-white shadow-[var(--shadow-soft)]'
                    : 'border-[var(--color-border)] bg-white hover:border-[var(--color-primary)]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-[var(--color-text-primary)]">
                    {faq.question}
                  </span>

                  {/* Ícone +/× animado */}
                  <span
                    className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200"
                    style={{
                      borderColor: isOpen ? 'rgba(200,169,107,0.5)' : 'var(--color-border)',
                      background: isOpen ? 'rgba(200,169,107,0.08)' : 'var(--color-surface)',
                    }}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="absolute text-[1.1rem] font-light leading-none"
                      style={{ color: '#9a7030', marginTop: '-1px' }}
                    >
                      +
                    </motion.span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-7 text-[var(--color-text-secondary)]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
