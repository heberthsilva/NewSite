'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps extends HTMLAttributes<HTMLSectionElement> {
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  background?: 'default' | 'muted' | 'gradient';
}

const Section = forwardRef<HTMLSectionElement, SectionProps>(
  (
    { className, containerSize = 'lg', padding = 'lg', background = 'default', children, ...props },
    ref
  ) => {
    const paddings = {
      none: '',
      sm: 'py-8',
      md: 'py-12 lg:py-16',
      lg: 'py-16 lg:py-24',
      xl: 'py-20 lg:py-32',
    };

    const backgrounds = {
      default: '',
      muted: 'bg-muted/30',
      gradient: 'bg-gradient-to-b from-primary/5 via-background to-accent/5',
    };

    return (
      <section
        ref={ref}
        className={cn(paddings[padding], backgrounds[background], className)}
        {...props}
      >
        <Container size={containerSize}>{children}</Container>
      </section>
    );
  }
);

Section.displayName = 'Section';

export { Section };
