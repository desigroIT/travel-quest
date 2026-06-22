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
  CheckCircle 
} from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function FlightBookingForm() {
  const [tripType, setTripType] = useState<'round-trip' | 'one-way'>('round-trip');
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    passengers: '1',
    cabinClass: 'economy',
    hasCameraGear: false,
    fullName: '',
    email: '',
    whatsappNumber: '',
    specialNotes: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.from || !formData.to || !formData.departDate || !formData.fullName || !formData.email || !formData.whatsappNumber) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setLoading(true);

    try {
      await addDoc(collection(db, 'flight_inquiries'), {
        tripType,
        ...formData,
        submittedAt: serverTimestamp(),
      });
      setSubmitted(true);
    } catch (err: any) {
      console.error('Error submitting flight inquiry: ', err);
      setError('Failed to submit request. Please try again or contact us via WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      className="w-full max-w-3xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden"
      layout
    >
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form 
            key="flight-form"
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
          >
            <div className="border-b border-white/10 pb-4">
              <h2 className="text-2xl font-bold uppercase tracking-wider text-white font-serif">Request Flight Itinerary</h2>
              <p className="text-white/50 text-xs mt-1">Fill out your travel preferences and our experts will source the optimal flight schedules.</p>
            </div>

            {/* Trip Type Selector */}
            <div className="flex bg-black/20 p-1 rounded-xl w-fit border border-white/10">
              <button
                type="button"
                onClick={() => setTripType('round-trip')}
                className={`px-5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ${
                  tripType === 'round-trip' 
                    ? 'bg-white text-[#522367] shadow-md' 
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Round Trip
              </button>
              <button
                type="button"
                onClick={() => setTripType('one-way')}
                className={`px-5 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all duration-300 ${
                  tripType === 'one-way' 
                    ? 'bg-white text-[#522367] shadow-md' 
                    : 'text-white/60 hover:text-white'
                }`}
              >
                One Way
              </button>
            </div>

            {/* Route Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-white/70 text-xs font-bold uppercase tracking-wider">Departure Airport / City *</label>
                <div className="relative">
                  <Plane className="absolute left-4 top-3.5 w-4.5 h-4.5 text-white/40" />
                  <input
                    type="text"
                    name="from"
                    required
                    value={formData.from}
                    onChange={(e) => setFormData(prev => ({ ...prev, from: e.target.value }))}
                    placeholder="e.g. London Heathrow (LHR)"
                    className="w-full bg-black/30 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E2B755] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-white/70 text-xs font-bold uppercase tracking-wider">Destination Airport / City *</label>
                <div className="relative">
                  <Plane className="absolute left-4 top-3.5 w-4.5 h-4.5 text-white/40 rotate-90" />
                  <input
                    type="text"
                    name="to"
                    required
                    value={formData.to}
                    onChange={(e) => setFormData(prev => ({ ...prev, to: e.target.value }))}
                    placeholder="e.g. Colombo (CMB)"
                    className="w-full bg-black/30 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E2B755] transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-white/70 text-xs font-bold uppercase tracking-wider">Departure Date *</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-3.5 w-4.5 h-4.5 text-white/40" />
                  <input
                    type="date"
                    name="departDate"
                    required
                    value={formData.departDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, departDate: e.target.value }))}
                    className="w-full bg-black/30 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-[#E2B755] transition-colors scheme-dark"
                  />
                </div>
              </div>

              {tripType === 'round-trip' && (
                <div className="space-y-2">
                  <label className="text-white/70 text-xs font-bold uppercase tracking-wider">Return Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-3.5 w-4.5 h-4.5 text-white/40" />
                    <input
                      type="date"
                      name="returnDate"
                      required={tripType === 'round-trip'}
                      value={formData.returnDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, returnDate: e.target.value }))}
                      className="w-full bg-black/30 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-[#E2B755] transition-colors scheme-dark"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Class and Passengers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-white/70 text-xs font-bold uppercase tracking-wider">Passengers</label>
                <div className="relative">
                  <Users className="absolute left-4 top-3.5 w-4.5 h-4.5 text-white/40" />
                  <select
                    name="passengers"
                    value={formData.passengers}
                    onChange={handleChange}
                    className="w-full bg-black/30 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-[#E2B755] transition-colors appearance-none"
                  >
                    <option value="1" className="bg-[#3D1950]">1 Passenger</option>
                    <option value="2" className="bg-[#3D1950]">2 Passengers</option>
                    <option value="3" className="bg-[#3D1950]">3 Passengers</option>
                    <option value="4" className="bg-[#3D1950]">4 Passengers</option>
                    <option value="5+" className="bg-[#3D1950]">5+ Passengers</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-white/70 text-xs font-bold uppercase tracking-wider">Cabin Class</label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-3.5 w-4.5 h-4.5 text-white/40" />
                  <select
                    name="cabinClass"
                    value={formData.cabinClass}
                    onChange={handleChange}
                    className="w-full bg-black/30 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-[#E2B755] transition-colors appearance-none"
                  >
                    <option value="economy" className="bg-[#3D1950]">Economy Class</option>
                    <option value="premium-economy" className="bg-[#3D1950]">Premium Economy</option>
                    <option value="business" className="bg-[#3D1950]">Business Class</option>
                    <option value="first" className="bg-[#3D1950]">First Class</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Camera Gear Toggle */}
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-2xl">
              <input
                type="checkbox"
                id="hasCameraGear"
                name="hasCameraGear"
                checked={formData.hasCameraGear}
                onChange={handleCheckboxChange}
                className="w-4 h-4 rounded border-white/15 bg-black/30 text-[#E2B755] focus:ring-0 focus:ring-offset-0 cursor-pointer"
              />
              <label htmlFor="hasCameraGear" className="text-xs text-white/80 cursor-pointer select-none">
                <strong>I am traveling with photography / heavy safari gear.</strong> (We will configure baggage dimensions & routes accordingly).
              </label>
            </div>

            {/* Personal Details */}
            <div className="border-t border-white/10 pt-6 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#E2B755] font-serif">Contact Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-white/70 text-xs font-bold uppercase tracking-wider">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-4.5 h-4.5 text-white/40" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                      placeholder="John Doe"
                      className="w-full bg-black/30 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E2B755] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-white/70 text-xs font-bold uppercase tracking-wider">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-4.5 h-4.5 text-white/40" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="john@example.com"
                      className="w-full bg-black/30 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E2B755] transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-white/70 text-xs font-bold uppercase tracking-wider">WhatsApp Contact Number *</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-3.5 w-4.5 h-4.5 text-white/40" />
                  <input
                    type="tel"
                    name="whatsappNumber"
                    required
                    value={formData.whatsappNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                    placeholder="+44 7123 456789"
                    className="w-full bg-black/30 border border-white/15 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E2B755] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-white/70 text-xs font-bold uppercase tracking-wider">Special Requests / Notes</label>
                <textarea
                  name="specialNotes"
                  value={formData.specialNotes}
                  onChange={(e) => setFormData(prev => ({ ...prev, specialNotes: e.target.value }))}
                  rows={3}
                  placeholder="Detail any preferred transit airports, seating preferences, or specialized gear weight details..."
                  className="w-full bg-black/30 border border-white/15 rounded-xl p-4 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#E2B755] transition-colors resize-none"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-400 text-xs font-bold bg-red-500/10 border border-red-500/20 p-3 rounded-xl">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-[#522367] hover:bg-[#E2B755] hover:text-white disabled:opacity-50 py-4 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
            >
              <span>{loading ? 'Processing...' : 'Submit Flight Request'}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="flight-success"
            className="py-12 flex flex-col items-center justify-center text-center space-y-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 bg-emerald/10 border border-emerald/20 text-emerald rounded-full flex items-center justify-center"
            >
              <CheckCircle className="w-10 h-10 text-emerald-400" />
            </motion.div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold uppercase tracking-wider text-white font-serif">Inquiry Transmitted</h3>
              <p className="text-white/70 text-sm max-w-sm">
                Thank you, {formData.fullName}. Our concierge flight desk is evaluating the premium connection routes. We will contact you via WhatsApp shortly.
              </p>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  from: '',
                  to: '',
                  departDate: '',
                  returnDate: '',
                  passengers: '1',
                  cabinClass: 'economy',
                  hasCameraGear: false,
                  fullName: '',
                  email: '',
                  whatsappNumber: '',
                  specialNotes: ''
                });
              }}
              className="border border-white/20 hover:border-white/50 text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300"
            >
              Submit Another Inquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
