import { ReactNode } from 'react';
import Container from './Container';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  background?: 'white' | 'gray' | 'dark';
}

/**
 * Section wrapper component for consistent vertical spacing
 * Provides enterprise-standard section layouts
 */
const Section = ({ id, children, className = '', background = 'white' }: SectionProps) => {
  const bgClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    dark: 'bg-charcoal text-white',
  };

  return (
    <section id={id} className={`py-20 ${bgClasses[background]} ${className}`}>
      <Container>
        {children}
      </Container>
    </section>
  );
};

export default Section;
