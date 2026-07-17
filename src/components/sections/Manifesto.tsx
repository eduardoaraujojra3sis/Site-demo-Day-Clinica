import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import PlaceholderImage from '../ui/PlaceholderImage'

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-5 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-2"
          >
            <blockquote className="relative pl-8 border-l-2 border-champagne/40">
              <span className="absolute -top-2 -left-3 font-display text-[5rem] leading-none text-champagne/25 select-none" aria-hidden="true">"</span>
              <p className="font-display text-3xl font-light leading-[1.4] text-graphite md:text-4xl lg:text-[2.65rem]">
                Acreditamos que a verdadeira beleza nasce do cuidado integral —
              </p>
              <p className="mt-4 font-display text-3xl font-light italic leading-[1.4] text-petroleum/70 md:text-4xl lg:text-[2.65rem]">
                quando a ciência encontra a sensibilidade, e a estética se torna uma linguagem de amor próprio.
              </p>
            </blockquote>

            <div className="mt-10 flex items-center gap-6">
              <span className="h-px w-12 bg-champagne" />
              <cite className="not-italic font-display text-lg italic text-champagne">
                — Day Clínica
              </cite>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="order-1 lg:order-2 lg:col-span-3"
          >
            <PlaceholderImage
              variant="landscape"
              className="w-full rounded-sm aspect-[4/3] object-cover"
              alt="Manifesto Day Clínica"
            />

            <div className="mt-8 flex justify-start gap-6 font-sans text-xs font-semibold tracking-[0.25em] text-champagne">
              <span>CIÊNCIA</span>
              <span className="text-sand">·</span>
              <span>SENSIBILIDADE</span>
              <span className="text-sand">·</span>
              <span>BELEZA</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
