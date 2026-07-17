import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion'
import { TESTIMONIALS } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'

const EASE = [0.22, 1, 0.36, 1] as const
const ADVANCE_INTERVAL = 6000

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  const [active, setActive] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [progressKey, setProgressKey] = useState(0)
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const total = TESTIMONIALS.length

  const goTo = useCallback(
    (index: number) => {
      setActive(index)
      setProgressKey((k) => k + 1)
    },
    [],
  )

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % total)
      setProgressKey((k) => k + 1)
    }, ADVANCE_INTERVAL)
    return () => clearInterval(timer)
  }, [isPaused, shouldReduceMotion, total])

  const handleMouseEnter = () => setIsPaused(true)
  const handleMouseLeave = () => {
    setIsPaused(false)
    setProgressKey((k) => k + 1)
  }

  const handleTouchStart = () => {
    setIsPaused(true)
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current)
    pauseTimerRef.current = setTimeout(() => setIsPaused(false), 10000)
  }

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      goTo(index)
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo((index + 1) % total)
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo((index - 1 + total) % total)
    }
  }

  const quote = TESTIMONIALS[active]
  const formattedNumber = (n: number) => String(n + 1).padStart(2, '0')

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      role="region"
      aria-label="Depoimentos"
      className="relative overflow-hidden bg-petroleum-deep py-24 md:py-32"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-12">
        <div className="text-center">
          <SectionHeading
            eyebrow="Depoimentos"
            title="Histórias que permanecem"
            align="center"
            light
            className={shouldReduceMotion ? undefined : !isInView ? 'opacity-0' : undefined}
          />
        </div>

        <div className="relative mt-16 md:mt-20">
          <motion.span
            aria-hidden="true"
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            animate={isInView ? { opacity: 0.06 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-12 select-none font-display text-[14rem] leading-none text-champagne sm:text-[18rem]"
          >
            &ldquo;
          </motion.span>

          <div className="relative min-h-[260px] sm:min-h-[220px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex flex-col items-center text-center"
              >
                <p className="max-w-3xl font-display italic leading-relaxed text-warm-white text-2xl md:text-3xl lg:text-4xl">
                  {quote.quote}
                </p>

                <motion.div
                  initial={shouldReduceMotion ? undefined : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
                  className="my-8 h-[1px] w-10 bg-champagne/50"
                  style={{ transformOrigin: 'center' }}
                />

                <cite className="not-italic">
                  <span className="block font-sans text-sm tracking-wide text-sand">
                    {quote.name}
                  </span>
                </cite>

                <span className="mt-4 font-sans text-[11px] tracking-widest text-champagne/60">
                  {formattedNumber(active)} / {String(total).padStart(2, '0')}
                </span>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex justify-center gap-3"
        >
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              aria-label={`Depoimento ${i + 1}`}
              aria-current={active === i ? 'true' : undefined}
              tabIndex={0}
              className="group relative h-2 w-2 rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
            >
              <span
                className={`absolute inset-0 rounded-full transition-colors duration-300 ${
                  active === i ? 'bg-champagne' : 'bg-sand/30 group-hover:bg-sand/50'
                }`}
              />
            </button>
          ))}
        </motion.div>

        <div className="relative mt-8 flex justify-center">
          <div className="h-[1px] w-full max-w-[200px] bg-sand/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={progressKey}
                initial={{ scaleX: 0 }}
                animate={isPaused ? {} : { scaleX: 1 }}
                transition={
                  isPaused
                    ? { duration: 0.2 }
                    : { duration: ADVANCE_INTERVAL / 1000, ease: 'linear' }
                }
                className="h-full origin-left bg-champagne/40"
                style={{ transformOrigin: 'left' }}
              />
            </AnimatePresence>
          </div>
        </div>

        <motion.p
          initial={shouldReduceMotion ? undefined : { opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 text-center font-sans text-[11px] italic text-champagne/50"
        >
          Resultados individuais. Cada experiência é única.
        </motion.p>
      </div>
    </section>
  )
}
