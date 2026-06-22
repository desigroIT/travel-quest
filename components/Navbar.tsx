'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { translations } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = translations[language].nav;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: t.home, href: '/' },
    { label: t.gallery, href: '/gallery' },
    { label: t.tours, href: '/tours' },
    { label: t.visa, href: '/tours?type=visa' },
    { label: t.airTicketing, href: '/air-ticketing' },
    { label: t.destinations, href: '/destinations' },
    { label: t.blog, href: '/blog' },
    { label: t.about, href: '/about' },
    { label: t.contact, href: '/contact' },
  ];

  if (pathname?.startsWith('/admin-traelquest86')) return null;

  return (
    <>
      {/* ── Main Bar ─────────────────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
            ? 'bg-[#3D1950]/85 backdrop-blur-xl border-b border-white/10 py-3'
            : 'bg-transparent py-5'
          }`}
      >
        <div className="mx-auto px-6 lg:px-10 flex items-center justify-between gap-6">

          {/* Logo ─────────────────────────────────────────────────────────── */}
          <Link href="/" className="shrink-0">
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="bg-white/15 backdrop-blur-md border border-white/15 px-4 py-2 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.15)] flex items-center justify-center"
            >
              <img
                src="/images/logo/brand-logo.png"
                alt="Travel Quest"
                className="h-8 md:h-9 w-auto object-contain drop-shadow-sm"
              />
            </motion.div>
          </Link>

          {/* Desktop Nav Links ────────────────────────────────────────────── */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-9 bg-white/5 backdrop-blur-lg border border-white/10 px-8 py-3.5 rounded-full shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
            {navItems.map((item, i) => (
              <motion.li
                key={item.href}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.45 }}
              >
                <Link
                  href={item.href}
                  className="relative group text-white/80 hover:text-white text-[0.78rem] font-semibold tracking-[0.12em] uppercase transition-colors duration-250"
                >
                  {item.label}
                  {/* underline accent */}
                  <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 rounded-full group-hover:w-full transition-all duration-300" style={{ backgroundColor: 'var(--accent)' }} />
                </Link>
              </motion.li>
            ))}
          </ul>

          {/* Right Controls ──────────────────────────────────────────────── */}
          <div className="hidden lg:flex items-center gap-3">

            {/* Book Tour — filled pill */}
            <Link href="/booking">
              <motion.button
                id="navbar-book-tour"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="bg-white text-[#522367] text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full shadow-lg transition-all duration-300 hover:bg-white/90"
              >
                {t.bookTour}
              </motion.button>
            </Link>

            {/* Contact — outlined pill */}
            <Link href="/contact">
              <motion.button
                id="navbar-contact"
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.08)' }}
                whileTap={{ scale: 0.97 }}
                className="border border-white/40 hover:border-white/70 text-white text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-full transition-all duration-300"
              >
                {t.contact}
              </motion.button>
            </Link>
          </div>

          {/* Mobile Hamburger ────────────────────────────────────────────── */}
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white z-[60] p-1"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </motion.nav>
 
      {/* ── Mobile Drawer ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Slide-in sidebar menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-[78%] sm:w-[50%] max-w-[320px] bg-[#3D1950]/60 backdrop-blur-xl z-50 lg:hidden border-l border-white/10 shadow-2xl flex flex-col p-6 pt-20"
            >
              {/* Close Button inside drawer */}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-5 right-5 text-white/70 hover:text-white p-2 transition-colors z-[60]"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>

              {/* subtle gradient accent */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent-subtle)] via-transparent to-transparent pointer-events-none" />

              {/* Scrollable Content area */}
              <div className="flex-1 overflow-y-auto pr-1 flex flex-col justify-start gap-8 scrollbar-none">
                <div className="relative z-10 flex flex-col gap-3 mt-4">
                  {navItems.map((item, i) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-white/85 hover:text-white text-md font-semibold tracking-widest uppercase transition-colors block py-2 border-b border-white/5"
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* CTA buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="relative z-10 flex flex-col gap-3 pb-8"
                >
                  <Link href="/booking" onClick={() => setIsMobileMenuOpen(false)} className="w-full">
                    <button className="w-full bg-white text-[#522367] py-3 rounded-full text-xs font-bold tracking-widest uppercase shadow-lg transition-all hover:bg-white/90">
                      {t.bookTour}
                    </button>
                  </Link>
                  <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="w-full">
                    <button className="w-full border border-white/35 hover:border-white/60 text-white py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all">
                      {t.contact}
                    </button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
