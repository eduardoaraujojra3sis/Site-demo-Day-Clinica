import { useRef, useState, useCallback, useEffect, useMemo } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
  type Variants,
} from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Button from '../ui/Button'

const HERO_WHATSAPP =
  'https://wa.me/5562999072310?text=Ol%C3%A1%2C%20conheci%20o%20site%20da%20Day%20Cl%C3%ADnica%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.'

const EASE = [0.22, 1, 0.36, 1] as const

const MASK_REVEAL: Variants = {
  hidden: { y: '110%' },
  visible: (i: number) => ({
    y: '0%',
    transition: {
      duration: 1.1,
      ease: EASE,
      delay: 0.6 + i * 0.09,
    },
  }),
}

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: EASE,
      delay: i,
    },
  }),
}

const LINE_DRAW: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.2, ease: EASE, delay: 1.4 },
  },
}

const CURVE_DRAW: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number) => ({
    pathLength: 1,
    opacity: 0.12,
    transition: {
      pathLength: { duration: 3, ease: 'easeInOut', delay: 0.5 + i * 0.4 },
      opacity: { duration: 1, delay: 0.5 + i * 0.4 },
    },
  }),
}

function MouseHalo() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 60, damping: 30 })
  const springY = useSpring(mouseY, { stiffness: 60, damping: 30 })

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [mouseX, mouseY])

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[1] hidden md:block"
      aria-hidden="true"
    >
      <motion.div
        className="absolute h-[500px] w-[500px] rounded-full"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(221,170,136,0.06) 0%, rgba(200,143,106,0.03) 40%, transparent 70%)',
        }}
      />
    </motion.div>
  )
}

function BotanicalCurves() {
  const shouldReduceMotion = useReducedMotion()

  const curves = useMemo(
    () => [
      'M -100 300 C 200 200, 400 500, 700 350 S 1100 150, 1400 400',
      'M -50 500 C 250 350, 500 600, 800 450 S 1200 250, 1500 500',
      'M 0 200 C 300 100, 600 350, 900 200 S 1300 50, 1600 300',
    ],
    [],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {curves.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="#DDAA88"
            strokeWidth="0.5"
            strokeLinecap="round"
            variants={CURVE_DRAW}
            initial="hidden"
            animate={shouldReduceMotion ? undefined : 'visible'}
            custom={i}
          />
        ))}
      </svg>
    </div>
  )
}

function OrganicMask({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2rem] md:rounded-[3rem]">
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath
            id="organic-mask"
            clipPathUnits="objectBoundingBox"
          >
            <path d="M 0.02 0.05 C 0.15 -0.02, 0.4 -0.01, 0.55 0.02 C 0.75 0.06, 0.92 0.03, 0.98 0.1 C 1.02 0.2, 1.01 0.45, 0.99 0.6 C 0.97 0.78, 1.01 0.9, 0.95 0.96 C 0.82 1.02, 0.55 0.99, 0.35 0.97 C 0.15 0.95, 0.03 0.98, 0.01 0.88 C -0.01 0.72, 0.02 0.5, 0.01 0.3 C 0 0.15, -0.02 0.1, 0.02 0.05" />
          </clipPath>
        </defs>
      </svg>
      <div className="h-full w-full" style={{ clipPath: 'url(#organic-mask)' }}>
        {children}
      </div>
    </div>
  )
}

