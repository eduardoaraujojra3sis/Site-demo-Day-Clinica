import React from 'react';
import { motion } from 'framer-motion';

type DividerVariant = 'line' | 'dot' | 'organic';
type DividerColor = 'champagne' | 'sage';

interface DividerProps {
  variant?: DividerVariant;
  className?: string;
  animate?: boolean;
  color?: DividerColor;
}

const colorClasses: Record<DividerColor, string> = {
  champagne: 'bg-champagne',
  sage: 'bg-sage',
};

const colorSvg: Record<DividerColor, string> = {
  champagne: '#BCA47A',
  sage: '#89978C',
};

const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  (
    {
      variant = 'line',
      className = '',
      animate = true,
      color = 'champagne',
    },
    ref
  ) => {
    if (variant === 'dot') {
      return (
        <div
          ref={ref}
          className={`flex items-center justify-center py-8 ${className}`}
        >
          <motion.div
            initial={animate ? { opacity: 0, scale: 0 } : {}}
            whileInView={animate ? { opacity: 1, scale: 1 } : {}}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`
              w-2 h-2 rotate-45
              ${colorClasses[color]}
            `}
          />
        </div>
      );
    }

    if (variant === 'organic') {
      return (
        <div
          ref={ref}
          className={`flex items-center justify-center py-4 ${className}`}
        >
          <svg
            viewBox="0 0 400 20"
            className="w-full max-w-md h-5"
            fill="none"
          >
            <motion.path
              d="M0 10 C50 10, 60 2, 100 2 C140 2, 150 18, 200 18 C250 18, 260 2, 300 2 C340 2, 350 10, 400 10"
              stroke={colorSvg[color]}
              strokeWidth="1"
              strokeLinecap="round"
              initial={animate ? { pathLength: 0, opacity: 0 } : { pathLength: 1, opacity: 1 }}
              whileInView={animate ? { pathLength: 1, opacity: 1 } : {}}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={`flex items-center justify-center py-8 ${className}`}
      >
        <motion.div
          className={`h-[1px] w-full ${colorClasses[color]}`}
          initial={animate ? { scaleX: 0 } : {}}
          whileInView={animate ? { scaleX: 1 } : {}}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'center' }}
        />
      </div>
    );
  }
);

Divider.displayName = 'Divider';

export default Divider;
