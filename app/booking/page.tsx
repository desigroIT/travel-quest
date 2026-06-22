'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Mail, Phone, Users, MessageSquare, Send } from 'lucide-react';
import { useTours } from '@/lib/useTours';

export default function BookingPage() {
  const { inboundTours, outboundTours } = useTours();
  const allTours = [...inboundTours, ...outboundTours];

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    tour: '',
    groupSize: '1',
    startDate: '',
    childrenCount: '0',
    childrenAges: '',
    specialRequests: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log('Booking submitted:', formData);
    alert('Thank you! Your booking request has been received. We will contact you shortly.');

    setFormData({
      fullName: '',
      email: '',
      phone: '',
      tour: '',
      groupSize: '1',
      startDate: '',
      childrenCount: '0',
      childrenAges: '',
      specialRequests: '',
    });

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-obsidian pt-32 pb-20">
      {/* Hero Section */}
      <div
        className="relative h-[40vh] bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1611602746324-b24ed4ac0a0f?q=80&w=2000)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/40 to-obsidian" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-emerald text-sm tracking-[0.3em] uppercase mb-4"
          >
            The Journey Beyond the Map Begins
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-serif text-5xl md:text-6xl font-bold text-white"
          >
            PLAN <span className="text-emerald">YOUR TOUR</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/70 text-base mt-4"
          >
            Secure your spot on the trail that speakes to your spirit.<br />
            Limited availability for tours.
          </motion.p>
        </div>
      </div>

      {/* Booking Form */}
      <div className="container mx-auto px-6 -mt-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto bg-white border border-[#522367]/15 rounded-3xl p-8 md:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.18)]"
        >
          {/* Form Header */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-8 h-8 bg-[#522367]/10 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#522367]" />
            </div>
            <h2 className="text-[#310f3c] font-serif font-bold text-2xl">Details</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[#522367]/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#522367]/50" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl pl-12 pr-4 py-3.5 text-[#310f3c] placeholder:text-[#522367]/40 focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-[#522367]/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#522367]/50" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl pl-12 pr-4 py-3.5 text-[#310f3c] placeholder:text-[#522367]/40 focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Phone & Tour Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[#522367]/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#522367]/50" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+94 77 123 4567"
                    className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl pl-12 pr-4 py-3.5 text-[#310f3c] placeholder:text-[#522367]/40 focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-[#522367]/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Select Expedition
                </label>
                <div className="relative">
                  <select
                    name="tour"
                    value={formData.tour}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl px-4 py-3.5 text-[#310f3c] appearance-none focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all cursor-pointer"
                  >
                    <option value="">Select a Tour</option>
                    {allTours.map((tour) => (
                      <option key={tour.id} value={tour.id}>
                        {tour.title}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-[#522367]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Group Size & Start Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[#522367]/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Group Size
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#522367]/50" />
                  <select
                    name="groupSize"
                    value={formData.groupSize}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl pl-12 pr-4 py-3.5 text-[#310f3c] appearance-none focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all cursor-pointer"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3-5">3-5 People</option>
                    <option value="6-10">6-10 People</option>
                    <option value="10+">10+ People</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-[#522367]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[#522367]/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Preferred Start Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#522367]/50" />
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                    placeholder="mm/dd/yyyy"
                    className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl pl-12 pr-4 py-3.5 text-[#310f3c] placeholder:text-[#522367]/40 focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Children Headcount & Ages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[#522367]/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Number of Children
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#522367]/50" />
                  <select
                    name="childrenCount"
                    value={formData.childrenCount}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl pl-12 pr-4 py-3.5 text-[#310f3c] appearance-none focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all cursor-pointer"
                  >
                    <option value="0">No Children</option>
                    <option value="1">1 Child</option>
                    <option value="2">2 Children</option>
                    <option value="3">3 Children</option>
                    <option value="4">4 Children</option>
                    <option value="5+">5+ Children</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-[#522367]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {formData.childrenCount !== '0' ? (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="relative"
                >
                  <label className="text-[#522367]/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                    Ages of Children
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#522367]/50" />
                    <input
                      type="text"
                      name="childrenAges"
                      value={formData.childrenAges}
                      onChange={handleChange}
                      required
                      placeholder="e.g. 5, 8 years"
                      className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl pl-12 pr-4 py-3.5 text-[#310f3c] placeholder:text-[#522367]/40 focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all"
                    />
                  </div>
                </motion.div>
              ) : (
                <div className="hidden md:block" />
              )}
            </div>

            {/* Special Requests */}
            <div>
              <label className="text-[#522367]/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                Special Requests / Notes
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-[#522367]/50" />
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your photography gear, dietary requirements, or specific animals you wish to see..."
                  className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl pl-12 pr-4 py-3.5 text-[#310f3c] placeholder:text-[#522367]/40 focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all resize-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#522367] hover:bg-[#3d1950] text-white py-4 rounded-full font-semibold tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-[#522367]/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>CONFIRM RESERVATION</span>
                </>
              )}
            </motion.button>

            <p className="text-[#522367]/60 text-xs text-center mt-4 font-semibold">
              *Your privacy is protected. We do not share your data.
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
