import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { SITE } from '../../data/content'
import Button from '../ui/Button'

const ease = [0.22, 1, 0.36, 1] as const

const stagger = {
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease, delay },
  },
})

const lineScale = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, ease, delay: 0.25 },
  },
}

export default function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="bg-petroleum-deep py-28 md:py-36">
      <motion.div
        ref={ref}
        className="mx-auto max-w-3xl px-6 text-center"
        variants={stagger}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.p
          className="font-sans text-xs uppercase tracking-[0.3em] text-champagne mb-6"
          variants={fadeUp(0)}
        >
          Converse com a gente
        </motion.p>

        <motion.h2
          className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-warm-white leading-tight"
          variants={fadeUp(0.1)}
        >
          Talvez o próximo passo seja simplesmente conversar.
        </motion.h2>

        <motion.div
          className="h-px w-12 bg-champagne mx-auto mt-10 mb-10 origin-center"
          variants={lineScale}
        />

        <motion.p
          className="font-sans text-base md:text-lg text-sand leading-relaxed max-w-lg mx-auto"
          variants={fadeUp(0.3)}
        >
          Entre em contato com a equipe Day Clínica e encontre o melhor momento para cuidar de você.
        </motion.p>

        <motion.div
          className="mt-10"
          variants={fadeUp(0.4)}
        >
          <Button
            variant="accent"
            size="lg"
            as="a"
            href={SITE.phoneLink}
            icon={<MessageCircle className="w-5 h-5" />}
          >
            Agendar pelo WhatsApp
          </Button>
        </motion.div>

        <motion.p
          className="mt-12 font-sans text-xs italic text-champagne/60 leading-relaxed"
          variants={fadeUp(0.5)}
        >
          {SITE.disclaimer}
        </motion.p>
      </motion.div>
    </section>
  )
}
