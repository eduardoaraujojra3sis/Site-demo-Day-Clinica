import { useRef, useEffect, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  type Variants,
} from 'framer-motion'
import { SITE } from '../../data/content'
import Button from '../ui/Button'

const EASE = [0.22, 1, 0.36, 1] as const

const SEAL_ITEMS = [
  { label: 'Farmácia e Bioquímica', detail: 'Formação base' },
  { label: 'Estética Avançada', detail: 'Pós-graduação' },
  { label: 'Visão Ortomolecular', detail: 'Abordagem integrada' },
  { label: 'Atendimento individualizado', detail: 'Protocolo próprio' },
] as const

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay: i },
  }),
}

const LINE_IN: Variants = {
  hidden: { scaleX: 0 },
  visible: (i: number) => ({
    scaleX: 1,
    transition: { duration: 1, ease: EASE, delay: i },
  }),
}

function PortraitImage() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [30, -30])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.03, 1, 1.02])

  return (
    <div ref={ref} className="relative h-full w-full">
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="doctor-mask" clipPathUnits="objectBoundingBox">
            <path d="M 0.03 0 C 0.12 -0.01, 0.35 0.01, 0.5 0 C 0.7 -0.01, 0.88 0.02, 0.97 0.05 C 1.01 0.12, 1 0.3, 0.99 0.5 C 0.98 0.7, 1.01 0.85, 0.97 0.95 C 0.88 1.01, 0.65 0.99, 0.45 1 C 0.25 1.01, 0.08 0.98, 0.03 0.92 C -0.01 0.82, 0.01 0.6, 0 0.4 C -0.01 0.2, 0.01 0.08, 0.03 0" />
          </clipPath>
        </defs>
      </svg>

      <motion.div
        className="h-full w-full overflow-hidden rounded-[1.5rem] md:rounded-[2rem]"
        style={{ clipPath: 'url(#doctor-mask)' }}
      >
        <motion.div className="h-full w-full" style={{ y, scale }}>
          <img
            src="/images/day-clinica/Dra, Dayse Rodrigues.png"
            alt="Dra. Dayse Rodrigues"
            className="h-full w-full object-cover object-top"
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute -right-3 top-[12%] h-[140px] w-[1px] bg-gradient-to-b from-transparent via-champagne/25 to-transparent md:-right-5 md:h-[200px]"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 1.4, duration: 1.2, ease: EASE }}
        style={{ transformOrigin: 'top' }}
      />
    </div>
  )
}

function EditorialQuote() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className="relative"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1, delay: 0.8, ease: EASE }}
    >
      <div className="relative rounded-2xl border border-sand/25 bg-warm-white/80 p-8 backdrop-blur-sm md:p-10">
        <span
          aria-hidden="true"
          className="absolute -left-1 -top-5 select-none font-display text-8xl leading-none text-champagne/20 md:text-9xl"
        >
          &ldquo;
        </span>

        <blockquote className="relative">
          <p className="font-display text-xl italic leading-[1.6] text-graphite md:text-2xl">
            Tratar a saúde de dentro para fora, realçando a beleza que já existe.
          </p>
        </blockquote>

        <div className="mt-6 flex items-center gap-4">
          <div className="h-[1px] w-12 bg-champagne" />
          <span className="font-display text-base italic tracking-wide text-graphite/70">
            Filosofia Day Clínica
          </span>
        </div>
      </div>
    </motion.div>
  )
}

function SealBadge({
  item,
  index,
}: {
  item: (typeof SEAL_ITEMS)[number]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: EASE, delay: 0.1 + index * 0.08 }}
      className="group relative overflow-hidden rounded-xl border border-sand/30 bg-warm-white p-6 transition-all duration-500 hover:border-champagne/40 hover:shadow-md md:p-7"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-champagne/50 bg-champagne/10">
          <span className="font-display text-sm font-medium text-champagne">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="h-[1px] flex-1 bg-champagne/20 transition-colors duration-500 group-hover:bg-champagne/40" />
      </div>

      <h4 className="font-display text-lg font-medium text-graphite">
        {item.label}
      </h4>
      <p className="mt-1.5 font-sans text-[11px] uppercase tracking-[0.15em] text-champagne/70">
        {item.detail}
      </p>
    </motion.div>
  )
}

