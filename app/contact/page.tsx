'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, Loader2 } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // 1. Save to Firestore
      await addDoc(collection(db, 'clientData', 'contact_form', 'messages'), {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        createdAt: new Date().toISOString(),
        readStatus: false
      });

      // 2. Send email via server-side API route (avoids CORS issues)
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
          })
        });

        if (!response.ok) {
          console.error('Failed to send email via API route');
        }
      } catch (emailError) {
        console.error('Error sending email:', emailError);
      }

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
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
      <div className="container mx-auto px-6 relative z-10 pt-36">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-[#003580] text-sm font-bold tracking-[0.3em] uppercase mb-4">GET IN TOUCH</p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#003580] mb-6">
            LET'S <span className="text-[#003580]">CONNECT</span>
          </h1>
          <p className="text-[#003580]/90 text-lg font-bold max-w-2xl mx-auto">
            Have questions about our tours? Ready to plan your adventure? We're here to help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-[#003580] rounded-2xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
              <h3 className="text-white font-serif font-bold text-2xl mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm mb-1">Headquarters</p>
                    <p className="text-white">
                      No 21/12A, Dewala Road,<br />
                      Pagoda, Nugegoda,<br />
                      Sri Lanka
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm mb-1">Email</p>
                    <a
                      href="mailto:info@ceylonwildescapes.com"
                      className="text-white hover:text-white/80 transition-colors"
                    >
                      info@ceylonwildescapes.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm mb-1">Phone</p>
                    <a
                      href="tel:+94771234567"
                      className="text-white hover:text-white/80 transition-colors"
                    >
                      +94 77 123 4567
                    </a>
                  </div>
                </div>
              </div>

              <motion.a
                href="https://wa.me/94715558888"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 w-full bg-[#FF3B30] hover:bg-[#e6352b] text-white px-6 py-4 rounded-full font-semibold tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-[#FF3B30]/30"
              >
                <MessageCircle className="w-5 h-5" />
                <span>CHAT ON WHATSAPP</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-[#003580] rounded-2xl p-8 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
            >
              <div>
                <label className="text-white/90 text-sm mb-2 block font-semibold">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="text-white/90 text-sm mb-2 block font-semibold">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="text-white/90 text-sm mb-2 block font-semibold">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                  placeholder="Tour inquiry"
                />
              </div>

              <div>
                <label className="text-white/90 text-sm mb-2 block font-semibold">Message</label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all resize-none"
                  placeholder="Tell us about your travel plans..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                whileHover={{ scale: status === 'idle' ? 1.02 : 1 }}
                whileTap={{ scale: status === 'idle' ? 0.98 : 1 }}
                className="w-full bg-[#FF3B30] hover:bg-[#e6352b] disabled:opacity-70 disabled:hover:bg-[#FF3B30] text-white px-6 py-4 rounded-full font-semibold tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-[#FF3B30]/30"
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
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
