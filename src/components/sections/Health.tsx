import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import PlaceholderImage from '../ui/PlaceholderImage'

const ease = [0.22, 1, 0.36, 1] as const

const PILLARS = [
  { label: 'Corpo', variant: 'abstract' as const },
  { label: 'Mente', variant: 'abstract' as const },
  { label: 'Beleza', variant: 'abstract' as const },
] as const

export default function Health() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="bg-petroleum-deep py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          eyebrow="Filosofia"
          title="Saúde de dentro para fora"
          align="center"
          light
        />

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease, delay: 0.12 }}
          className="mx-auto mt-8 max-w-2xl text-center font-sans text-base md:text-lg leading-relaxed text-sand"
        >
          A verdadeira beleza começa de dentro para fora — combinando equilíbrio
          nutricional, saúde mental e tratamentos estéticos para uma jornada
          integral de bem-estar.
        </motion.p>

        <div className="mt-16 flex items-center justify-center gap-6 md:gap-8">
          {PILLARS.map((pillar, i) => (
            <div key={pillar.label} className="flex items-center gap-6 md:gap-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.7,
                  ease,
                  delay: 0.3 + i * 0.15,
                }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-24 h-24 md:w-28 md:h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden">
                  <PlaceholderImage
                    variant={pillar.variant}
                    className="w-full h-full"
                    alt={pillar.label}
                  />
                </div>
                <span className="font-display text-lg text-warm-white">
                  {pillar.label}
                </span>
              </motion.div>

              {i < PILLARS.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{
                    duration: 0.6,
                    ease,
                    delay: 0.5 + i * 0.15,
                  }}
                  className="hidden md:block h-[1px] w-8 lg:w-12 bg-champagne/30"
                  style={{ transformOrigin: 'left' }}
                />
              )}
            </div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mx-auto mt-12 max-w-xl text-center font-display text-base md:text-lg italic text-champagne"
        >
          Corpo · Mente · Beleza — integrados em cada decisão
        </motion.p>
      </div>
    </section>
  )
}
