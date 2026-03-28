import { useState } from 'react'
import { AnimatePresence, motion, type Transition } from 'framer-motion'
import { X } from 'lucide-react'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const ease: Transition = { duration: 0.7, ease: 'easeOut' }

const photos = [
  { src: '/images/galeria-1.jpg', alt: 'Extensão Mega Hair Morossino', label: 'Extensão & Mega Hair', index: 1 },
  { src: '/images/galeria-2.jpg', alt: 'Balayage Morossino', label: 'Balayage & Coloração', index: 2 },
  { src: '/images/galeria-3.jpg', alt: 'Tratamento Morossino', label: 'Tratamento & Brilho', index: 3 },
  { src: '/images/galeria-4.jpg', alt: 'Transformação Morossino', label: 'Transformação Completa', index: 4 },
]

function Card({
  photo,
  delay,
  className,
  onOpen,
}: {
  photo: typeof photos[0]
  delay: number
  className?: string
  onOpen: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ ...ease, delay }}
      className={`group relative cursor-pointer overflow-hidden rounded-[20px] shadow-[var(--shadow-medium)] ${className ?? ''}`}
      onClick={onOpen}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />

      {/* Número da foto — canto superior esquerdo */}
      <div
        className="absolute left-4 top-4 flex h-7 w-7 items-center justify-center rounded-full text-[0.6rem] font-bold"
        style={{
          background: 'rgba(200,169,107,0.85)',
          color: '#1e1612',
          backdropFilter: 'blur(4px)',
        }}
      >
        {String(photo.index).padStart(2, '0')}
      </div>

      {/* Tag de serviço — canto superior direito */}
      <div
        className="absolute right-4 top-4 rounded-full px-3 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.18em]"
        style={{
          background: 'rgba(30,22,18,0.65)',
          color: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(6px)',
        }}
      >
        {photo.label}
      </div>

      {/* Overlay com label — entra de baixo */}
      <div className="absolute inset-0 flex flex-col justify-end">
        <div
          className="translate-y-full transition-transform duration-400 ease-out group-hover:translate-y-0"
          style={{
            background: 'linear-gradient(to top, rgba(30,22,18,0.72) 0%, rgba(30,22,18,0.3) 55%, transparent 100%)',
            padding: '32px 20px 20px',
            transitionDuration: '0.35s',
          }}
        >
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-white/90">
            Ver resultado →
          </p>
        </div>
      </div>
    </motion.div>
  )
}

function Lightbox({ photo, onClose }: { photo: typeof photos[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9000] flex items-center justify-center p-4"
      style={{ background: 'rgba(10,8,6,0.92)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-[24px] shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
        onClick={e => e.stopPropagation()}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          className="max-h-[85vh] w-auto object-contain"
        />
        {/* Legenda */}
        <div
          className="absolute inset-x-0 bottom-0 px-6 py-4"
          style={{ background: 'linear-gradient(to top, rgba(10,8,6,0.8), transparent)' }}
        >
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-white/80">
            {photo.label}
          </p>
        </div>
        {/* Botão fechar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition-colors hover:bg-black/70"
        >
          <X className="h-4 w-4" />
        </button>
      </motion.div>
    </motion.div>
  )
}

export function ResultsGallery() {
  const [lightbox, setLightbox] = useState<typeof photos[0] | null>(null)

  return (
    <section id="galeria" className="section-space bg-[var(--color-surface-alt)]">
      <Container>
        <SectionHeading
          eyebrow="Galeria"
          title="Resultados que falam antes das palavras."
          description="Transformações que valorizam a beleza de forma autêntica, sofisticada e personalizada."
          center
        />

        {/* Grid 2×2 — aspect-ratio 4/5 no mobile, fixo no desktop */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {photos.map((photo, i) => (
            <Card
              key={photo.src}
              photo={photo}
              delay={i * 0.08}
              className="aspect-[4/5]"
              onOpen={() => setLightbox(photo)}
            />
          ))}
        </div>
      </Container>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox photo={lightbox} onClose={() => setLightbox(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
