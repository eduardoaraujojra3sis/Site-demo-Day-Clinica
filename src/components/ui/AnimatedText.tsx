import React from 'react';
import { motion } from 'framer-motion';

type TextVariant = 'words' | 'lines' | 'chars';

interface AnimatedTextProps {
  children: string;
  className?: string;
  delay?: number;
  variant?: TextVariant;
}

const AnimatedText = React.forwardRef<HTMLDivElement, AnimatedTextProps>(
  (
    {
      children,
      className = '',
      delay = 0,
      variant = 'words',
    },
    ref
  ) => {
    const containerVariants = {
      hidden: {},
      visible: {
        transition: {
          staggerChildren: variant === 'chars' ? 0.015 : 0.08,
          delayChildren: delay,
        },
      },
    };

    const childVariants = {
      hidden: {
        opacity: 0,
        y: 24,
        filter: 'blur(4px)',
      },
      visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        },
      },
    };

    const tokenize = (text: string): string[] => {
      if (variant === 'chars') {
        return text.split('');
      }
      return text.split(' ');
    };

    const tokens = tokenize(children);
    const separator = variant === 'chars' ? '' : ' ';

    return (
      <motion.div
        ref={ref}
        className={`${className}`}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        {tokens.map((token, index) => (
          <motion.span
            key={`${token}-${index}`}
            className="inline-block"
            variants={childVariants}
          >
            {token}
            {index < tokens.length - 1 && separator}
          </motion.span>
        ))}
      </motion.div>
    );
  }
);

AnimatedText.displayName = 'AnimatedText';

export default AnimatedText;
