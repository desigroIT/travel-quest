'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from './LanguageContext';
import { translations } from '@/lib/utils';
import { useTourType } from './TourTypeContext';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { tours as inboundTours, outboundTours } from '@/lib/data';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface HeroDbSettings {
  useDefault: boolean;
  mainHeader: string;
  subHeading: string;
  description?: string;
  desktopImages: string[];
  mobileImages: string[];
}

// ─── Image definitions ──────────────────────────────────────────────────────

const INBOUND_IMAGES = {
  desktop: [
    '/hero/inbound/desktop/image1.png',
    '/hero/inbound/desktop/image2.png',
    '/hero/inbound/desktop/image3.png',
  ],
  mobile: [
    '/hero/inbound/mobile/image1.png',
    '/hero/inbound/mobile/image2.png',
    '/hero/inbound/mobile/image3.png',
    '/hero/inbound/mobile/image4.jpg',
  ],
};

const OUTBOUND_IMAGES = {
  desktop: [
    '/hero/outbound/desktop/image1.png',
    '/hero/outbound/desktop/image2.png',
    '/hero/outbound/desktop/image3.png',
    '/hero/outbound/desktop/image4.png',
  ],
  mobile: [
    '/hero/outbound/mobile/image1.png',
    '/hero/outbound/mobile/image2.png',
    '/hero/outbound/mobile/image3.png',
    '/hero/outbound/mobile/image4.png',
  ],
};

const SLIDE_DURATION = 5000; // ms per slide

// ─── Component ───────────────────────────────────────────────────────────────

