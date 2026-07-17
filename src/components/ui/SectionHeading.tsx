import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

const SectionHeading = React.forwardRef<HTMLDivElement, SectionHeadingProps>(
  (
    {
      eyebrow,
      title,
      subtitle,
      align = 'left',
      light = false,
      className = '',
    },
    ref
  ) => {
    const containerAlign = align === 'center' ? 'text-center' : 'text-left';
    const eyebrowColor = light ? 'text-champagne' : 'text-champagne';
    const titleColor = light ? 'text-warm-white' : 'text-graphite';
    const subtitleColor = light ? 'text-sand' : 'text-graphite/60';

    return (
      <div
        ref={ref}
        className={`${containerAlign} ${className}`}
      >
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`
              font-sans text-xs uppercase tracking-[0.3em] mb-4
              ${eyebrowColor}
            `}
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h2
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`
            font-display font-light leading-[1.1]
            text-4xl sm:text-5xl lg:text-6xl
            ${titleColor}
          `}
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`
              font-sans font-light text-base sm:text-lg leading-relaxed mt-6
              ${align === 'center' ? 'max-w-xl mx-auto' : 'max-w-lg'}
              ${subtitleColor}
            `}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    );
  }
);

SectionHeading.displayName = 'SectionHeading';

export default SectionHeading;
