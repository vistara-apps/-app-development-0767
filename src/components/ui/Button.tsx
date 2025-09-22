import React from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-250 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 focus:ring-primary dark:bg-dark-primary dark:hover:bg-dark-primary/90',
    secondary: 'bg-accent text-white hover:bg-accent/90 focus:ring-accent',
    outline: 'border border-textSecondary text-textPrimary hover:bg-textSecondary/10 focus:ring-textSecondary dark:border-dark-textSecondary dark:text-dark-text dark:hover:bg-dark-textSecondary/10',
    ghost: 'text-textPrimary hover:bg-textSecondary/10 focus:ring-textSecondary dark:text-dark-text dark:hover:bg-dark-textSecondary/10'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-sm',
    md: 'px-4 py-2 text-base rounded-md',
    lg: 'px-6 py-3 text-lg rounded-lg'
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}