export default function Doctor() {
  const sectionRef = useRef<HTMLElement>(null)
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHasLoaded(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="doctor"
      className="relative overflow-hidden py-20 md:py-0 md:min-h-screen"
      style={{
        background:
          'linear-gradient(170deg, rgba(232,216,205,0.25) 0%, rgba(246,241,234,1) 40%, rgba(255,253,249,1) 100%)',
      }}
    >
      {/* ── Desktop layout ────────────────────────── */}
      <div className="hidden md:block">
        <div className="relative mx-auto max-w-[1400px] px-10 lg:px-16 pt-20 pb-16">
          <div className="grid grid-cols-12 items-start gap-8">
            <div className="col-span-5 lg:col-span-5">
              <motion.p
                className="mb-6 font-sans text-[10px] uppercase tracking-[0.35em] text-champagne/80"
                variants={FADE_UP}
                initial="hidden"
                animate={hasLoaded ? 'visible' : 'hidden'}
                custom={0.2}
              >
                À frente da Day
              </motion.p>

              <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
              >
                <h2 className="font-display text-5xl font-light leading-[1.05] text-graphite xl:text-6xl">
                  Dra. Dayse
                </h2>
                <h2 className="font-display text-5xl font-light italic leading-[1.05] text-copper/80 xl:text-6xl">
                  Rodrigues
                </h2>
              </motion.div>

              <motion.div
                className="aspect-[3/4] w-full"
                initial={{ opacity: 0, x: -40 }}
                animate={hasLoaded ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}
              >
                <PortraitImage />
              </motion.div>
            </div>

            <div className="col-span-6 flex flex-col justify-start gap-7 lg:col-span-6 lg:col-start-7 lg:gap-8 lg:pt-28">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
              >
                <h3 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.12] text-graphite">
                  Ciência para cuidar.
                </h3>
                <h3 className="mt-1 font-display text-[clamp(2rem,4vw,3.5rem)] font-light italic leading-[1.12] text-copper/80">
                  Sensibilidade para compreender.
                </h3>
              </motion.div>

              <motion.div
                className="h-[1px] w-12 origin-left bg-champagne/40"
                variants={LINE_IN}
                initial="hidden"
                animate={hasLoaded ? 'visible' : 'hidden'}
                custom={0.8}
              />

              <motion.div
                className="max-w-lg space-y-5"
                initial={{ opacity: 0, y: 20 }}
                animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
              >
                <p className="font-sans text-[15px] leading-[1.9] text-graphite/65">
                  A Dra. Dayse Rodrigues une conhecimento técnico, atendimento
                  próximo e uma visão integrada da beleza. Seu trabalho parte de
                  uma avaliação individual e do entendimento de que cada pessoa
                  possui necessidades, histórias e objetivos diferentes.
                </p>
                <p className="font-sans text-[15px] leading-[1.9] text-graphite/65">
                  Na Day Clínica, o cuidado não busca transformar alguém em outra
                  pessoa. Ele valoriza características, respeita identidades e
                  acompanha cada paciente em uma jornada conduzida com atenção.
                </p>
              </motion.div>

              <EditorialQuote />

              <motion.div
                className="grid grid-cols-2 gap-3 lg:gap-4"
                initial={{ opacity: 0 }}
                animate={hasLoaded ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                {SEAL_ITEMS.map((item, i) => (
                  <SealBadge key={item.label} item={item} index={i} />
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: EASE, delay: 1.4 }}
              >
                <Button
                  as="a"
                  href={SITE.phoneLink}
                  variant="secondary"
                  size="md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!border-petroleum/20 !text-graphite/70 hover:!bg-petroleum hover:!text-warm-white"
                >
                  Converse com a Dra. Dayse
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile layout ─────────────────────────── */}
      <div className="md:hidden">
        <div className="mx-auto max-w-lg px-6 pt-24 pb-12">
          <motion.p
            className="mb-6 font-sans text-[10px] uppercase tracking-[0.35em] text-champagne/70"
            variants={FADE_UP}
            initial="hidden"
            animate={hasLoaded ? 'visible' : 'hidden'}
            custom={0.2}
          >
            À frente da Day
          </motion.p>

          <motion.div
            className="aspect-[3/4] w-full"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={hasLoaded ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          >
            <PortraitImage />
          </motion.div>

          <motion.div
            className="relative -mt-16 z-10 mx-4 rounded-2xl border border-sand/10 bg-ivory/90 p-6 backdrop-blur-md"
            initial={{ opacity: 0, y: 20 }}
            animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
          >
            <h2 className="font-display text-3xl font-light leading-[1.1] text-graphite">
              Dra. Dayse{' '}
              <span className="italic text-copper/80">Rodrigues</span>
            </h2>
            <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.2em] text-champagne/50">
              Farmacêutica bioquímica
            </p>
          </motion.div>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
          >
            <h3 className="font-display text-[clamp(1.75rem,6vw,2.5rem)] font-light leading-[1.12] text-graphite">
              Ciência para cuidar.
            </h3>
            <h3 className="mt-1 font-display text-[clamp(1.75rem,6vw,2.5rem)] font-light italic leading-[1.12] text-copper/80">
              Sensibilidade para compreender.
            </h3>
          </motion.div>

          <motion.div
            className="my-8 h-[1px] w-10 origin-left bg-champagne/40"
            variants={LINE_IN}
            initial="hidden"
            animate={hasLoaded ? 'visible' : 'hidden'}
            custom={0.9}
          />

          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, y: 15 }}
            animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE, delay: 1.0 }}
          >
            <p className="font-sans text-sm leading-[1.9] text-graphite/65">
              A Dra. Dayse Rodrigues une conhecimento técnico, atendimento
              próximo e uma visão integrada da beleza. Seu trabalho parte de uma
              avaliação individual e do entendimento de que cada pessoa possui
              necessidades, histórias e objetivos diferentes.
            </p>
            <p className="font-sans text-sm leading-[1.9] text-graphite/65">
              Na Day Clínica, o cuidado não busca transformar alguém em outra
              pessoa. Ele valoriza características, respeita identidades e
              acompanha cada paciente em uma jornada conduzida com atenção.
            </p>
          </motion.div>

          <div className="mt-10">
            <EditorialQuote />
          </div>

          <motion.div
            className="mt-10 grid grid-cols-2 gap-3"
            initial={{ opacity: 0 }}
            animate={hasLoaded ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            {SEAL_ITEMS.map((item, i) => (
              <SealBadge key={item.label} item={item} index={i} />
            ))}
          </motion.div>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 15 }}
            animate={hasLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: 1.5 }}
          >
            <Button
              as="a"
              href={SITE.phoneLink}
              variant="secondary"
              size="md"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full !border-petroleum/20 !text-graphite/70 hover:!bg-petroleum hover:!text-warm-white"
            >
              Converse com a Dra. Dayse
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Decorative grain */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.02]"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />
    </section>
  )
}
