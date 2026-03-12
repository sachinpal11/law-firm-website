"use client";
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Practice Areas', href: '/practice-areas' },
    { name: 'Our Attorneys', href: '/our-attorneys' },
    { name: 'Contact', href: '/contact' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="h-20 bg-background-light border-b border-border-gray sticky top-0 z-50">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-[1200px] mx-auto h-full flex items-center justify-between px-6"
      >
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">account_balance</span>
          <span className="text-lg font-bold tracking-tight text-primary">Dinesh Valecha & Associates</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1 }}
            >
              <Link 
                href={link.href} 
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href ? 'text-primary font-bold border-b-2 border-primary' : 'text-secondary-text hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex">
          <Link href="/contact" className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-bold hover:opacity-90 transition-opacity">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          className="md:hidden flex items-center text-primary" 
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {isMobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </motion.div>

      {/* Mobile Navigation Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-border-gray shadow-lg z-40 flex flex-col items-center py-6 gap-6 overflow-hidden"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`text-base font-medium transition-colors w-full text-center py-2 ${
                  pathname === link.href ? 'text-primary font-bold bg-background-light' : 'text-secondary-text hover:text-primary'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/contact" 
              className="bg-primary text-white px-8 py-3 rounded-full text-base font-bold hover:opacity-90 transition-opacity mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
