import { ReactNode, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  children: ReactNode;
  className?: string;
}

export function Button({ variant = 'primary', size = 'md', href, children, className, ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-sans font-medium rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none text-center relative z-10";
  
  const variants = {
    primary: "bg-burger text-white hover:bg-burger/90 focus-visible:ring-burger",
    secondary: "bg-crust text-charcoal hover:bg-crust/90 focus-visible:ring-crust",
    outline: "border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-cream focus-visible:ring-charcoal",
    ghost: "bg-transparent text-charcoal hover:bg-charcoal/10 focus-visible:ring-charcoal",
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base", // 44px min touch target
    lg: "h-14 px-8 text-lg md:text-xl", // Jumbo
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
