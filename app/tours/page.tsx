'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Clock, Users, ArrowRight, TreePine, Globe, FileCheck, Plane } from 'lucide-react';
import { useTours } from '@/lib/useTours';
import { useTourType } from '@/components/TourTypeContext';
import { useLanguage } from '@/components/LanguageContext';
import { translations } from '@/lib/utils';
import VisaBookingForm from '@/components/VisaBookingForm';
import FlightBookingForm from '@/components/FlightBookingForm';

export default function ToursPage() {
  const { tourType, setTourType } = useTourType();
  const { inboundTours, outboundTours } = useTours();
  const { language } = useLanguage();
  const t = translations[language].tours;
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const type = params.get('type');
      if (type === 'outbound') {
        setTourType('outbound');
      } else if (type === 'inbound') {
        setTourType('inbound');
      } else if (type === 'visa') {
        setTourType('visa');
      } else if (type === 'flights') {
        setTourType('flights');
      }
    }
  }, [setTourType]);

  const activeTours = tourType === 'inbound' ? inboundTours : outboundTours;
  const isVisa = tourType === 'visa';
  const isFlights = tourType === 'flights';

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Navbar Background */}
      <div className="absolute top-0 left-0 right-0 h-[100px] bg-[#003580] z-0" />
      {/* Hero Section */}
      <div className="container mx-auto px-6 mb-16 relative z-10 pt-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-[#003580] text-sm tracking-[0.3em] uppercase mb-4 transition-all duration-300 font-bold">
            {isVisa ? t.visaSubtitle : isFlights ? t.flightsSubtitle : t.subtitle}
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#FF3B30] mb-6 transition-all duration-300">
            {isVisa ? (
              <>
                {language === 'en' ? 'VISA' : 'වීසා'} <span className="text-[#003580]">{language === 'en' ? 'SERVICES' : 'සේවාවන්'}</span>
              </>
            ) : isFlights ? (
              <>
                {language === 'en' ? 'FLIGHT' : 'ගුවන්'} <span className="text-[#003580]">{language === 'en' ? 'BOOKINGS' : 'ටිකට්පත්'}</span>
              </>
            ) : (
              <>
                OUR <span className="text-[#003580]">EXPEDITIONS</span>
              </>
            )}
          </h1>
          <p className="text-[#003580]/80 text-lg max-w-3xl mx-auto mb-10 transition-all duration-300 font-semibold">
            {tourType === 'inbound'
              ? "Each expedition is meticulously crafted to showcase Sri Lanka's incredible wildlife while ensuring ethical practices and unforgettable experiences."
              : tourType === 'outbound'
                ? "Embark on curated international journeys to witness global natural wonders, rich heritage, and spectacular wildlife safaris worldwide."
                : tourType === 'visa'
                  ? "Apply for your travel visas easily. Our dedicated visa consultants guide you step-by-step from documentation checklist compilation to final approval."
                  : "Book domestic or international flights seamlessly. Customize your transit times, airline preferences, and baggage requirements for safari/heavy photography gear."}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex justify-center"
        >
          <div className="relative flex items-center bg-[#003580]/10 backdrop-blur-xl border border-[#003580]/20 rounded-full p-2 shadow-[0_4px_30px_rgba(0,0,0,0.1)] w-full max-w-2xl">
            {/* Sliding pill background */}
            <motion.div
              className="absolute top-2 bottom-2 rounded-full"
              animate={{
                left: tourType === 'inbound' 
                  ? '8px' 
                  : tourType === 'outbound' 
                    ? 'calc(25% + 2px)' 
                    : tourType === 'visa'
                      ? 'calc(50% + 2px)'
                      : 'calc(75% + 2px)',
                width: 'calc(25% - 10px)',
              }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              style={{ backgroundColor: '#FF3B30' }}
            />

            {/* Inbound button */}
            <button
              onClick={() => setTourType('inbound')}
              className={`relative z-10 flex-1 flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-full text-[10px] md:text-xs font-extrabold tracking-[0.1em] uppercase transition-colors duration-300 ${
                tourType === 'inbound' ? 'text-white' : 'text-[#003580]/60 hover:text-[#003580]'
              }`}
            >
              <TreePine className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>{language === 'en' ? 'INBOUND' : 'දේශීය'}</span>
            </button>

            {/* Outbound button */}
            <button
              onClick={() => setTourType('outbound')}
              className={`relative z-10 flex-1 flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-full text-[10px] md:text-xs font-extrabold tracking-[0.1em] uppercase transition-colors duration-300 ${
                tourType === 'outbound' ? 'text-white' : 'text-[#003580]/60 hover:text-[#003580]'
              }`}
            >
              <Globe className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>{language === 'en' ? 'OUTBOUND' : 'විදේශීය'}</span>
            </button>

            {/* Visa button */}
            <button
              onClick={() => setTourType('visa')}
              className={`relative z-10 flex-1 flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-full text-[10px] md:text-xs font-extrabold tracking-[0.1em] uppercase transition-colors duration-300 ${
                tourType === 'visa' ? 'text-white' : 'text-[#003580]/60 hover:text-[#003580]'
              }`}
            >
              <FileCheck className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>{language === 'en' ? 'VISA' : 'වීසා'}</span>
            </button>

            {/* Flights button */}
            <button
              onClick={() => setTourType('flights')}
              className={`relative z-10 flex-1 flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-full text-[10px] md:text-xs font-extrabold tracking-[0.1em] uppercase transition-colors duration-300 ${
                tourType === 'flights' ? 'text-white' : 'text-[#003580]/60 hover:text-[#003580]'
              }`}
            >
              <Plane className="w-3.5 h-3.5 md:w-4 md:h-4" />
              <span>{language === 'en' ? 'FLIGHTS' : 'ගුවන්'}</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Tours Grid / Visa Form / Flights Form */}
      <div className="container mx-auto px-6">
        <AnimatePresence mode="wait">
          {isVisa ? (
            <motion.div
              key="visa-booking"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <VisaBookingForm />
            </motion.div>
          ) : isFlights ? (
            <motion.div
              key="flight-booking"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <FlightBookingForm />
            </motion.div>
          ) : (
            <motion.div
              key={tourType}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {activeTours.map((tour, index) => (
                <motion.div
                  key={tour.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative h-[500px] rounded-2xl overflow-hidden shadow-xl"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url(${tour.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />

                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <p className="text-[#FF3B30] text-xs tracking-widest font-bold uppercase mb-3">
                      {tour.category}
                    </p>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#003580] mb-2">
                      {tour.title}
                    </h2>
                    <p className="text-[#003580]/90 font-medium text-base mb-4">{tour.description}</p>

                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-4 text-[#003580]/80 font-semibold text-sm">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>{tour.duration}</span>
                        </div>
                      </div>
                      {tour.showPrice !== false && (
                        <div className="text-[#FF3B30] font-bold text-2xl">
                          {tour.discountPrice ? (
                            <div className="flex items-center gap-2">
                              <span className="text-[#003580]/60 line-through text-sm font-medium">
                                {tourType === 'outbound' ? 'LKR ' : '$'}{tour.price}
                              </span>
                              <span>{tourType === 'outbound' ? 'LKR ' : '$'}{tour.discountPrice}</span>
                            </div>
                          ) : (
                            <span>{tourType === 'outbound' ? 'LKR ' : '$'}{tour.price}</span>
                          )}
                        </div>
                      )}
                    </div>

                    <Link href={`/tours/${tour.id}`}>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full bg-[#FF3B30] hover:bg-[#e6352b] text-white px-6 py-3.5 rounded-full text-sm font-semibold tracking-wider transition-all duration-300 flex items-center justify-center space-x-2"
                      >
                        <span>VIEW DETAILS</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </motion.button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA Section */}
      {!isVisa && !isFlights && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-6 mt-24"
        >
          <div className="bg-[#003580] border border-transparent rounded-3xl p-12 text-center shadow-xl">
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Can't Find Your Perfect Adventure?
            </h3>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              We offer custom expeditions tailored to your interests, schedule, and photography goals.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#FF3B30] hover:bg-[#e6352b] text-white px-10 py-4 rounded-full text-lg font-semibold tracking-wider transition-all duration-300 shadow-lg shadow-[#FF3B30]/30"
              >
                PLAN CUSTOM TOUR
              </motion.button>
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
