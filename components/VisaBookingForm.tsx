'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, Phone, Globe, Calendar, FileText, 
  Key, MessageSquare, Send, CheckCircle2, ShieldCheck, 
  Zap, Clock, FileCheck 
} from 'lucide-react';
import { useLanguage } from './LanguageContext';

export default function VisaBookingForm() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    passportNumber: '',
    destination: '',
    visaType: 'Tourist',
    travelDate: '',
    additionalDetails: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const visaTypes = [
    { value: 'Tourist', label: isEn ? 'Tourist Visa' : 'සංචාරක වීසා' },
    { value: 'Business', label: isEn ? 'Business Visa' : 'ව්‍යාපාරික වීසා' },
    { value: 'Student', label: isEn ? 'Student Visa' : 'ශිෂ්‍ය වීසා' },
    { value: 'Transit', label: isEn ? 'Transit Visa' : 'සංක්‍රමණ වීසා' },
    { value: 'Other', label: isEn ? 'Other / Consultation' : 'වෙනත් / උපදේශන' }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1800));

    console.log('Visa Application Submitted:', formData);
    setIsSubmitting(false);
    setSubmitSuccess(true);

    // Reset after success
    setTimeout(() => {
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        passportNumber: '',
        destination: '',
        visaType: 'Tourist',
        travelDate: '',
        additionalDetails: ''
      });
      setSubmitSuccess(false);
    }, 5000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Features & Information (5 Cols) */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 space-y-6">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <span className="text-[var(--accent)] font-semibold">
                {isEn ? 'Seamless Visa' : 'පහසු වීසා'}
              </span> 
              {isEn ? 'Assistance' : 'සේවාව'}
            </h3>
            
            <p className="text-white/70 text-sm md:text-base leading-relaxed">
              {isEn 
                ? 'We streamline your visa application process for over 150 destinations worldwide. From documentation reviews to interview coordination, our expert team ensures a smooth journey.'
                : 'ලොව පුරා රටවල් 150කට අධික සංඛ්‍යාවක් සඳහා ඔබගේ වීසා අයදුම්පත් ක්‍රියාවලිය අපි පහසු කරවන්නෙමු. ලේඛන පරීක්ෂා කිරීමේ සිට සම්මුඛ සාකච්ඡා සම්බන්ධීකරණය දක්වා, අපගේ විශේෂඥ කණ්ඩායම ඔබගේ වීසා අවශ්‍යතා සපුරාලයි.'}
            </p>

            <hr className="border-white/10" />

            {/* Features List */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[var(--accent)]" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm md:text-base">
                    {isEn ? '99.8% Success Rate' : '99.8% සාර්ථකත්ව අනුපාතය'}
                  </h4>
                  <p className="text-white/60 text-xs mt-1">
                    {isEn ? 'Your application is optimized by visa professionals.' : 'විශේෂඥ වීසා නිලධාරීන් විසින් ඔබගේ අයදුම්පත සකස් කරනු ලබයි.'}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5 text-[var(--accent)]" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm md:text-base">
                    {isEn ? 'Express Processing' : 'ඉක්මන් වීසා සේවාව'}
                  </h4>
                  <p className="text-white/60 text-xs mt-1">
                    {isEn ? 'Urgent submissions processed with prioritized tracking.' : 'හදිසි වීසා අවශ්‍යතා සඳහා ප්‍රමුඛතාවය ලබාදේ.'}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center shrink-0">
                  <FileCheck className="w-5 h-5 text-[var(--accent)]" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm md:text-base">
                    {isEn ? 'Document Checklist' : 'අවශ්‍ය ලේඛන පරීක්ෂාව'}
                  </h4>
                  <p className="text-white/60 text-xs mt-1">
                    {isEn ? 'Personalized checklist of required files to avoid delays.' : 'ප්‍රමාදයන් වළක්වා ගැනීමට අවශ්‍ය ලේඛන ලැයිස්තුවක් ලබාදීම.'}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[var(--accent)]" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm md:text-base">
                    {isEn ? 'Real-time Updates' : 'තොරතුරු යාවත්කාලීන කිරීම්'}
                  </h4>
                  <p className="text-white/60 text-xs mt-1">
                    {isEn ? 'Get status notifications via SMS and Email at each stage.' : 'එක් එක් පියවරෙහි තොරතුරු කෙටි පණිවිඩ සහ විද්‍යුත් තැපෑල මඟින් දැනුම් දීම.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Booking Form (7 Cols) */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.25)] relative overflow-hidden">
            
            {/* Background Glow Effect */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--accent)]/10 rounded-full blur-[80px] pointer-events-none" />
            
            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                <motion.form 
                  key="visa-form"
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h4 className="text-white font-serif text-xl font-bold border-b border-white/10 pb-4 mb-4">
                    {isEn ? 'Visa Application Booking' : 'වීසා අයදුම්පත් වෙන්කිරීම'}
                  </h4>

                  {/* Grid for Name & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-white/70 text-xs tracking-wider uppercase font-semibold">
                        {isEn ? 'Full Name' : 'සම්පූර්ණ නම'}
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder={isEn ? 'John Doe' : 'ජෝන් ඩෝ'}
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-white/70 text-xs tracking-wider uppercase font-semibold">
                        {isEn ? 'Email Address' : 'විද්‍යුත් ලිපිනය'}
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="johndoe@email.com"
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Grid for Phone & Passport */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-white/70 text-xs tracking-wider uppercase font-semibold">
                        {isEn ? 'Phone Number' : 'දුරකථන අංකය'}
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+94 77 123 4567"
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-white/70 text-xs tracking-wider uppercase font-semibold">
                        {isEn ? 'Passport Number' : 'විදේශ ගමන් බලපත්‍ර අංකය'}
                      </label>
                      <div className="relative">
                        <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <input
                          type="text"
                          name="passportNumber"
                          required
                          value={formData.passportNumber}
                          onChange={handleChange}
                          placeholder="N1234567"
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Grid for Destination & Visa Type */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-white/70 text-xs tracking-wider uppercase font-semibold">
                        {isEn ? 'Destination Country' : 'යෑමට බලාපොරොත්තු වන රට'}
                      </label>
                      <div className="relative">
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <input
                          type="text"
                          name="destination"
                          required
                          value={formData.destination}
                          onChange={handleChange}
                          placeholder={isEn ? 'e.g. United Kingdom, Japan' : 'උදා: එක්සත් රාජධානිය, ජපානය'}
                          className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-white/70 text-xs tracking-wider uppercase font-semibold">
                        {isEn ? 'Visa Category' : 'වීසා වර්ගය'}
                      </label>
                      <div className="relative">
                        <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <select
                          name="visaType"
                          value={formData.visaType}
                          onChange={handleChange}
                          className="w-full bg-neutral-900 border border-white/10 rounded-xl pl-11 pr-10 py-3 text-white focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all text-sm appearance-none cursor-pointer"
                        >
                          {visaTypes.map((vt) => (
                            <option key={vt.value} value={vt.value} className="bg-neutral-950 text-white">
                              {vt.label}
                            </option>
                          ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Travel Date */}
                  <div className="space-y-2">
                    <label className="text-white/70 text-xs tracking-wider uppercase font-semibold">
                      {isEn ? 'Planned Travel Date' : 'සංචාරය කිරීමට අපේක්ෂිත දිනය'}
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                      <input
                        type="date"
                        name="travelDate"
                        required
                        value={formData.travelDate}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all text-sm cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-white/70 text-xs tracking-wider uppercase font-semibold">
                      {isEn ? 'Additional Requirements / Travel History' : 'අමතර අවශ්‍යතා / සංචාරක ඉතිහාසය'}
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-white/40" />
                      <textarea
                        name="additionalDetails"
                        value={formData.additionalDetails}
                        onChange={handleChange}
                        rows={3}
                        placeholder={isEn 
                          ? 'Mention past travel, current employment status, or any specific documentation support needed...'
                          : 'පෙර සංචාරක ඉතිහාසය, රැකියා තොරතුරු, හෝ අවශ්‍ය ලේඛන සහාය මෙහි සඳහන් කරන්න...'}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] transition-all text-sm resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-[var(--accent)] hover:bg-[var(--accent-light)] text-neutral-950 py-3.5 rounded-xl font-bold tracking-widest text-xs uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_10px_20px_rgba(212,175,55,0.15)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-neutral-950/30 border-t-neutral-950 rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{isEn ? 'SUBMIT BOOKING REQUEST' : 'අයදුම්පත ඉදිරිපත් කරන්න'}</span>
                      </>
                    )}
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success-message"
                  className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/40 flex items-center justify-center text-[var(--accent)]"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  
                  <h4 className="font-serif text-2xl font-bold text-white">
                    {isEn ? 'Thank You!' : 'ස්තූතියි!'}
                  </h4>
                  <p className="text-white/80 text-sm max-w-md">
                    {isEn 
                      ? 'Your visa booking request has been securely received. Our travel consultants will contact you within 24 business hours.'
                      : 'ඔබගේ වීසා අයදුම්පත් තොරතුරු අප වෙත සාර්ථකව ලැබී ඇත. අපගේ සංචාරක උපදේශකවරයෙකු පැය 24ක් ඇතුළත ඔබව සම්බන්ධ කර ගනු ඇත.'}
                  </p>
                  <p className="text-white/40 text-xs">
                    {isEn ? 'Redirecting back to form shortly...' : 'ස්වල්ප වේලාවකින් නැවත පෝරමය දිස්වනු ඇත...'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
            
          </div>
        </motion.div>
        
      </div>
    </div>
  );
}
