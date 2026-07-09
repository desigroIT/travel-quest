'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Mail, Phone, Users, MessageSquare, Send, Loader2 } from 'lucide-react';
import { useTours } from '@/lib/useTours';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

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

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tourParam = params.get('tour');
    if (tourParam) {
      setFormData(prev => ({ ...prev, tour: tourParam }));
    }
  }, []);

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const isOutbound = outboundTours.some(t => t.id === formData.tour);
      const targetEmail = isOutbound ? "outbound@travelquest.lk" : "inbound@travelquest.lk";

      // 1. Save to Firestore
      await addDoc(collection(db, 'clientData', 'tour_inquiries', 'submissions'), {
        ...formData,
        createdAt: new Date().toISOString(),
        status: 'new' // possible values: new, pending, processing, completed
      });

      // 2. Send email via FormSubmit
      try {
        const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            Name: formData.fullName,
            Email: formData.email,
            Phone: formData.phone,
            Tour: formData.tour,
            GroupSize: formData.groupSize,
            StartDate: formData.startDate,
            ChildrenCount: formData.childrenCount,
            ChildrenAges: formData.childrenAges,
            SpecialRequests: formData.specialRequests,
            _subject: `New Tour Booking Request: ${formData.tour}`,
            _template: "table"
          })
        });

        if (!response.ok) {
          console.error('Failed to send email via FormSubmit');
        }
      } catch (emailError) {
        console.error('Error sending email:', emailError);
      }

      setStatus('success');
      
      // 3. Send WhatsApp Message
      const whatsappMessage = `*New Tour Booking Request*
Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}
Tour: ${formData.tour}
Group Size: ${formData.groupSize}
Start Date: ${formData.startDate || 'Not specified'}
Children: ${formData.childrenCount} (Ages: ${formData.childrenAges || 'N/A'})
Special Requests: ${formData.specialRequests || 'None'}`;

      const whatsappUrl = `https://wa.me/94773819533?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, '_blank');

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
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Navbar Background */}
      <div className="absolute top-0 left-0 right-0 h-[100px] bg-[#003580] z-0" />

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-36 pb-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[#003580] font-bold text-sm tracking-[0.3em] uppercase mb-4"
        >
          The Journey Beyond the Map Begins
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-serif text-5xl md:text-6xl font-bold text-[#003580]"
        >
          PLAN <span className="text-[#003580] font-bold">YOUR TOUR</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-[#003580]/90 font-bold text-base mt-4"
        >
          Secure your spot on the trail that speakes to your spirit.<br />
          Limited availability for tours.
        </motion.p>
      </div>

      {/* Booking Form */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto bg-[#003580] border border-[#002b66] rounded-3xl p-8 md:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.18)]"
        >
          {/* Form Header */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-white font-serif font-bold text-2xl">Details</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-white/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/20 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-white/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/20 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Phone & Tour Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-white/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+94 77 123 4567"
                    className="w-full bg-white/5 border border-white/20 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-white/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Select Expedition
                </label>
                <div className="relative">
                  <select
                    name="tour"
                    value={formData.tour}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3.5 text-white appearance-none focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all cursor-pointer"
                  >
                    <option className="text-black" value="">Select a Tour</option>
                    {allTours.map((tour) => (
                      <option className="text-black" key={tour.id} value={tour.id}>
                        {tour.title}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Group Size & Start Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-white/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Group Size
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <select
                    name="groupSize"
                    value={formData.groupSize}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/20 rounded-xl pl-12 pr-4 py-3.5 text-white appearance-none focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all cursor-pointer"
                  >
                    <option className="text-black" value="1">1 Person</option>
                    <option className="text-black" value="2">2 People</option>
                    <option className="text-black" value="3-5">3-5 People</option>
                    <option className="text-black" value="6-10">6-10 People</option>
                    <option className="text-black" value="10+">10+ People</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-white/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Preferred Start Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                    placeholder="mm/dd/yyyy"
                    className="w-full bg-white/5 border border-white/20 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Children Headcount & Ages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-white/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                  Number of Children
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <select
                    name="childrenCount"
                    value={formData.childrenCount}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/20 rounded-xl pl-12 pr-4 py-3.5 text-white appearance-none focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all cursor-pointer"
                  >
                    <option className="text-black" value="0">No Children</option>
                    <option className="text-black" value="1">1 Child</option>
                    <option className="text-black" value="2">2 Children</option>
                    <option className="text-black" value="3">3 Children</option>
                    <option className="text-black" value="4">4 Children</option>
                    <option className="text-black" value="5+">5+ Children</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  <label className="text-white/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                    Ages of Children
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                    <input
                      type="text"
                      name="childrenAges"
                      value={formData.childrenAges}
                      onChange={handleChange}
                      required
                      placeholder="e.g. 5, 8 years"
                      className="w-full bg-white/5 border border-white/20 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    />
                  </div>
                </motion.div>
              ) : (
                <div className="hidden md:block" />
              )}
            </div>

            {/* Special Requests */}
            <div>
              <label className="text-white/70 text-xs tracking-wider uppercase mb-2 block font-semibold">
                Special Requests / Notes
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-white/50" />
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your photography gear, dietary requirements, or specific animals you wish to see..."
                  className="w-full bg-white/5 border border-white/20 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder:text-white/40 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all resize-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={status === 'loading' || status === 'success'}
              whileHover={{ scale: status === 'idle' ? 1.02 : 1 }}
              whileTap={{ scale: status === 'idle' ? 0.98 : 1 }}
              className="w-full bg-[#FF3B30] hover:bg-[#e6352b] text-white py-4 rounded-full font-semibold tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-[#FF3B30]/30 disabled:opacity-70 disabled:hover:bg-[#FF3B30]"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>SENDING...</span>
                </>
              ) : status === 'success' ? (
                <span>SENT SUCCESSFULLY!</span>
              ) : status === 'error' ? (
                <span>ERROR! TRY AGAIN</span>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>CONFIRM RESERVATION</span>
                </>
              )}
            </motion.button>

            <p className="text-white/60 text-xs text-center mt-4 font-semibold">
              *Your privacy is protected. We do not share your data.
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