export default function Hero() {
  const { language } = useLanguage();
  const t = translations[language].hero;
  // ── Read tourType from global context (shared with ToursSection)
  const { tourType, setTourType, theme, defaultTourType } = useTourType();

  // Parallax
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, 150]);
  const fadeOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  const _ = theme; // keep ESLint happy — theme used via CSS vars
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [dbSettings, setDbSettings] = useState<{ inbound: HeroDbSettings | null; outbound: HeroDbSettings | null }>({
    inbound: null,
    outbound: null
  });
  
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // Use refs so the interval callback always has fresh values
  const tourTypeRef = useRef(tourType);
  const isMobileRef = useRef(isMobile);
  const dbSettingsRef = useRef(dbSettings);

  // Subscribe to Firestore settings
  useEffect(() => {
    const unsubInbound = onSnapshot(doc(db, 'hero_settings', 'inbound'), (docSnap) => {
      if (docSnap.exists()) {
        setDbSettings(prev => ({ ...prev, inbound: docSnap.data() as HeroDbSettings }));
      }
    });
    const unsubOutbound = onSnapshot(doc(db, 'hero_settings', 'outbound'), (docSnap) => {
      if (docSnap.exists()) {
        setDbSettings(prev => ({ ...prev, outbound: docSnap.data() as HeroDbSettings }));
      }
    });
    return () => {
      unsubInbound();
      unsubOutbound();
    };
  }, []);

  const currentDbSettings = tourType === 'inbound' ? dbSettings.inbound : dbSettings.outbound;
  const useDefault = !currentDbSettings || currentDbSettings.useDefault !== false;

  const defaultImages = tourType === 'inbound' ? INBOUND_IMAGES : OUTBOUND_IMAGES;
  const currentImages = useDefault ? defaultImages : {
    desktop: currentDbSettings.desktopImages,
    mobile: currentDbSettings.mobileImages
  };

  const imageList = (isMobile ? currentImages.mobile : currentImages.desktop) || [];

  // Keep refs in sync
  useEffect(() => { tourTypeRef.current = tourType; }, [tourType]);
  useEffect(() => { isMobileRef.current = isMobile; }, [isMobile]);
  useEffect(() => { dbSettingsRef.current = dbSettings; }, [dbSettings]);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Auto-advance: at end of inbound → switch to outbound, at end of outbound → switch to inbound
  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      const currentType = tourTypeRef.current;
      const activeDb = currentType === 'inbound' ? dbSettingsRef.current.inbound : dbSettingsRef.current.outbound;
      const isDef = !activeDb || activeDb.useDefault !== false;
      
      const defaultImgs = currentType === 'inbound' ? INBOUND_IMAGES : OUTBOUND_IMAGES;
      const currentImgs = isDef ? defaultImgs : {
        desktop: activeDb.desktopImages,
        mobile: activeDb.mobileImages
      };
      
      const list = (isMobileRef.current ? currentImgs.mobile : currentImgs.desktop) || [];

      setCurrentIndex((prev) => {
        const next = prev + 1;
        if (list.length === 0 || next >= list.length) {
          // Finished this set → switch tour type, reset to slide 0
          const nextType = currentType === 'inbound' ? 'outbound' : 'inbound';
          setTourType(nextType);
          return 0;
        }
        return next;
      });
    }, SLIDE_DURATION);
  }, []);

  useEffect(() => {
    startInterval();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startInterval]);

  // When user manually toggles, reset slide index (interval keeps running)
  useEffect(() => {
    setCurrentIndex(0);
  }, [tourType]);

  // ─── Tour Packages Carousel Logic ─────────────────────────────────────────
  const [packageIndex, setPackageIndex] = useState(0);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);
  const activePackages = tourType === 'inbound' ? inboundTours : outboundTours;

  useEffect(() => {
    setPackageIndex(0);
  }, [tourType]);

  useEffect(() => {
    if (isCarouselHovered || activePackages.length <= 1) return;
    const pInterval = setInterval(() => {
      setPackageIndex((prev) => (prev + 1) % activePackages.length);
    }, 4500);
    return () => clearInterval(pInterval);
  }, [activePackages, isCarouselHovered]);

  const handlePrevPackage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPackageIndex((prev) => (prev === 0 ? activePackages.length - 1 : prev - 1));
  };

  const handleNextPackage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPackageIndex((prev) => (prev === activePackages.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (idx: number) => {
    setCurrentIndex(idx);
    startInterval();
  };

  const handleToggle = (type: 'inbound' | 'outbound') => {
    if (type === tourType) return;
    setTourType(type);
  };

  // Derived content
  const defaultTitle = tourType === 'inbound' ? t.inboundTitle : t.outboundTitle;
  const defaultSubtitle = tourType === 'inbound' ? t.inboundSubtitle : t.outboundSubtitle;

  const defaultDesc = tourType === 'inbound' ? t.inboundDescription : t.outboundDescription;

  const title = useDefault ? defaultTitle : currentDbSettings.mainHeader;
  const subtitle = useDefault ? defaultSubtitle : currentDbSettings.subHeading;
  const description = (useDefault || !currentDbSettings.description) ? defaultDesc : currentDbSettings.description;
  const tagline     = tourType === 'inbound' ? t.inboundTagline     : t.outboundTagline;

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#0b57d0]">

      {/* ── Background Slider ─────────────────────────────────────────────── */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 w-full h-[120%] -top-[10%]">

        {imageList.map((src, idx) => (
          <div
            key={`${tourType}-${idx}`}
            className="absolute inset-0 overflow-hidden"
            style={{
              opacity: idx === currentIndex ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              zIndex: idx === currentIndex ? 1 : 0,
            }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${src})`,
                /* Ken-Burns zoom-in */
                animation: idx === currentIndex
                  ? `heroZoomIn ${SLIDE_DURATION}ms ease-out forwards`
                  : 'none',
              }}
            />
          </div>
        ))}

        {/* White Gradient Overlay on the left for text readability */}
        <div className="absolute inset-y-0 left-0 w-full md:w-3/5 bg-gradient-to-r from-white/95 via-white/70 to-transparent z-10" />
      </motion.div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <motion.div
        style={{ opacity: fadeOpacity }}
        className="absolute inset-0 z-20 flex flex-col px-6 md:px-12 lg:px-16 xl:px-20 max-w-full mx-auto pb-24 md:pb-0 pointer-events-none"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center w-full mt-auto md:my-auto pointer-events-auto">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left w-full">
            {/* Inbound / Outbound Toggle */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-1 mb-6 bg-white/40 backdrop-blur-sm border border-[#0b57d0]/20 rounded-full p-1 shadow-sm"
            >
              {(defaultTourType === 'outbound' ? (['outbound', 'inbound'] as const) : (['inbound', 'outbound'] as const)).map((type) => (
                <button
                  key={type}
                  id={`hero-toggle-${type}`}
                  onClick={() => handleToggle(type)}
                  className={`relative px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-400 ${
                    tourType === type
                      ? 'text-white'
                      : 'text-[#FF3B30]/70 hover:text-[#FF3B30]'
                  }`}
                >
                  {tourType === type && (
                    <motion.span
                      layoutId="heroTabBg"
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: '#FF3B30', border: '1px solid rgba(255,255,255,0.3)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">
                    {type === 'inbound' ? t.inbound : t.outbound}
                  </span>
                </button>
              ))}
            </motion.div>

            {/* Tagline */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`tagline-${tourType}-${language}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-xs md:text-sm tracking-[0.3em] uppercase mb-4 font-bold text-[#0b57d0]/80"
              >
                {tagline}
              </motion.p>
            </AnimatePresence>

            {/* Title */}
            <div className="relative mb-6">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={`title-${tourType}-${language}`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.6 }}
                  className="font-sans text-5xl md:text-8xl lg:text-[90px] xl:text-[100px] font-bold text-transparent relative z-10 leading-none drop-shadow-sm"
                  style={{ WebkitTextStroke: '2px #0b57d0' }}
                >
                  {title}
                </motion.h1>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.h2
                  key={`subtitle-${tourType}-${language}`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-sans text-4xl md:text-6xl lg:text-[50px] xl:text-[60px] font-bold mt-2"
                >
                  <span className="text-[#FF3B30]" style={{ opacity: 0.95 }}>{subtitle}</span>
                </motion.h2>
              </AnimatePresence>
            </div>

            {/* Description */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`desc-${tourType}-${language}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="border-l-4 pl-6 mb-10 max-w-xl"
                style={{ borderColor: 'rgba(11, 87, 208, 0.4)' }}
              >
                <p className="text-[#0b57d0]/90 text-sm md:text-base leading-relaxed font-medium">
                  {description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-row gap-4"
            >
              <Link href="/tours">
                <motion.button
                  id="hero-cta-tours"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#FF3B30] text-white px-8 py-3 md:px-10 md:py-4 text-xs md:text-sm font-bold tracking-widest transition-all duration-300 hover:bg-[#e6352b] shadow-md shadow-[#FF3B30]/30"
                >
                  {t.tours}
                </motion.button>
              </Link>

              <Link href="/gallery">
                <motion.button
                  id="hero-cta-gallery"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white/50 backdrop-blur-sm border-2 border-[#FF3B30]/40 hover:border-[#FF3B30] hover:bg-[#FF3B30] hover:text-white text-[#FF3B30] px-8 py-3 md:px-10 md:py-4 text-xs md:text-sm font-bold tracking-widest transition-all duration-300"
                >
                  {t.viewGallery}
                </motion.button>
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Tour Packages Carousel Card */}
          <div className="lg:col-span-5 w-full hidden lg:flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="w-full max-w-[360px] bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:border-white/30 transition-all duration-500"
              onMouseEnter={() => setIsCarouselHovered(true)}
              onMouseLeave={() => setIsCarouselHovered(false)}
            >
              {activePackages.length > 0 && (
                <div className="relative">
                  <AnimatePresence mode="wait">
                    {activePackages.map((pkg, idx) => {
                      if (idx !== packageIndex) return null;
                      return (
                        <motion.div
                          key={pkg.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.4 }}
                          className="space-y-4"
                        >
                          {/* Image Wrapper */}
                          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group/img">
                            <img
                              src={pkg.image}
                              alt={pkg.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105"
                            />
                            {/* Category & Duration Tags */}
                            <div className="absolute top-3 left-3 bg-black/45 backdrop-blur-sm border border-white/10 px-3 py-1 rounded-full">
                              <span className="text-[9px] font-extrabold text-white uppercase tracking-wider">
                                {pkg.category}
                              </span>
                            </div>
                            <div className="absolute bottom-3 right-3 bg-[#FF3B30]/80 backdrop-blur-sm border border-white/10 px-3 py-1 rounded-full">
                              <span className="text-[9px] font-extrabold text-white uppercase tracking-wider">
                                {pkg.duration}
                              </span>
                            </div>
                          </div>

                          {/* Info */}
                          <div className="space-y-1">
                            <h3 className="text-white font-bold text-lg tracking-wide uppercase font-serif">
                              {pkg.title}
                            </h3>
                            <p className="text-white/60 text-xs line-clamp-2">
                              {pkg.description || pkg.longDescription}
                            </p>
                          </div>

                          {/* Price and CTA */}
                          <div className="flex items-center justify-between pt-3 border-t border-white/15">
                            <div>
                              {pkg.showPrice !== false && (
                                <>
                                  <span className="text-[8px] uppercase tracking-widest text-white/40 block">From</span>
                                  <span className="text-white font-extrabold text-base">{tourType === 'outbound' ? 'LKR ' : '$'}{pkg.price}</span>
                                </>
                              )}
                            </div>
                            <Link href={`/tours/${pkg.id}`}>
                              <button className="flex items-center gap-2 bg-[#FF3B30] text-white hover:bg-[#e6352b] transition-all duration-300 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider">
                                <span>Explore</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            </Link>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  {/* Carousel Controls */}
                  {activePackages.length > 1 && (
                    <div className="flex items-center justify-between mt-4 pt-2 border-t border-white/5">
                      <span className="text-[10px] font-bold text-white/50 tracking-wider">
                        {packageIndex + 1} / {activePackages.length}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handlePrevPackage}
                          className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-colors"
                          aria-label="Previous tour"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={handleNextPackage}
                          className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-colors"
                          aria-label="Next tour"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ── Slide Dots ────────────────────────────────────────────────────── */}
      <div className="absolute bottom-20 right-6 md:right-12 z-20 flex flex-row gap-2">
        {imageList.map((_, idx) => (
          <button
            key={idx}
            id={`hero-dot-${idx}`}
            onClick={() => handleDotClick(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className="group relative h-[3px] transition-all duration-400 overflow-hidden rounded-full"
            style={{ width: idx === currentIndex ? 28 : 12 }}
          >
            <span className="absolute inset-0 bg-white/30 rounded-full" />
            {idx === currentIndex && (
              <motion.span
                layoutId="heroDotFill"
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
                transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* ── Scroll Indicator ──────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <motion.div
            animate={{ height: ['0%', '30%', '0%'] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 bg-white/60 rounded-full"
          />
        </motion.div>
      </motion.div>

      {/* ── Ken-Burns keyframe (injected via style tag) ───────────────────── */}
      <style jsx global>{`
        @keyframes heroZoomIn {
          0%   { transform: scale(1.0); }
          100% { transform: scale(1.12); }
        }
      `}</style>
    </section>
  );
}
