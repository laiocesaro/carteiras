import React, { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  className?: string;
  fullWidth?: boolean;
}

export function Button({ 
  children, 
  href, 
  variant = 'primary', 
  className = '', 
  fullWidth = false,
  ...props 
}: ButtonProps) {
  const baseClasses = fullWidth ? 'w-full' : '';
  
  if (variant === 'primary') {
    const content = (
      <div className={`btn-glow-wrapper ${baseClasses} ${className}`}>
        <div className="btn-glow-inner">
          {children}
        </div>
      </div>
    );

    if (href) {
      return (
        <a href={href} className={`inline-block text-center ${baseClasses}`}>
          {content}
        </a>
      );
    }

    return (
      <button className={baseClasses} {...props}>
        {content}
      </button>
    );
  }

  if (variant === 'white') {
    const whiteClasses = `inline-flex items-center justify-center text-center gap-2 px-6 py-3 rounded-full font-semibold text-base transition-all duration-200 bg-white text-brand-600 hover:bg-brand-50 shadow-lg hover:shadow-xl ${baseClasses} ${className}`;
    if (href) {
      return (
        <a href={href} className={whiteClasses}>
          {children}
        </a>
      );
    }
    return (
      <button className={whiteClasses} {...props}>
        {children}
      </button>
    );
  }

  // Secondary or Outline variants
  const variantClasses = variant === 'secondary' 
    ? 'bg-brand-100 text-brand-800 hover:bg-brand-200'
    : 'border-2 border-brand-200 text-brand-700 hover:border-brand-400 hover:bg-brand-50';

  const commonClasses = `inline-flex items-center justify-center text-center gap-2 px-6 py-3 rounded-full font-semibold text-base transition-all duration-200 ${variantClasses} ${baseClasses} ${className}`;

  if (href) {
    return (
      <a href={href} className={commonClasses}>
        {children}
      </a>
    );
  }

  return (
    <button className={commonClasses} {...props}>
      {children}
    </button>
  );
}
