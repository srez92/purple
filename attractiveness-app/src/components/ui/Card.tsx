'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

/**
 * Card component with dark theme and subtle borders
 * Used for feature cards, pricing cards, etc.
 */
export const Card = ({ children, className = '', hover = true }: CardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.1)' } : {}}
      transition={{ duration: 0.3 }}
      className={`bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
};
