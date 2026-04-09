import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'burger' | 'lettuce' | 'crust';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: "bg-charcoal text-cream",
    burger: "bg-burger text-white",
    lettuce: "bg-lettuce text-white",
    crust: "bg-crust text-charcoal",
  };

  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-sm text-xs font-bold uppercase tracking-wider border border-white/20 shadow-sm", variants[variant], className)}>
      {children}
    </span>
  );
}
