import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, MessageCircle, Copy, Check } from 'lucide-react'
import { SITE } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'

const ease = [0.22, 1, 0.36, 1] as const

const leftVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
}

const rightVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
}

export default function Location() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(SITE.address).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section ref={ref} id="contact" className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
      <motion.div
        className="bg-petroleum-deep px-8 py-16 md:px-16 lg:px-20 md:py-20 flex flex-col justify-center"
        variants={leftVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        transition={{ duration: 0.8, ease }}
      >
        <SectionHeading
          eyebrow="Contato"
          title="Day Clínica"
          light
        />

        <div className="mt-10 flex flex-col gap-6">
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            transition={{ duration: 0.5, delay: 0.2, ease }}
            className="flex items-start gap-4"
          >
            <Phone className="w-5 h-5 text-champagne flex-shrink-0 mt-0.5" />
            <a
              href={SITE.phoneLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enviar mensagem no WhatsApp"
              className="font-sans text-sm text-sand leading-relaxed transition-colors duration-300 hover:text-warm-white"
            >
              {SITE.phone}
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            transition={{ duration: 0.5, delay: 0.3, ease }}
            className="flex items-start gap-4"
          >
            <Mail className="w-5 h-5 text-champagne flex-shrink-0 mt-0.5" />
            <a
              href={`mailto:${SITE.email}`}
              aria-label="Enviar e-mail"
              className="font-sans text-sm text-sand leading-relaxed transition-colors duration-300 hover:text-warm-white"
            >
              {SITE.email}
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            transition={{ duration: 0.5, delay: 0.4, ease }}
            className="flex items-start gap-4"
          >
            <MapPin className="w-5 h-5 text-champagne flex-shrink-0 mt-0.5" />
            <span className="font-sans text-sm text-sand leading-relaxed">
              {SITE.address}
            </span>
          </motion.div>

          <motion.button
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            transition={{ duration: 0.5, delay: 0.45, ease }}
            onClick={handleCopy}
            className="flex items-center gap-2 ml-9 font-sans text-xs text-champagne/70 hover:text-warm-white transition-colors duration-300 cursor-pointer"
            aria-label="Copiar endereço"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-champagne" />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copiar endereço
              </>
            )}
          </motion.button>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            transition={{ duration: 0.5, delay: 0.5, ease }}
            className="flex items-start gap-4"
          >
            <Clock className="w-5 h-5 text-champagne flex-shrink-0 mt-0.5" />
            <span className="font-sans text-sm text-sand leading-relaxed">
              Atendimento mediante agendamento
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.65, ease }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Button
            variant="accent"
            size="md"
            as="a"
            href={SITE.phoneLink}
            target="_blank"
            rel="noopener noreferrer"
            icon={<MessageCircle className="w-4 h-4" />}
          >
            Agendar pelo WhatsApp
          </Button>
          <Button
            variant="secondary"
            size="md"
            as="a"
            href="https://www.google.com/maps/search/Av.+Goi%C3%A1s,+5833,+Setor+Urias+Magalh%C3%A3es,+Goi%C3%A2nia"
            target="_blank"
            rel="noopener noreferrer"
            icon={<MapPin className="w-4 h-4" />}
            className="!border-warm-white/40 !text-warm-white hover:!bg-warm-white hover:!text-petroleum-deep"
          >
            Abrir rota no Google Maps
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        className="relative bg-ivory min-h-[400px] md:min-h-0"
        variants={rightVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        transition={{ duration: 0.8, ease, delay: 0.15 }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.199!2d-49.2425!3d-16.7109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9359f20c6e5c8b4d%3A0x1234567890abcdef!2sAv.+Goi%C3%A1s%2C+5833+-+Setor+Urias+Magalh%C3%A3es%2C+Goi%C3%A2nia+-+GO!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
          width="100%"
          height="100%"
          style={{ border: 0, minHeight: '100%' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Localização Day Clínica"
          className="absolute inset-0 w-full h-full"
        />
      </motion.div>
    </section>
  )
}
