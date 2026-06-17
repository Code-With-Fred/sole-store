import React from 'react';
import { cn } from '../../lib/utils';

type BadgeProps = {
  children: React.ReactNode;
  variant?: 'default' | 'sale' | 'new';
  className?: string;
};

const variantClasses = {
  default: 'bg-ink text-paper',
  sale: 'bg-ink text-paper',
  new: 'bg-paper text-ink border border-ink',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
