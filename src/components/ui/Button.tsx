import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
}

type ButtonAsButton = ButtonBaseProps & 
  Omit<HTMLMotionProps<'button'>, keyof ButtonBaseProps> & {
    as?: 'button';
    href?: never;
  };

type ButtonAsAnchor = ButtonBaseProps & 
  Omit<HTMLMotionProps<'a'>, keyof ButtonBaseProps> & {
    as: 'a';
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-petroleum text-warm-white hover:bg-petroleum-deep',
  secondary: 'bg-transparent border border-petroleum text-petroleum hover:bg-petroleum hover:text-warm-white',
  accent: 'bg-champagne text-petroleum-deep hover:bg-copper',
  ghost: 'bg-transparent text-graphite border-none',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const ghostSizeClasses: Record<ButtonSize, string> = {
  sm: 'px-0 py-1',
  md: 'px-0 py-2',
  lg: 'px-0 py-3',
};

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      icon,
      iconPosition = 'left',
      className = '',
      children,
      as = 'button',
      ...props
    },
    ref
  ) => {
    const baseClasses = `
      inline-flex items-center justify-center gap-2
      font-sans font-medium
      rounded-none
      transition-colors duration-300
      cursor-pointer
      ${variantClasses[variant]}
      ${variant === 'ghost' ? ghostSizeClasses[size] : sizeClasses[size]}
      ${className}
    `.trim();

    const isGhost = variant === 'ghost';
    const underlineClass = isGhost
      ? 'relative after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-graphite after:transition-all after:duration-300 hover:after:w-full'
      : '';

    const content = (
      <>
        {icon && iconPosition === 'left' && (
          <span className="flex-shrink-0">{icon}</span>
        )}
        {children && <span>{children}</span>}
        {icon && iconPosition === 'right' && (
          <span className="flex-shrink-0">{icon}</span>
        )}
      </>
    );

    const motionProps: HTMLMotionProps<'button' | 'a'> = {
      whileHover: { scale: 1.02 },
      whileTap: { scale: 0.98 },
      transition: { type: 'spring', stiffness: 400, damping: 25 },
    };

    if (as === 'a' && 'href' in props) {
      const { href, ...restProps } = props as ButtonAsAnchor;
      return (
        <motion.a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={`${baseClasses} ${underlineClass}`}
          {...motionProps}
          {...restProps}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={`${baseClasses} ${underlineClass}`}
        {...motionProps}
        {...(props as HTMLMotionProps<'button'>)}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
