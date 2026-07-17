import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SITE } from '../../data/content'

interface PreloaderProps {
  onComplete: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [exiting, setExiting] = useState(false)
  const handleAnimationComplete = useCallback(() => {
    onComplete()
  }, [onComplete])

  useEffect(() => {
    const timer = setTimeout(() => setExiting(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence onExitComplete={handleAnimationComplete}>
      {!exiting && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-petroleum-deep"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="flex flex-col items-center"
            initial="hidden"
            animate="visible"
          >
            <motion.img
              src="/images/day-clinica/logo-day-clinica.png"
              alt={SITE.name}
              className="w-auto"
              initial={{ height: 160, opacity: 0 }}
              animate={{ height: 96, opacity: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.span
              className="font-sans text-[10px] uppercase tracking-[0.35em] text-sand/60 mt-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {SITE.tagline}
            </motion.span>

            <motion.div
              className="mt-6 h-[1px] bg-champagne"
              initial={{ width: 0 }}
              animate={{ width: 60 }}
              transition={{ duration: 1, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>

          <motion.div
            className="absolute bottom-0 left-0 right-0 h-px bg-champagne/10"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.8, delay: 0.2, ease: 'linear' }}
            style={{ transformOrigin: 'left' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
