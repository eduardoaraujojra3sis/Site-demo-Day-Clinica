import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { JOURNEY_STEPS } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'

const ease = [0.22, 1, 0.36, 1] as const

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-ivory overflow-hidden">
      <div className="absolute inset-0 bg-sand/20" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Jornada"
          title="Seu cuidado começa antes do procedimento"
          align="center"
        />

        <div className="hidden md:block mt-20">
          <div className="relative">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute top-0 bottom-0 w-px bg-champagne/30"
                style={{ left: `${(i + 1) * 25}%` }}
                initial={{ scaleY: 0 }}
                animate={isInView ? { scaleY: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease }}
              />
            ))}

            <ol className="grid grid-cols-4" aria-label="Jornada do paciente">
              {JOURNEY_STEPS.map((step, i) => (
                <motion.li
                  key={step.step}
                  className="relative text-center px-4 lg:px-8 bg-warm-white rounded-2xl border border-champagne/30 shadow-[0_2px_20px_rgba(221,170,136,0.1)] py-8"
                  initial={{ opacity: 0, y: 28 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.7,
                    delay: 0.45 + i * 0.15,
                    ease,
                  }}
                >
                  <motion.span
                    className="block font-display text-7xl lg:text-8xl leading-none text-champagne/50 select-none"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{
                      duration: 0.9,
                      delay: 0.3 + i * 0.15,
                      ease,
                    }}
                  >
                    {step.step}
                  </motion.span>

                  <div className="flex justify-center mt-5 mb-6">
                    <motion.span
                      className="block w-8 h-px bg-champagne/40"
                      initial={{ scaleX: 0 }}
                      animate={isInView ? { scaleX: 1 } : {}}
                      transition={{
                        duration: 0.5,
                        delay: 0.6 + i * 0.15,
                        ease,
                      }}
                    />
                  </div>

                  <h3 className="font-display text-xl lg:text-2xl text-graphite">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-graphite/60 mt-3 leading-relaxed">
                    {step.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        <div className="md:hidden mt-16">
          <div className="relative ml-[18px]">
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-px bg-champagne/30"
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.1, ease }}
              style={{ transformOrigin: 'top' }}
            />

            <ol className="space-y-10" aria-label="Jornada do paciente">
              {JOURNEY_STEPS.map((step, i) => (
                <motion.li
                  key={step.step}
                  className="relative pl-10"
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.55,
                    delay: 0.35 + i * 0.12,
                    ease,
                  }}
                >
                  <motion.div
                    className="absolute -left-[14px] top-0.5 flex items-center justify-center w-[28px] h-[28px] rounded-full border-2 border-champagne bg-champagne/10"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{
                      duration: 0.45,
                      delay: 0.4 + i * 0.12,
                      ease,
                    }}
                  >
                    <span className="font-display text-xs font-medium text-champagne">
                      {step.step}
                    </span>
                  </motion.div>

                  <h3 className="font-display text-lg text-graphite">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-graphite/60 mt-1.5 leading-relaxed">
                    {step.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        <motion.p
          className="text-center font-sans text-sm italic text-champagne mt-14"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          Cada etapa é guiada por você.
        </motion.p>
      </div>
    </section>
  )
}
