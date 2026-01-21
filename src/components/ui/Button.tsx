import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  asChild?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  asChild,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'rounded-xl border border-accent/50 bg-gradient-to-r from-primary to-primary-600 text-white shadow-sm hover:brightness-110',
    secondary:
      'bg-accent text-white hover:bg-accent-700 active:bg-accent-800 rounded-xl',
    outline:
      'border-2 border-primary text-primary hover:bg-primary hover:text-white active:bg-primary-700 rounded-xl',
    ghost: 'text-[#456565] hover:bg-primary/5 active:bg-primary/10 rounded-xl',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const Component = asChild ? 'span' : 'button';

  return (
    <Component
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...(asChild ? {} : props)}
    >
      {children}
    </Component>
  );
}
