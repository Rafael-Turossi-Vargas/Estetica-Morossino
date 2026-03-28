import { motion } from 'framer-motion'
import { Button } from '../ui/Button'

export function MobileBookingBar() {
  return (
    <motion.div
      initial={{ y: '100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-white/95 px-4 py-3 backdrop-blur md:hidden"
      aria-label="Barra de agendamento rápido"
    >
      <Button
        href="https://wa.me/555134516782?text=Olá,%20gostaria%20de%20agendar%20um%20atendimento."
        target="_blank"
        rel="noreferrer"
        className="w-full"
      >
        Agendar pelo WhatsApp
      </Button>
    </motion.div>
  )
}
