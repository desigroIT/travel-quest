'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Compass, CheckCircle2, ArrowRight } from 'lucide-react';
import { destinations } from '@/lib/data';

export default function DestinationsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-24 font-sans relative overflow-hidden">
      {/* Navbar Background */}
      <div className="absolute top-0 left-0 right-0 h-[100px] bg-[#003580] z-0" />
      {/* Background Decorative Ambient Blobs */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#0b57d0]/30 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-[#083f9e]/40 blur-[150px] pointer-events-none" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#0b57d0]/15 blur-[180px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10 pt-36">
        {/* Page Intro Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 border border-[#003580]/10 bg-[#003580]/5 backdrop-blur-md rounded-full px-5 py-2 mb-6">
            <Compass className="w-4 h-4 text-[#003580] animate-spin-slow" />
            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-[#003580]/90">
              Popular Destinations
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#FF3B30] mb-6 tracking-tight">
            Sri Lanka's <span className="text-[#003580]">Wonders</span>
          </h1>
          <p className="text-[#003580]/80 font-medium text-base md:text-lg leading-relaxed">
            From the spiritual mountaintops of Kandy to the ancient ruins of Polonnaruwa, explore the historic cities, coastal paradigms, and wild preserves of the paradise island.
          </p>
        </motion.div>

        {/* Destinations List */}
        <div className="space-y-24 md:space-y-32">
          {destinations.map((destination, index) => {
            const isEven = index % 2 === 0;

            return (
              <div key={destination.id} className="group">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center"
                >
                  {/* Text Details Column */}
                  <div className={`w-full lg:w-1/2 space-y-6 bg-[#003580] p-8 md:p-12 rounded-3xl shadow-xl ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="space-y-1">
                      <span className="text-[#FF3B30] text-[11px] font-bold tracking-[0.25em] uppercase block">
                        DESTINATION
                      </span>
                      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                        {destination.name}
                      </h2>
                      <p className="font-serif text-lg md:text-xl text-white/90 italic font-medium leading-relaxed pt-1">
                        {destination.tagline}
                      </p>
                    </div>

                    <div className="w-16 h-0.5 bg-white/20" />

                    <p className="text-white/80 text-sm md:text-base leading-relaxed font-normal">
                      {destination.description}
                    </p>

                    {/* Highlights Section */}
                    {destination.highlights && destination.highlights.length > 0 && (
                      <div className="space-y-3 pt-2">
                        <span className="text-[#FF3B30] text-[10px] font-bold tracking-[0.2em] uppercase block">
                          HIGHLIGHTS
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                          {destination.highlights.map((highlight, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-white/90">
                              <CheckCircle2 className="w-4 h-4 text-[#FF3B30] mt-0.5 shrink-0" />
                              <span className="text-xs md:text-sm leading-snug">{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Optional Explore / Book CTA Button */}
                    <div className="pt-6">
                      <Link href={`/tours?destination=${destination.id}`}>
                        <button className="inline-flex items-center gap-2 bg-[#FF3B30] hover:bg-[#e6352b] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-[#FF3B30]/30 border border-transparent">
                          Explore Tours
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </Link>
                    </div>
                  </div>

                  {/* Collage / Grid Column */}
                  <div className={`w-full lg:w-1/2 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="grid grid-cols-2 gap-3 md:gap-4 aspect-square max-w-[500px] mx-auto w-full">
                      {destination.images.map((img, imgIdx) => (
                        <div
                          key={imgIdx}
                          className="relative aspect-square rounded-2xl overflow-hidden bg-white/5 border border-white/10 group-hover:border-white/20 transition-all duration-500 shadow-lg group/img"
                        >
                          <Image
                            src={img}
                            alt={`${destination.name} gallery image ${imgIdx + 1}`}
                            fill
                            sizes="(max-width: 768px) 50vw, 25vw"
                            className="object-cover transform group-hover/img:scale-110 transition-transform duration-700 ease-out"
                          />
                          <div className="absolute inset-0 bg-black/10 group-hover/img:bg-black/0 transition-colors duration-500" />
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Divider Line (not on the last element) */}
                {index < destinations.length - 1 && (
                  <div className="w-full h-[1px] bg-[#003580]/10 my-20 md:my-28" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
