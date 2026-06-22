'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import {
  Calendar,
  MapPin,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ChevronRight,
  Building2,
  Compass,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useTours } from '@/lib/useTours';
import { useRef } from 'react';

interface TourDetailClientProps {
  id: string;
}

export default function TourDetailClient({ id }: TourDetailClientProps) {
  const { inboundTours, outboundTours, loading } = useTours();
  const tour = [...inboundTours, ...outboundTours].find((t) => t.id === id);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  if (loading && !tour) {
    return (
      <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center gap-4">
        <div className="w-8 h-8 border-4 border-emerald border-t-transparent rounded-full animate-spin" />
        <span className="text-white/60 text-sm font-semibold">Loading tour details...</span>
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-5xl text-white mb-4">Tour Not Found</h1>
          <Link href="/tours" className="text-emerald hover:text-emerald-light transition-colors">
            &larr; Back to Tours
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian">
      {/* ===== HERO SECTION ===== */}
      <section ref={heroRef} className="relative h-[85vh] overflow-hidden">
        {/* Parallax Background */}
        <motion.div className="absolute inset-0" style={{ scale: heroScale, y: heroY }}>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${tour.image})` }}
          />
          {/* Subtle bottom-left gradients for text readability without distracting from image */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#522367]/90 via-[#522367]/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#522367]/70 via-transparent to-transparent" />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 h-full container mx-auto flex flex-col justify-between items-start text-left px-6 pt-32 pb-24 md:pb-32"
        >
          {/* Back button (Top) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              href="/tours"
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] shadow-black/20 hover:bg-white/20 hover:border-white/40 text-white/90 hover:text-white px-5 py-2.5 rounded-full transition-all duration-300 group overflow-hidden relative"
            >
              {/* Shine effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform relative z-10" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase relative z-10">Back to Expeditions</span>
            </Link>
          </motion.div>

          {/* Text Content (Bottom) */}
          <div className="w-full flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div className="max-w-2xl">
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-6 tracking-tight"
              >
                {tour.title}
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex items-center space-x-3 text-white/70 mb-4"
              >
                <Calendar className="w-4 h-4 text-emerald" />
                <span className="text-sm tracking-wider">{tour.duration}</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-white/65 text-base md:text-lg leading-relaxed"
              >
                {tour.longDescription || tour.description}
              </motion.p>
            </div>

            {/* Price Badge (Bottom Right) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex-shrink-0 self-start md:self-end p-2.5 border border-white/20 rounded-full shadow-[0_25px_60px_rgba(0,0,0,0.4)] bg-white/5 backdrop-blur-md"
            >
              <div className="w-36 h-36 rounded-full bg-white flex flex-col items-center justify-center border-2 border-dashed border-[#522367]/15 p-4">
                <Tag className="w-3.5 h-3.5 text-[#522367]/50 mb-1" />
                <span className="text-[#522367]/60 text-[9px] tracking-[0.15em] uppercase font-bold text-center">
                  {tour.discountPrice ? 'Special Offer' : 'Expedition Price'}
                </span>
                
                <div className="flex flex-col items-center justify-center mt-1">
                  {tour.discountPrice ? (
                    <>
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-[#522367]/40 line-through text-xs font-semibold">
                          ${tour.price.toLocaleString()}
                        </span>
                        <span className="text-[9px] bg-red-500/10 text-red-600 font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                          Save ${(tour.price - tour.discountPrice).toLocaleString()}
                        </span>
                      </div>
                      <span className="font-serif text-[#310f3c] text-3xl font-black tracking-tight leading-none">
                        ${tour.discountPrice.toLocaleString()}
                      </span>
                    </>
                  ) : (
                    <span className="font-serif text-[#310f3c] text-3xl font-black tracking-tight leading-none">
                      ${tour.price.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1.5 h-1.5 rounded-full bg-emerald"
            />
          </div>
        </motion.div>
      </section>

      {/* ===== TOUR OVERVIEW SECTION ===== */}
      <section className="relative py-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: Overview Image + Details */}
            <div className="lg:col-span-2 space-y-10">
              {/* Tour Image */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-2xl overflow-hidden h-[350px]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${tour.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
              </motion.div>

              {/* Tour Overview Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
                  Tour Overview
                </h2>
              </motion.div>

              {/* Includes / Excludes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Includes */}
                {tour.includes && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-center space-x-2 mb-5">
                      <CheckCircle2 className="w-5 h-5 text-emerald" />
                      <h3 className="text-emerald text-xs tracking-[0.25em] uppercase font-semibold">
                        This Tour Includes
                      </h3>
                    </div>
                    <ul className="space-y-4">
                      {tour.includes.map((item, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <ChevronRight className="w-4 h-4 text-emerald mt-1 flex-shrink-0" />
                          <span className="text-white/70 text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {/* Excludes */}
                {tour.excludes && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-center space-x-2 mb-5">
                      <XCircle className="w-5 h-5 text-red-400" />
                      <h3 className="text-red-400 text-xs tracking-[0.25em] uppercase font-semibold">
                        This Tour Excludes
                      </h3>
                    </div>
                    <ul className="space-y-4">
                      {tour.excludes.map((item, i) => (
                        <li key={i} className="flex items-start space-x-3">
                          <ChevronRight className="w-4 h-4 text-red-400/60 mt-1 flex-shrink-0" />
                          <span className="text-white/70 text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Right: Sidebar */}
            <div className="space-y-8">
              {/* Route Map Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white/[0.04] backdrop-blur-md border border-white/[0.08] rounded-2xl p-6"
              >
                <h3 className="font-serif text-2xl font-bold text-white mb-2">
                  Route of {tour.title}
                </h3>
                <p className="text-white/40 text-xs tracking-wider uppercase mb-4">
                  Key Destinations & Journey Map
                </p>

                {/* Sri Lanka Map Placeholder */}
                <div className="relative w-full h-[200px] bg-emerald/5 rounded-xl border border-emerald/10 flex items-center justify-center mb-6 overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <svg viewBox="0 0 200 300" className="w-full h-full" fill="none">
                      <path
                        d="M100 20 C85 40, 60 60, 55 90 C50 120, 55 150, 65 175 C75 200, 90 230, 95 250 C98 260, 100 270, 100 280 C100 270, 102 260, 105 250 C110 230, 125 200, 135 175 C145 150, 150 120, 145 90 C140 60, 115 40, 100 20Z"
                        fill="#4A9B7F"
                        opacity="0.3"
                      />
                    </svg>
                  </div>
                  <div className="z-10 text-center">
                    <Compass className="w-8 h-8 text-emerald/50 mx-auto mb-2" />
                    <p className="text-emerald/50 text-xs uppercase tracking-wider">Sri Lanka</p>
                  </div>
                </div>

                {/* Key Destinations */}
                {tour.keyDestinations && (
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-4">Key Destinations</h4>
                    <ul className="space-y-3">
                      {tour.keyDestinations.map((dest, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center space-x-3 bg-white/[0.03] rounded-xl px-4 py-3 border border-white/[0.06] hover:border-emerald/30 transition-all duration-300"
                        >
                          <span className="text-emerald text-xs font-bold">{i + 1}.</span>
                          <MapPin className="w-4 h-4 text-emerald/60 flex-shrink-0" />
                          <span className="text-white/80 text-sm">{dest}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>

              {/* Tour Style Tags */}
              {(tour.tourType || tour.tourMood) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex gap-3"
                >
                  {tour.tourType && (
                    <div className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl p-4 text-center">
                      <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase mb-1">
                        Tour Style
                      </p>
                      <p className="text-emerald font-semibold text-sm">{tour.tourType}</p>
                    </div>
                  )}
                  {tour.tourMood && (
                    <div className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl p-4 text-center">
                      <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase mb-1">
                        Tour Mood
                      </p>
                      <p className="text-emerald font-semibold text-sm">{tour.tourMood}</p>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== DETAILED ITINERARY ===== */}
      {tour.itinerary && tour.itinerary.length > 0 && (
        <section className="relative py-24">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">
              Journey Through Ceylon
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
              DETAILED <span className="text-emerald">ITINERARY</span>
            </h2>
          </motion.div>

          {/* Itinerary Parts */}
          {tour.itinerary.map((part, partIndex) => (
            <div key={partIndex} className="mb-24 last:mb-0">
              {/* Part Title */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="container mx-auto px-6 mb-12"
              >
                <div className="flex items-center justify-center">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-emerald/30" />
                  <h3 className="font-serif text-lg md:text-xl font-bold text-white px-6 text-center">
                    {part.title}
                  </h3>
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-emerald/30" />
                </div>
              </motion.div>

              {/* Days Grid with Alternating Image */}
              <div className="container mx-auto px-6">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-start ${
                    partIndex % 2 === 1 ? 'lg:direction-rtl' : ''
                  }`}
                >
                  {/* Image Column */}
                  <motion.div
                    initial={{ opacity: 0, x: partIndex % 2 === 0 ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className={`relative rounded-2xl overflow-hidden h-[400px] lg:h-[500px] lg:sticky lg:top-32 ${
                      partIndex % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${part.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent" />
                  </motion.div>

                  {/* Days Column */}
                  <div
                    className={`space-y-6 ${partIndex % 2 === 1 ? 'lg:order-1' : ''}`}
                  >
                    {part.days.map((day, dayIndex) => (
                      <motion.div
                        key={dayIndex}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.5, delay: dayIndex * 0.1 }}
                        className="group"
                      >
                        <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:bg-white/[0.06] hover:border-emerald/20 transition-all duration-500">
                          {/* Day Badge + Title */}
                          <div className="flex items-start space-x-4 mb-4">
                            <span className="bg-emerald/20 text-emerald text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-lg border border-emerald/30 flex-shrink-0">
                              {day.day}
                            </span>
                            <h4 className="font-serif text-xl md:text-2xl font-bold text-white group-hover:text-emerald transition-colors duration-300">
                              {day.title}
                            </h4>
                          </div>

                          {/* Description */}
                          <div className="pl-0 md:pl-[72px]">
                            {day.description.split('\n\n').map((paragraph, pIndex) => (
                              <p
                                key={pIndex}
                                className="text-white/65 text-sm leading-relaxed mb-3 last:mb-0"
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>

                          {/* Accommodation */}
                          {day.accommodation && (
                            <div className="pl-0 md:pl-[72px] mt-4">
                              <div className="flex items-center space-x-2 text-white/40 text-xs">
                                <Building2 className="w-3.5 h-3.5" />
                                <span className="tracking-wider uppercase">
                                  {day.accommodation}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* ===== WHAT TO SEE ===== */}
      {tour.wildlife && tour.wildlife.length > 0 && (
        <section className="relative py-24 overflow-hidden">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">
                Unforgettable Sights
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
                WHAT TO SEE ON <span className="text-emerald">THIS TOUR</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {tour.wildlife.map((animal, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  whileHover={{ y: -8 }}
                  className="group relative rounded-2xl overflow-hidden h-[250px] cursor-pointer"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url(${animal.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-white font-semibold text-sm">{animal.name}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== BOOK THIS TOUR CTA ===== */}
      <section className="relative py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-emerald/10 blur-[80px] rounded-full" />

              <p className="text-emerald text-xs tracking-[0.3em] uppercase mb-3 relative z-10">
                Limited Availability
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
                RESERVE YOUR <span className="text-emerald">EXPEDITION</span>
              </h2>

              <Link href="/booking" className="relative z-10 inline-block">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-emerald hover:bg-emerald-light text-white px-10 py-4 rounded-full text-sm font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center space-x-2 mx-auto"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>BOOK THIS TOUR</span>
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </Link>

              <p className="text-white/30 text-xs mt-6 relative z-10">
                *Prices start from the upcoming season. Final pricing is dependent on group size.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
