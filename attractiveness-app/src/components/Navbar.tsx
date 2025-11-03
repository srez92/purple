'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';

/**
 * Sticky navigation bar with blur effect
 * Minimal design with logo and CTA button
 */
export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0e27]/80 backdrop-blur-lg border-b border-slate-800/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold font-mono text-lg">AB</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-slate-100 font-bold text-xl font-[family-name:var(--font-space-grotesk)]">
                The Aesthetic Blueprint
              </span>
            </div>
          </Link>

          {/* CTA Button */}
          <Button variant="primary" size="md">
            Get Your Blueprint → $99
          </Button>
        </div>
      </div>
    </motion.nav>
  );
};
