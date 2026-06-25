'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Compass, ArrowRight, MapPin } from 'lucide-react';
import { destinations } from '@/lib/data';

const CATEGORIES = [
  { id: 'all', label: 'All Destinations' },
  { id: 'cultural', label: 'Cultural Triangle' },
  { id: 'beach', label: 'Beaches' },
  { id: 'hill-country', label: 'Hill Country' },
  { id: 'adventure', label: 'Adventure' },
];

export default function PopularDestinations() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = destinations.filter((dest) => {
    if (activeFilter === 'all') return true;
    return dest.category === activeFilter;
  });

  const getColSpan = (idx: number, isAllFilter: boolean) => {
    if (!isAllFilter) {
      return 'col-span-6 md:col-span-3 lg:col-span-2 h-[340px]';
    }
    // Matches the layout pattern in the user's screenshot:
    // Row 1: 2 large cards (index 0, 1)
    // Row 2: 3 medium cards (index 2, 3, 4)
    // Row 3: 2 large cards (index 5, 6)
    // Row 4: 3 medium cards (index 7, 8, 9)
    // Row 5: 3 medium cards (index 10, 11, 12)
    // Row 6: 3 medium cards (index 13, 14, 15)
    if (idx === 0 || idx === 1 || idx === 5 || idx === 6) {
      return 'col-span-6 lg:col-span-3 h-[380px] md:h-[440px]';
    }
    return 'col-span-6 md:col-span-3 lg:col-span-2 h-[280px] md:h-[340px]';
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'cultural': return 'CULTURAL';
      case 'beach': return 'BEACH';
      case 'hill-country': return 'HILL COUNTRY';
      case 'adventure': return 'ADVENTURE';
      case 'city': return 'CITY';
      default: return cat.toUpperCase();
    }
  };

  return (
    <section className="relative py-28 bg-transparent overflow-hidden text-white">

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-white/80 text-xs md:text-sm font-bold tracking-[0.25em] uppercase mb-3">
            EXPLORE SRI LANKA
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#FF3B30] mb-4 tracking-tight">
            POPULAR DESTINATIONS
          </h2>
          <p className="text-white/60 text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Discover Sri Lanka's amazing diversity
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`relative px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${activeFilter === cat.id
                  ? 'text-white bg-[#FF3B30] shadow-lg shadow-[#FF3B30]/30'
                  : 'text-[#FF3B30] bg-transparent border border-[#FF3B30]/50 hover:bg-[#FF3B30] hover:text-white'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Container */}
        <motion.div
          layout
          className="grid grid-cols-6 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((dest, idx) => {
              const colSpanClass = getColSpan(idx, activeFilter === 'all');
              // Cover image is the first one in the array
              const coverImage = dest.images[0] || '/images/placeholder.jpg';

              return (
                <motion.div
                  key={dest.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className={`relative rounded-3xl overflow-hidden group border border-white/10 shadow-xl flex flex-col justify-between p-6 ${colSpanClass}`}
                >
                  {/* Background Image */}
                  <Image
                    src={coverImage}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out z-0"
                  />
                  {/* Gradual overlays for readability */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/85 z-10 pointer-events-none" />

                  {/* Top Section inside Card */}
                  <div className="relative z-20 flex justify-between items-start w-full">
                    <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-white/90">
                      <Compass className="w-3.5 h-3.5 text-white/80" />
                      <span className="text-[10px] font-bold tracking-wider">{dest.placesCount} Places to visit</span>
                    </div>
                    <span className="bg-white/10 border border-white/20 text-white/90 text-[9px] font-bold tracking-widest px-3 py-1.5 rounded-full backdrop-blur-sm">
                      {getCategoryLabel(dest.category)}
                    </span>
                  </div>

                  {/* Bottom Section inside Card */}
                  <div className="relative z-20 w-full space-y-4">
                    <div className="space-y-1">
                      <h3 className="font-serif text-2xl md:text-3xl font-bold leading-tight">
                        {dest.name}
                      </h3>
                      <p className="text-white/80 text-xs md:text-sm font-medium tracking-wide">
                        {dest.tagline}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <Link href={`/destinations#${dest.id}`} className="flex-1">
                        <button className="w-full bg-[#FF3B30] hover:bg-[#e6352b] text-white font-bold text-[11px] uppercase tracking-wider py-2.5 px-4 rounded-xl transition-all duration-300">
                          Read More
                        </button>
                      </Link>
                      <Link href={`/tours?destination=${dest.id}`} className="flex-1">
                        <button className="w-full bg-[#FF3B30]/20 hover:bg-[#FF3B30] border border-[#FF3B30]/50 hover:border-[#FF3B30] text-white font-bold text-[11px] uppercase tracking-wider py-2.5 px-4 rounded-xl transition-all duration-300">
                          Explore Now
                        </button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* View All CTA */}
        <div className="flex justify-center mt-16">
          <Link href="/destinations">
            <button className="inline-flex items-center gap-2 border border-transparent hover:border-white/20 bg-[#FF3B30] hover:bg-[#e6352b] text-white font-bold uppercase text-xs tracking-widest px-8 py-4 rounded-full transition-all duration-300 group shadow-lg shadow-[#FF3B30]/30">
              View All Destinations
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
