import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  variant?: 'default' | 'elevated';
  className?: string;
  children: React.ReactNode;
}

export function Card({ variant = 'default', className, children }: CardProps) {
  const baseStyles = 'bg-surface rounded-lg p-6 dark:bg-dark-surface';
  
  const variants = {
    default: 'shadow-card',
    elevated: 'shadow-hover transform hover:scale-105 transition-all duration-250'
  };

  return (
    <div className={cn(baseStyles, variants[variant], className)}>
      {children}
    </div>
  );
}