import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { TEAM, type TeamMember } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'

const EASE = [0.22, 1, 0.36, 1] as const

const GRADIENTS = [
  'from-[#002F3C] via-[#003F50] to-[#DDAA88]',
  'from-[#003F50] via-[#1a5a6a] to-[#C88F6A]',
  'from-[#002F3C] via-[#003F50] to-[#E8D8CD]',
  'from-[#003F50] via-[#1a5a6a] to-[#DDAA88]',
  'from-[#002F3C] via-[#003F50] to-[#C88F6A]',
  'from-[#003F50] via-[#1a5a6a] to-[#E8D8CD]',
]

const DESKTOP_ASPECTS = [
  'aspect-[3/4]',
  'aspect-[4/5]',
  'aspect-[1/1]',
  'aspect-[4/5]',
  'aspect-[3/4]',
  'aspect-[16/9]',
]

const MOBILE_OFFSETS = [
  '',
  'ml-4 w-[85%]',
  'mr-4 w-[85%]',
  'ml-8 w-[80%]',
  'mr-4 w-[85%]',
  '',
]

interface CardProps {
  member: TeamMember
  index: number
  aspectClass: string
}

function TeamCard({ member, index, aspectClass }: CardProps) {
  const [revealed, setRevealed] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: '-40px' })

  const toggleReveal = () => setRevealed((v) => !v)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleReveal()
    }
  }

  const number = String(index + 1).padStart(2, '0')

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.1 }}
      className="group relative"
    >
      <div className={`relative w-full overflow-hidden rounded-[1.5rem] ${aspectClass}`}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -right-4 select-none font-display text-[8rem] font-light leading-none text-white/[0.06] md:text-[10rem]"
        >
          {number}
        </span>

        {index === 0 ? (
          <img
            src="/images/day-clinica/Dra Dayse Rodrigues 2.png"
            alt={member.name}
            className="absolute inset-0 h-full w-full object-cover object-top"
            loading="eager"
            draggable={false}
            style={{ imageRendering: 'auto' }}
          />
        ) : (
          <div
            className={`absolute inset-0 bg-gradient-to-br ${GRADIENTS[index % GRADIENTS.length]}`}
          />
        )}

        <div className="absolute inset-0 flex items-center justify-center">
          {index !== 0 && (
            <span className="select-none font-display text-5xl font-light text-white/[0.12] md:text-7xl">
              {member.initial}
            </span>
          )}
        </div>

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '128px 128px',
          }}
        />

        <button
          onClick={toggleReveal}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          aria-label={member.name}
          className="absolute inset-0 z-10 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
        />

        <div className="absolute inset-0 z-20 flex flex-col justify-end p-5 md:p-6">
          <div
            className="absolute bottom-0 left-0 right-0 h-[60%] pointer-events-none"
            style={{
              background: 'linear-gradient(to top, rgba(0,47,60,0.85) 0%, rgba(0,47,60,0.5) 40%, transparent 100%)',
            }}
          />
          <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-1">
            <h3 className="font-display text-2xl font-medium text-warm-white md:text-3xl" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.3)' }}>
              {member.name}
            </h3>
            <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.2em] text-warm-white/80">
              {member.role}
            </p>
          </div>

          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  <div className="mb-3 h-px w-8 bg-champagne/30" />
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.15em] text-warm-white/70">
                    Conheça
                  </p>
                  <p className="mt-1 font-display text-sm italic text-champagne/70">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-white/[0.06]" />
      </div>
    </motion.div>
  )
}

export default function Team() {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section
      id="team"
      ref={sectionRef}
      className="relative overflow-hidden bg-ivory py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-sand/[0.08]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-4"
        >
          <p className="font-sans text-[10px] uppercase tracking-[0.35em] text-champagne/80 mb-4">
            Equipe
          </p>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-light leading-[1.08] text-graphite">
            Múltiplos cuidados.
          </h2>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-light italic leading-[1.08] text-copper/80">
            Uma experiência integrada.
          </h2>
        </motion.div>

        {/* Desktop: editorial masonry */}
        <div className="mt-16 hidden md:block">
          <div className="grid grid-cols-12 items-start gap-5 lg:gap-6">
            <div className="col-span-5 row-span-2">
              <TeamCard member={TEAM[0]} index={0} aspectClass="aspect-[3/4]" />
            </div>
            <div className="col-span-4">
              <TeamCard member={TEAM[1]} index={1} aspectClass="aspect-[4/5]" />
            </div>
            <div className="col-span-3">
              <TeamCard member={TEAM[2]} index={2} aspectClass="aspect-[1/1]" />
            </div>
            <div className="col-span-3">
              <TeamCard member={TEAM[3]} index={3} aspectClass="aspect-[4/5]" />
            </div>
            <div className="col-span-3">
              <TeamCard member={TEAM[4]} index={4} aspectClass="aspect-[3/4]" />
            </div>
            <div className="col-span-3">
              <TeamCard member={TEAM[5]} index={5} aspectClass="aspect-[16/9]" />
            </div>
          </div>
        </div>

        {/* Mobile: staggered masonry */}
        <div className="mt-12 space-y-5 md:hidden">
          {TEAM.map((member, i) => (
            <div key={member.name} className={MOBILE_OFFSETS[i]}>
              <TeamCard
                member={member}
                index={i}
                aspectClass={DESKTOP_ASPECTS[i]}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
