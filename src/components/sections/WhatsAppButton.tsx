import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { SITE } from '../../data/content'

export default function WhatsAppButton() {
  return (
    <motion.div
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.5, type: 'spring', stiffness: 260, damping: 20 }}
    >
      <motion.span
        className="absolute inset-0 rounded-full border border-petroleum/30"
        animate={{
          scale: [1, 1.6],
          opacity: [0.4, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeOut',
        }}
      />

      <motion.a
        href={SITE.phoneLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contato via WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-petroleum text-warm-white shadow-lg transition-colors duration-300 hover:bg-champagne hover:text-petroleum-deep"
        whileHover={{ scale: 1.1, boxShadow: '0 8px 30px rgba(0,63,80,0.4)' }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle size={24} strokeWidth={1.5} />
      </motion.a>
    </motion.div>
  )
}
