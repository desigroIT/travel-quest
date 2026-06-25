'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock, ChevronLeft, ChevronRight, Globe, TreePine, FileCheck, Plane } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { translations } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useTourType } from './TourTypeContext';
import { useTours } from '@/lib/useTours';
import type { Tour } from '@/types';
import VisaBookingForm from './VisaBookingForm';
import FlightBookingForm from './FlightBookingForm';

// ── Sub-component: Tour Carousel ─────────────────────────────────────────────

function TourCarousel({ tourList, accentColor, isInbound }: { tourList: Tour[]; accentColor: string; isInbound?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  if (!tourList || tourList.length === 0) {
    return (
      <div className="text-center py-20 text-white/40 text-sm font-semibold">
        No tour packages available at the moment.
      </div>
    );
  }

  const handleNext = () => setActiveIndex((p) => (p + 1) % tourList.length);
  const handlePrev = () => setActiveIndex((p) => (p - 1 + tourList.length) % tourList.length);

  const prevIndex = (activeIndex - 1 + tourList.length) % tourList.length;
  const nextIndex = (activeIndex + 1) % tourList.length;
  const activeTour = tourList[activeIndex];
  const prevTour = tourList[prevIndex];
  const nextTour = tourList[nextIndex];

  return (
    <div className="relative w-full">
      {/* Dynamic radial glow behind active card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTour.id + '-glow'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${activeTour.color}18 0%, transparent 65%)`,
          }}
        />
      </AnimatePresence>

      {/* Card Stage */}
      <div className="relative w-full h-[580px] md:h-[660px] flex items-center justify-center">

        {/* LEFT */}
        <div
          className="absolute w-[300px] md:w-[380px] h-[500px] md:h-[580px] rounded-3xl overflow-hidden cursor-pointer z-10 select-none"
          style={{ transform: 'translateX(-110%) scale(0.82)' }}
          onClick={handlePrev}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={prevTour.id}
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${prevTour.image})` }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-11 h-11 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-[#4A9B7F]/80 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* CENTER */}
        <div
          className="absolute w-[300px] md:w-[400px] h-[520px] md:h-[620px] rounded-3xl overflow-hidden shadow-2xl z-30"
          style={{ boxShadow: `0 30px 80px ${activeTour.color}22, 0 0 0 1px ${activeTour.color}15` }}
        >
          {/* Background image with zoom-in animation */}
          <AnimatePresence initial={false}>
            <motion.div
              key={activeTour.id}
              initial={{ scale: 1.08, opacity: 0 }}
              animate={{ scale: 1.0, opacity: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.0, ease: 'easeOut' }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${activeTour.image})` }}
            />
          </AnimatePresence>

          {/* Gradient overlay */}
          <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-white via-white/80 to-transparent z-10 pointer-events-none" />

          {/* Category badge */}
          <div className="absolute top-5 left-5 z-20">
            <span
              className="text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full backdrop-blur-sm border"
              style={{ color: activeTour.color, borderColor: `${activeTour.color}50`, backgroundColor: `${activeTour.color}15` }}
            >
              {activeTour.category}
            </span>
          </div>

          {/* Card content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTour.id + '-content'}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 p-6 flex flex-col justify-end z-20"
            >
              <h3 className="font-serif text-3xl md:text-4xl font-bold text-[#003580] mb-1 text-center">
                {activeTour.title}
              </h3>
              <p className="text-[#003580]/90 font-medium text-sm mb-5 text-center">{activeTour.description}</p>

              <div className="flex items-center justify-between mb-5 px-2">
                <div className="flex items-center gap-2 text-[#003580]/80 font-semibold text-sm">
                  <Clock className="w-4 h-4" style={{ color: activeTour.color }} />
                  <span>{activeTour.duration}</span>
                </div>
                {activeTour.showPrice !== false && (
                  <div className="text-[#FF3B30] font-bold text-xl">
                    {isInbound ? '$' : 'LKR '}{activeTour.price.toLocaleString()}
                  </div>
                )}
              </div>

              <button
                onClick={() => router.push(`/tours/${activeTour.id}`)}
                className="w-full bg-[#FF3B30] hover:bg-[#e6352b] text-white px-6 py-3.5 rounded-full text-xs font-bold tracking-widest transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_10px_20px_rgba(255,59,48,0.3)]"
              >
                EXPLORE TOUR
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT */}
        <div
          className="absolute w-[300px] md:w-[380px] h-[500px] md:h-[580px] rounded-3xl overflow-hidden cursor-pointer z-10 select-none"
          style={{ transform: 'translateX(110%) scale(0.82)' }}
          onClick={handleNext}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={nextTour.id}
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${nextTour.image})` }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-11 h-11 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-[#4A9B7F]/80 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {tourList.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className="h-[3px] rounded-full transition-all duration-300"
            style={{
              width: i === activeIndex ? 28 : 10,
              backgroundColor: i === activeIndex ? accentColor : 'rgba(255,255,255,0.25)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function ToursSection() {
  const { inboundTours, outboundTours } = useTours();
  // ── Use global context — same state as Hero toggle
  const { tourType, setTourType } = useTourType();
  const { language } = useLanguage();
  const t = translations[language].tours;

  const isInbound = tourType === 'inbound';
  const isOutbound = tourType === 'outbound';
  const isVisa = tourType === 'visa';
  const isFlights = tourType === 'flights';

  const displayTitle = isVisa
    ? t.visaTitle
    : isFlights
      ? t.flightsTitle
      : t.title;

  const displaySubtitle = isVisa
    ? t.visaSubtitle
    : isFlights
      ? t.flightsSubtitle
      : t.subtitle;

  return (
    <section className="relative py-28 bg-transparent overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">

        {/* ── Section Header ──────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-[#0b57d0] font-bold text-xs tracking-[0.3em] uppercase mb-4 transition-all duration-300">
            {displaySubtitle}
          </p>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-[#FF3B30] transition-all duration-300">
            {displayTitle}
          </h2>
        </motion.div>

        {/* ── Toggle (Inbound / Outbound / Visa) ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex justify-center mb-14 px-2 sm:px-0"
        >
          <div className="relative flex items-center bg-gray-100 border border-gray-200 rounded-full p-1.5 shadow-md w-full max-w-2xl">

            {/* Sliding pill background */}
            <motion.div
              className="absolute top-1.5 bottom-1.5 rounded-full"
              animate={{
                left: isInbound
                  ? '6px'
                  : isOutbound
                    ? 'calc(25% + 2px)'
                    : isVisa
                      ? 'calc(50% + 2px)'
                      : 'calc(75% + 2px)',
                width: 'calc(25% - 8px)',
              }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              style={{ backgroundColor: '#FF3B30' }}
            />

            {/* Inbound button */}
            <button
              id="tours-toggle-inbound"
              onClick={() => setTourType('inbound')}
              className={`relative z-10 flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1 sm:px-4 py-2 sm:py-3 rounded-full text-[8px] sm:text-xs font-bold tracking-wider sm:tracking-[0.12em] uppercase transition-colors duration-300 ${isInbound ? 'text-white' : 'text-gray-500 hover:text-gray-800'
                }`}
            >
              <TreePine className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="truncate">{language === 'en' ? 'INBOUND' : 'ස්වදේශීය'}</span>
            </button>

            {/* Outbound button */}
            <button
              id="tours-toggle-outbound"
              onClick={() => setTourType('outbound')}
              className={`relative z-10 flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1 sm:px-4 py-2 sm:py-3 rounded-full text-[8px] sm:text-xs font-bold tracking-wider sm:tracking-[0.12em] uppercase transition-colors duration-300 ${isOutbound ? 'text-white' : 'text-gray-500 hover:text-gray-800'
                }`}
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="truncate">{language === 'en' ? 'OUTBOUND' : 'විදේශීය'}</span>
            </button>

            {/* Visa button */}
            <button
              id="tours-toggle-visa"
              onClick={() => setTourType('visa')}
              className={`relative z-10 flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1 sm:px-4 py-2 sm:py-3 rounded-full text-[8px] sm:text-xs font-bold tracking-wider sm:tracking-[0.12em] uppercase transition-colors duration-300 ${isVisa ? 'text-white' : 'text-gray-500 hover:text-gray-800'
                }`}
            >
              <FileCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="truncate">{language === 'en' ? 'VISA' : 'වීසා'}</span>
            </button>

            {/* Flights button */}
            <button
              id="tours-toggle-flights"
              onClick={() => setTourType('flights')}
              className={`relative z-10 flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-1 sm:px-4 py-2 sm:py-3 rounded-full text-[8px] sm:text-xs font-bold tracking-wider sm:tracking-[0.12em] uppercase transition-colors duration-300 ${isFlights ? 'text-white' : 'text-gray-500 hover:text-gray-800'
                }`}
            >
              <Plane className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="truncate">{language === 'en' ? 'FLIGHTS' : 'ගුවන්'}</span>
            </button>
          </div>
        </motion.div>

        {/* ── Content Area with type-switch animation ────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tourType}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
          >
            {isVisa ? (
              <VisaBookingForm />
            ) : isFlights ? (
              <FlightBookingForm />
            ) : (
              <>
                {/* Sub-label */}
                <p className="text-center text-gray-500 font-bold text-xs tracking-[0.25em] uppercase mb-10">
                  {isInbound
                    ? '— SRI LANKA WILDLIFE & NATURE TOURS —'
                    : '— WORLD-CLASS INTERNATIONAL DESTINATIONS —'}
                </p>

                <TourCarousel
                  tourList={isInbound ? inboundTours : outboundTours}
                  accentColor="var(--accent)"
                  isInbound={isInbound}
                />
              </>
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
