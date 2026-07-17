import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { EXPERIENCE_PILLARS } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'
import PlaceholderImage from '../ui/PlaceholderImage'

const PILLAR_NUMBERS = ['01', '02', '03', '04'] as const

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [-30, 30])

  return (
    <section ref={sectionRef} className="bg-petroleum-deep py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <SectionHeading
          eyebrow="A Experiência"
          title="Um cuidado que vai além da estética"
          align="center"
          light
        />

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="mx-auto mt-8 max-w-3xl text-center font-sans text-lg leading-relaxed text-sand"
        >
          Na Day Clínica, estética e saúde caminham juntas. Cada protocolo é desenhado
          de forma integral, unindo ciência de ponta a uma escuta atenciosa — porque o
          seu melhor resultado começa quando cuidamos de você como um todo.
        </motion.p>

        <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {EXPERIENCE_PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2 + i * 0.1,
              }}
              className="group rounded-sm border border-champagne/20 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-champagne/40"
            >
              <span className="mb-4 block font-sans text-xs font-semibold tracking-widest text-champagne">
                {PILLAR_NUMBERS[i]}
              </span>
              <h3 className="mb-3 font-display text-2xl text-warm-white">{pillar.title}</h3>
              <p className="font-sans text-sm leading-relaxed text-sand">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          ref={imageRef}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24 overflow-hidden rounded-sm"
        >
          <motion.div style={{ y: imageY }}>
            <PlaceholderImage
              variant="abstract"
              className="w-full aspect-[21/9] object-cover"
              alt="Experiência Day Clínica"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