function MaskedTitle({ children, index }: { children: React.ReactNode; index: number }) {
  return (
    <div className="overflow-hidden py-[0.15em]">
      <motion.span
        className="block"
        variants={MASK_REVEAL}
        initial="hidden"
        animate="visible"
        custom={index}
      >
        {children}
      </motion.span>
    </div>
  )
}

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 md:bottom-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.4, duration: 1 }}
    >
      <motion.div
        className="flex flex-col items-center gap-2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown size={18} strokeWidth={1} className="text-warm-white/50" />
      </motion.div>
      <span className="font-sans text-[9px] uppercase tracking-[0.35em] text-sand/50">
        Role
      </span>
    </motion.div>
  )
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setHasLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -30])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 0.6])

  const handleScroll = useCallback(() => {
    const manifesto = document.querySelector('#manifesto')
    manifesto?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] overflow-hidden bg-petroleum-deep"
    >
      <MouseHalo />
      <BotanicalCurves />

      <div className="absolute inset-0 z-[2] bg-petroleum/30" aria-hidden="true" />

      <motion.div
        className="absolute inset-0 z-[3]"
        style={{ opacity: overlayOpacity }}
        aria-hidden="true"
      >
        <div className="h-full w-full bg-gradient-to-b from-petroleum-deep/0 via-petroleum/40 to-petroleum-deep" />
      </motion.div>

      {/* Large monogram D watermark */}
      <div className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none" aria-hidden="true">
        <span className="font-display font-light text-[30vw] leading-none text-warm-white/[0.03] select-none">
          D
        </span>
      </div>

      <div className="relative z-10 flex h-full w-full items-center">
        {/* ── Mobile layout ──────────────────────────── */}
        <div className="mx-auto flex h-full w-full flex-col justify-center px-5 pt-28 pb-12 md:hidden">
          <motion.div
            className="relative z-20"
            style={{ y: textY }}
          >
            <h1 className="mb-6">
              <MaskedTitle index={0}>
                <span className="block font-display text-[clamp(2rem,8vw,3.5rem)] font-light leading-[1.08] text-warm-white">
                  Beleza que revela
                </span>
              </MaskedTitle>

              <MaskedTitle index={1}>
                <span className="mt-1 block font-display text-[clamp(2rem,8vw,3.5rem)] font-light leading-[1.08] text-warm-white">
                  a{' '}
                  <em className="font-display italic text-champagne">sua essência.</em>
                </span>
              </MaskedTitle>
            </h1>

            <motion.div
              className="mb-6 h-[1px] w-12 origin-left bg-champagne/50"
              variants={LINE_DRAW}
              initial="hidden"
              animate="visible"
            />

            <motion.p
              className="mb-8 max-w-md font-sans text-sm leading-[1.8] text-sand/80"
              variants={FADE_UP}
              initial="hidden"
              animate="visible"
              custom={1.2}
            >
              Estética, saúde e bem-estar em uma experiência criada para valorizar
              sua beleza com cuidado, conhecimento e intenção.
            </motion.p>

            <motion.div
              className="flex flex-col gap-3"
              variants={FADE_UP}
              initial="hidden"
              animate="visible"
              custom={1.5}
            >
              <Button
                as="a"
                href={HERO_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                className="!bg-champagne !text-petroleum-deep hover:!bg-copper w-full"
              >
                Agendar minha avaliação
              </Button>
              <Button
                as="a"
                href="#manifesto"
                variant="ghost"
                size="md"
                className="!text-warm-white/60 after:!bg-warm-white/60 hover:!text-warm-white w-full"
                onClick={(e) => {
                  e.preventDefault()
                  handleScroll()
                }}
              >
                Conhecer a Day Clínica
              </Button>
            </motion.div>

            <motion.div
              className="mt-8 flex items-center gap-3"
              variants={FADE_UP}
              initial="hidden"
              animate="visible"
              custom={1.8}
            >
              <div className="h-[1px] w-6 bg-champagne/30" />
              <p className="font-serif text-[11px] italic tracking-wide text-sand/60">
                Dra. Dayse Rodrigues · Farmacêutica esteta
              </p>
            </motion.div>
          </motion.div>

          {/* Mobile image — smaller, below text */}
          <motion.div
            className="relative z-10 mt-8 w-full"
            initial={{ opacity: 0, scale: 1.08, y: 30 }}
            animate={hasLoaded ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
          >
            <div className="relative mx-auto w-full max-w-[280px]">
              <OrganicMask>
                <motion.div
                  className="aspect-[3/4] w-full"
                  style={{ y: imageY, scale: imageScale }}
                >
                  <img
                    src="/images/day-clinica/Dra, Dayse Rodrigues.png"
                    alt="Dra. Dayse Rodrigues"
                    className="h-full w-full object-cover object-top"
                  />
                </motion.div>
              </OrganicMask>

              <motion.div
                className="absolute -bottom-4 -left-4 z-30 rounded-xl border border-white/[0.08] bg-white/[0.06] px-4 py-3 backdrop-blur-md"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, duration: 0.8, ease: EASE }}
              >
                <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-warm-white/60">
                  Estética · Saúde
                </p>
                <p className="mt-0.5 font-display text-sm italic text-champagne/80">
                  Essência em Cada Detalhe
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ── Desktop layout ────────────────────────── */}
        <div className="hidden md:mx-auto md:flex md:h-full md:w-full md:max-w-[1400px] md:items-center md:px-10 md:py-24 lg:px-16">
          <div className="grid h-full w-full grid-cols-12 items-center gap-6">
            {/* ── Text ─────────────────────────────────── */}
            <motion.div
              className="relative z-20 col-span-7 lg:col-span-6"
              style={{ y: textY }}
            >
              <h1 className="mb-8">
                <MaskedTitle index={0}>
                  <span className="block font-display text-[clamp(2.2rem,6vw,5rem)] font-light leading-[1.08] text-warm-white">
                    Beleza que revela
                  </span>
                </MaskedTitle>

                <MaskedTitle index={1}>
                  <span className="mt-2 block font-display text-[clamp(2.2rem,6vw,5rem)] font-light leading-[1.08] text-warm-white">
                    a{' '}
                    <em className="font-display italic text-champagne">sua essência.</em>
                  </span>
                </MaskedTitle>
              </h1>

              <motion.div
                className="mb-8 h-[1px] w-16 origin-left bg-champagne/50"
                variants={LINE_DRAW}
                initial="hidden"
                animate="visible"
              />

              <motion.p
                className="mb-10 max-w-md font-sans text-sm leading-[1.8] text-sand/80 sm:text-[15px]"
                variants={FADE_UP}
                initial="hidden"
                animate="visible"
                custom={1.2}
              >
                Estética, saúde e bem-estar em uma experiência criada para valorizar
                sua beleza com cuidado, conhecimento e intenção.
              </motion.p>

              <motion.div
                className="flex flex-col gap-4 sm:flex-row sm:items-center"
                variants={FADE_UP}
                initial="hidden"
                animate="visible"
                custom={1.5}
              >
                <Button
                  as="a"
                  href={HERO_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  className="!bg-champagne !text-petroleum-deep hover:!bg-copper w-full sm:w-auto"
                >
                  Agendar minha avaliação
                </Button>
                <Button
                  as="a"
                  href="#manifesto"
                  variant="ghost"
                  size="md"
                  className="!text-warm-white/60 after:!bg-warm-white/60 hover:!text-warm-white w-full sm:w-auto"
                  onClick={(e) => {
                    e.preventDefault()
                    handleScroll()
                  }}
                >
                  Conhecer a Day Clínica
                </Button>
              </motion.div>

              <motion.div
                className="mt-12 flex items-center gap-3"
                variants={FADE_UP}
                initial="hidden"
                animate="visible"
                custom={1.8}
              >
                <div className="h-[1px] w-8 bg-champagne/30" />
                <p className="font-serif text-xs italic tracking-wide text-sand/60">
                  Dra. Dayse Rodrigues · Farmacêutica esteta
                </p>
              </motion.div>
            </motion.div>

            {/* ── Image ────────────────────────────────── */}
            <motion.div
              className="relative z-10 col-span-5 lg:col-span-5 lg:col-start-8"
              initial={{ opacity: 0, scale: 1.08, x: 40 }}
              animate={hasLoaded ? { opacity: 1, scale: 1, x: 0 } : {}}
              transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
            >
              <div className="relative mx-auto w-full max-w-none">
                <OrganicMask>
                  <motion.div
                    className="aspect-[3/4] w-full"
                    style={{ y: imageY, scale: imageScale }}
                  >
                    <img
                      src="/images/day-clinica/Dra, Dayse Rodrigues.png"
                      alt="Dra. Dayse Rodrigues"
                      className="h-full w-full object-cover object-top"
                    />
                  </motion.div>
                </OrganicMask>

                {/* Frosted glass accent card */}
                <motion.div
                  className="absolute -bottom-6 -left-6 z-30 rounded-2xl border border-white/[0.08] bg-white/[0.06] px-5 py-4 backdrop-blur-md sm:-bottom-8 sm:-left-8"
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 1.8, duration: 0.8, ease: EASE }}
                >
                  <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-warm-white/60">
                    Estética · Saúde
                  </p>
                  <p className="mt-1 font-display text-lg italic text-champagne/80">
                    Essência em Cada Detalhe
                  </p>
                </motion.div>

                {/* Thin decorative line */}
                <motion.div
                  className="absolute -right-4 top-[15%] hidden h-[120px] w-[1px] bg-gradient-to-b from-transparent via-champagne/20 to-transparent lg:block"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 2, duration: 1.2, ease: EASE }}
                  style={{ transformOrigin: 'top' }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <ScrollIndicator />

      {/* Grain texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[50] opacity-[0.025]"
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
