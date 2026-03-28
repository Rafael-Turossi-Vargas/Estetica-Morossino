import { motion } from 'framer-motion'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  center?: boolean
  dark?: boolean
  className?: string
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  dark = false,
  className = '',
}: SectionHeadingProps) {
  const eyebrowColor = dark ? 'text-[#d4a462]' : 'text-[var(--color-accent)]'
  const lineColor = dark ? 'bg-[#d4a462]' : 'bg-[var(--color-accent)]'
  const headingColor = dark ? 'text-white/90' : 'text-[var(--color-text-primary)]'
  const descColor = dark ? 'text-white/55' : 'text-[var(--color-text-secondary)]'

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.4 } },
          }}
          className={`mb-4 flex items-center gap-3 ${center ? 'justify-center' : ''}`}
        >
          <motion.span
            variants={{
              hidden: { scaleX: 0 },
              visible: { scaleX: 1, transition: { duration: 0.45, ease: 'easeOut' } },
            }}
            style={{ originX: 0 }}
            className={`block h-px w-8 shrink-0 ${lineColor}`}
          />
          <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${eyebrowColor}`}>
            {eyebrow}
          </p>
        </motion.div>
      )}

      <div className="overflow-hidden">
        <motion.h2
          variants={{
            hidden: { y: 56, opacity: 0 },
            visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: 'easeOut' } },
          }}
          className={`font-heading text-4xl leading-tight md:text-5xl ${headingColor}`}
        >
          {title}
        </motion.h2>
      </div>

      {description && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
          className={`mt-5 text-base leading-8 md:text-lg ${descColor}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
