import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useScrollY } from '../../hooks/useScrollY'
import { SITE, NAV_ITEMS } from '../../data/content'

const SCROLL_THRESHOLD = 80

const overlayVariants: Variants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', damping: 30, stiffness: 250 },
  },
  exit: {
    x: '100%',
    transition: { type: 'spring', damping: 30, stiffness: 300, delay: 0.1 },
  },
}

const navItemVariants: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.15 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
  exit: { opacity: 0, x: 20, transition: { duration: 0.2 } },
}

const menuLineVariants = {
  closed: (scrolled: boolean) => ({
    y: 0,
    rotate: 0,
    opacity: scrolled ? 1 : 0.8,
  }),
  open: (lineIndex: number) => {
    if (lineIndex === 0) return { y: 7, rotate: 45, opacity: 1 }
    if (lineIndex === 1) return { opacity: 0, scaleX: 0 }
    return { y: -7, rotate: -45, opacity: 1 }
  },
}

export default function Header() {
  const scrollY = useScrollY()
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = scrollY > SCROLL_THRESHOLD
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev)
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      setTimeout(() => closeButtonRef.current?.focus(), 100)
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [menuOpen, closeMenu])

  useEffect(() => {
    if (!menuOpen) return
    const menu = menuRef.current
    if (!menu) return

    const focusable = menu.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }

    window.addEventListener('keydown', handleTab)
    return () => window.removeEventListener('keydown', handleTab)
  }, [menuOpen])

  const handleNavClick = useCallback(
    (href: string) => {
      closeMenu()
      setTimeout(() => {
        const el = document.querySelector(href)
        el?.scrollIntoView({ behavior: 'smooth' })
      }, 150)
    },
    [closeMenu],
  )

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        animate={{
          height: scrolled ? 64 : 80,
          backgroundColor: scrolled ? 'rgba(246, 241, 234, 0.92)' : 'rgba(246, 241, 234, 0)',
          backdropFilter: scrolled ? 'blur(12px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto h-full max-w-7xl px-5 sm:px-8 flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('#hero')
            }}
            aria-label={`${SITE.name} - Ir para o início`}
            className="flex items-center select-none"
          >
            <motion.img
              src="/images/day-clinica/logo-day-clinica.png"
              alt={SITE.name}
              animate={{ height: scrolled ? 52 : 64 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-auto"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.href)
                }}
                className="font-sans text-sm text-graphite/70 hover:text-petroleum transition-colors duration-300 tracking-wide"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <motion.a
              href={SITE.phoneLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agende sua consulta pelo WhatsApp"
              className="hidden md:inline-flex items-center gap-2 font-sans text-sm font-medium tracking-wide text-warm-white bg-petroleum px-5 py-2.5 hover:bg-petroleum-deep transition-colors duration-300"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageCircle size={16} strokeWidth={1.5} />
              Agende sua consulta
            </motion.a>

            <button
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="md:hidden relative flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={menuLineVariants}
                  animate={menuOpen ? 'open' : 'closed'}
                  className="block w-6 h-[1.5px] bg-graphite origin-center"
                />
              ))}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="fixed inset-0 z-[60] md:hidden"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
          >
            <motion.div
              className="absolute inset-0 bg-petroleum-deep/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeMenu}
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-petroleum-deep flex flex-col justify-center items-start pl-10 pr-8">
              <button
                ref={closeButtonRef}
                onClick={closeMenu}
                aria-label="Fechar menu"
                className="absolute top-5 right-5 flex flex-col justify-center items-center w-10 h-10 gap-1.5"
              >
                <motion.span
                  variants={menuLineVariants}
                  animate="open"
                  custom={0}
                  className="block w-6 h-[1.5px] bg-warm-white origin-center"
                />
                <motion.span
                  variants={menuLineVariants}
                  animate="open"
                  custom={1}
                  className="block w-6 h-[1.5px] bg-warm-white origin-center"
                />
                <motion.span
                  variants={menuLineVariants}
                  animate="open"
                  custom={2}
                  className="block w-6 h-[1.5px] bg-warm-white origin-center"
                />
              </button>

              <nav className="flex flex-col gap-6" aria-label="Menu mobile">
                {NAV_ITEMS.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    custom={i}
                    variants={navItemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.href)
                    }}
                    className="font-display text-4xl font-light text-warm-white/90 hover:text-champagne transition-colors duration-300"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>

              <motion.a
                href={SITE.phoneLink}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-12 inline-flex items-center gap-3 font-sans text-sm font-medium tracking-wide text-warm-white bg-champagne px-6 py-3 hover:bg-copper transition-colors duration-300"
              >
                <MessageCircle size={16} strokeWidth={1.5} />
                Agende sua consulta
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
