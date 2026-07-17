import { useState, useRef, useCallback, useEffect, useMemo } from 'react'
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  type Variants,
} from 'framer-motion'
import {
  Sparkles,
  Droplets,
  Heart,
  Activity,
  PenTool,
  Gem,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { CATEGORIES, SITE, type CategoryId } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'

const ICON_MAP: Record<string, LucideIcon> = {
  Sparkles,
  Droplets,
  Heart,
  Activity,
  PenTool,
  Gem,
}

const EASE = [0.22, 1, 0.36, 1] as const

const WHATSAPP_BASE =
  'https://wa.me/5562999072310?text='

function buildWhatsAppMessage(categoryTitle: string) {
  const msg = `Olá, gostaria de saber mais sobre o cuidado "${categoryTitle}" na Day Clínica.`
  return WHATSAPP_BASE + encodeURIComponent(msg)
}

/* ── Visual panel for each category ─────────────────── */

function CategoryVisual({
  category,
  isActive,
}: {
  category: (typeof CATEGORIES)[number]
  isActive: boolean
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] md:rounded-[2rem]">
      <AnimatePresence mode="wait">
        {isActive && (
          <motion.div
            key={category.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${category.gradient}`}
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span
                className="select-none font-display text-[10rem] font-light leading-none text-white/[0.06] md:text-[14rem]"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
              >
                {category.number}
              </motion.span>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              {(() => {
                const Icon = ICON_MAP[category.icon]
                return Icon ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                  >
                    <Icon
                      size={56}
                      strokeWidth={0.8}
                      className="text-white/20 md:h-20 md:w-20"
                    />
                  </motion.div>
                ) : null
              })()}
            </div>

            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'repeat',
                backgroundSize: '128px 128px',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ── Desktop: category row (left column) ────────────── */

function DesktopCategoryRow({
  category,
  index,
  isActive,
  onSelect,
}: {
  category: (typeof CATEGORIES)[number]
  index: number
  isActive: boolean
  onSelect: () => void
}) {
  const Icon = ICON_MAP[category.icon]

  return (
    <motion.button
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
      className={`group relative w-full text-left transition-all duration-500 rounded-lg ${
        isActive
          ? 'opacity-100 bg-petroleum/[0.04]'
          : 'opacity-60 hover:opacity-85 hover:bg-petroleum/[0.02]'
      }`}
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: isActive ? 1 : 0.6, x: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.1 + index * 0.06 }}
      aria-pressed={isActive}
      aria-label={`Categoria: ${category.title}`}
      tabIndex={0}
    >
      <div className="flex items-center gap-5 py-5 md:py-6 pl-4">
        <span className="w-8 font-display text-sm text-champagne">
          {category.number}
        </span>

        <div
          className={`h-[1px] flex-shrink-0 transition-all duration-500 ${
            isActive ? 'w-10 bg-champagne' : 'w-5 bg-champagne/50'
          }`}
        />

        <div className="flex items-center gap-3">
          {Icon && (
            <Icon
              size={18}
              strokeWidth={1.2}
              className={`transition-colors duration-500 ${
                isActive ? 'text-champagne' : 'text-sand/60'
              }`}
            />
          )}
          <h3
            className={`font-display text-2xl font-light transition-colors duration-500 md:text-3xl ${
              isActive ? 'text-graphite' : 'text-graphite/75'
            }`}
          >
            {category.title}
          </h3>
        </div>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="pb-6 pl-[5.5rem]">
              <p className="mb-2 font-sans text-[11px] uppercase tracking-[0.2em] text-champagne font-medium">
                {category.treatments}
              </p>
              <p className="max-w-sm font-sans text-sm leading-[1.8] text-graphite/80">
                {category.description}
              </p>

              <motion.a
                href={buildWhatsAppMessage(category.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.15em] text-petroleum transition-colors duration-300 hover:text-copper"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                Conversar sobre este cuidado
                <ArrowRight size={14} strokeWidth={1.5} />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

/* ── Mobile: vertical card ──────────────────────────── */

function MobileCategoryCard({
  category,
  index,
  isActive,
  onSelect,
}: {
  category: (typeof CATEGORIES)[number]
  index: number
  isActive: boolean
  onSelect: () => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const Icon = ICON_MAP[category.icon]

  useEffect(() => {
    if (isActive && cardRef.current) {
      cardRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      })
    }
  }, [isActive])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.1 + index * 0.08 }}
    >
      <button
        onClick={onSelect}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelect()
          }
        }}
        className={`w-full text-left transition-all duration-500 rounded-2xl border p-6 ${
          isActive
            ? 'border-champagne/40 bg-ivory shadow-sm'
            : 'border-sand/15 bg-ivory/60 hover:border-sand/25 hover:bg-ivory/80'
        }`}
        aria-pressed={isActive}
        aria-label={`Categoria: ${category.title}`}
        tabIndex={0}
      >
        <div className="flex items-center gap-4">
          <span className="font-display text-xs text-champagne font-medium">
            {category.number}
          </span>
          <div
            className={`h-[1px] transition-all duration-500 ${
              isActive ? 'w-6 bg-champagne' : 'w-3 bg-champagne/50'
            }`}
          />
          {Icon && (
            <Icon
              size={18}
              strokeWidth={1.2}
              className={`transition-colors duration-500 ${
                isActive ? 'text-champagne' : 'text-sand/60'
              }`}
            />
          )}
          <h3
            className={`font-display text-xl font-light transition-colors duration-500 ${
              isActive ? 'text-graphite' : 'text-graphite/75'
            }`}
          >
            {category.title}
          </h3>
        </div>

        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="mt-5">
                <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <CategoryVisual category={category} isActive={isActive} />
                </div>
                <p className="mb-1 font-sans text-[10px] uppercase tracking-[0.2em] text-champagne font-medium">
                  {category.treatments}
                </p>
                <p className="mt-3 font-sans text-sm leading-[1.8] text-graphite/80">
                  {category.description}
                </p>
                <a
                  href={buildWhatsAppMessage(category.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.15em] text-copper transition-colors duration-300 hover:text-graphite"
                >
                  Conversar sobre este cuidado
                  <ArrowRight size={14} strokeWidth={1.5} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  )
}

/* ── Main component ─────────────────────────────────── */

export default function Treatments() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  const [activeIndex, setActiveIndex] = useState(0)
  const activeCategory = CATEGORIES[activeIndex]

  const handleSelect = useCallback((index: number) => {
    setActiveIndex(index)
  }, [])

  const bgStyle = useMemo(() => {
    const hex = activeCategory.accent
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, 0.04)`
  }, [activeCategory])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!section.contains(document.activeElement)) return

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault()
        setActiveIndex((prev) => (prev + 1) % CATEGORIES.length)
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        setActiveIndex(
          (prev) => (prev - 1 + CATEGORIES.length) % CATEGORIES.length,
        )
      }
    }

    section.addEventListener('keydown', handleKeyDown)
    return () => section.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <section
      id="treatments"
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:py-32"
    >
      <motion.div
        className="absolute inset-0 transition-colors duration-1000"
        animate={{ backgroundColor: bgStyle }}
        transition={{ duration: 1, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          eyebrow="Universo Day"
          title="Cuidado que começa em você"
          subtitle="Cada escolha nasce de uma escuta atenta, de uma avaliação individual e do respeito à sua identidade."
          align="center"
        />

        {/* ── Desktop layout ────────────────────── */}
        <div className="mt-16 hidden md:mt-20 md:block">
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-5">
              <div className="sticky top-28">
                {CATEGORIES.map((cat, i) => (
                  <DesktopCategoryRow
                    key={cat.id}
                    category={cat}
                    index={i}
                    isActive={i === activeIndex}
                    onSelect={() => handleSelect(i)}
                  />
                ))}
              </div>
            </div>

            <div className="col-span-7">
              <div className="sticky top-28 aspect-[4/5] w-full lg:aspect-[3/4]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    className="h-full w-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <CategoryVisual
                      category={activeCategory}
                      isActive={true}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Overlay info card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id + '-info'}
                    className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/[0.1] bg-white/[0.08] p-6 backdrop-blur-md md:bottom-8 md:left-8 md:right-8 md:p-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-display text-xs text-champagne font-medium">
                        {activeCategory.number}
                      </span>
                      <div className="h-[1px] w-4 bg-champagne/40" />
                      <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-champagne">
                        {activeCategory.treatments}
                      </p>
                    </div>
                    <h4 className="mt-3 font-display text-2xl font-light text-warm-white">
                      {activeCategory.title}
                    </h4>
                    <p className="mt-3 max-w-lg font-sans text-sm leading-[1.8] text-sand">
                      {activeCategory.description}
                    </p>
                    <a
                      href={buildWhatsAppMessage(activeCategory.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.15em] text-champagne transition-colors duration-300 hover:text-warm-white"
                    >
                      Conversar sobre este cuidado
                      <ArrowRight size={14} strokeWidth={1.5} />
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* ── Mobile layout ─────────────────────── */}
        <div className="mt-12 space-y-4 md:hidden">
          {CATEGORIES.map((cat, i) => (
            <MobileCategoryCard
              key={cat.id}
              category={cat}
              index={i}
              isActive={i === activeIndex}
              onSelect={() => handleSelect(i)}
            />
          ))}
        </div>

        {/* ── Disclaimer ────────────────────────── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mx-auto mt-20 max-w-2xl text-center font-sans text-xs italic leading-relaxed text-graphite/65"
        >
          {SITE.disclaimer}
        </motion.p>
      </div>
    </section>
  )
}
