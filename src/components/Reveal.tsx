import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface EditorialRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function EditorialReveal({
  children,
  delay = 0,
  className = '',
  y = 22,
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.78, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ImageReveal({ children, delay = 0.06, className = '' }: ImageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(8% 0% 0% 0%)', scale: 1.03 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}
