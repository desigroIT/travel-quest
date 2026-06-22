'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plane, 
  Calendar, 
  Users, 
  Briefcase, 
  Camera, 
  User, 
  Mail, 
  Phone, 
  Send, 
  CheckCircle,
  Clock,
  ShieldCheck,
  Compass,
  ArrowRight
} from 'lucide-react';
import { db } from '@/lib/firebase';
import FlightBookingForm from '@/components/FlightBookingForm';

export default function AirTicketingPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#522367] via-[#3D1950] to-[#251033] pt-32 pb-24 px-6 md:px-12 lg:px-24">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-[500px] h-[500px] bg-[#E2B755]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start relative z-10">
        
        {/* Left Column: Premium Pitch & Features */}
        <div className="lg:col-span-5 space-y-10 lg:sticky lg:top-36">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
              <Plane className="w-4 h-4 text-[#E2B755]" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E2B755]">Concierge Air Ticketing</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
              Seamless Skies, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-[#E2B755]">Custom Routes.</span>
            </h1>
            <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-lg">
              As travel experts, we synchronize your flights perfectly with expedition departures. Whether visiting Sri Lanka’s untamed parks or heading to tropical global getaways, we handle your route logistics from touchdown to takeoff.
            </p>
          </div>

          {/* Features Checklist */}
          <div className="space-y-6 pt-4 border-t border-white/10">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#E2B755] shrink-0">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-bold text-base uppercase tracking-wider">Photography & Heavy Gear Support</h3>
                <p className="text-white/60 text-xs mt-1">We assist you in selecting airlines with favorable cabin dimensions and luggage allowances for camera kits, tripods, and specialty gear.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#E2B755] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-bold text-base uppercase tracking-wider">Perfect Transit Coordination</h3>
                <p className="text-white/60 text-xs mt-1">Zero rushed layovers. We book flights ensuring comfortable margins before connecting with airport transfers or local safari planes.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#E2B755] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-bold text-base uppercase tracking-wider">Concierge Disruption Management</h3>
                <p className="text-white/60 text-xs mt-1">If flights are delayed or schedules shift, our dedicated concierge team handles rebookings and updates your hotel/safari guides automatically.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Flight Inquiry Form Container */}
        <div className="lg:col-span-7">
          <FlightBookingForm />
        </div>
      </div>

      {/* Partner Airlines Display Section */}
      <div className="max-w-[1440px] mx-auto mt-28 border-t border-white/10 pt-16">
        <div className="text-center space-y-3 mb-10">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E2B755] block">Network Connections</span>
          <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wider text-white font-serif">Fly with Premium Partners</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center">
          {[
            { name: 'Emirates', desc: 'World Class Comfort' },
            { name: 'Qatar Airways', desc: '5-Star Connection' },
            { name: 'SriLankan Airlines', desc: 'Direct Gateway to Sri Lanka' },
            { name: 'Singapore Airlines', desc: 'Excellence in Transit' },
            { name: 'Etihad Airways', desc: 'Premium Luxury Cabin' },
            { name: 'Turkish Airlines', desc: 'Global Gateway' }
          ].map((airline) => (
            <div 
              key={airline.name}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 text-center transition-all duration-300 hover:bg-white/10 hover:border-white/25 group"
            >
              <Plane className="w-5 h-5 mx-auto text-white/30 group-hover:text-[#E2B755] transition-colors mb-2" />
              <h4 className="text-white font-bold text-xs uppercase tracking-wider">{airline.name}</h4>
              <p className="text-[9px] text-white/40 mt-1 uppercase tracking-widest">{airline.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
