'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-obsidian pt-32 pb-20">
      <div className="container mx-auto px-6">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">GET IN TOUCH</p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6">
            LET'S <span className="text-emerald">CONNECT</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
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
            <div className="bg-white border border-[#522367]/15 rounded-2xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
              <h3 className="text-[#310f3c] font-serif font-bold text-2xl mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#522367]/10 rounded-full flex items-center justify-center text-[#522367] flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[#522367]/60 text-sm mb-1">Headquarters</p>
                    <p className="text-[#310f3c]">
                      No 21/12A, Dewala Road,<br />
                      Pagoda, Nugegoda,<br />
                      Sri Lanka
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#522367]/10 rounded-full flex items-center justify-center text-[#522367] flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[#522367]/60 text-sm mb-1">Email</p>
                    <a
                      href="mailto:info@ceylonwildescapes.com"
                      className="text-[#310f3c] hover:text-[#522367] transition-colors"
                    >
                      info@ceylonwildescapes.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#522367]/10 rounded-full flex items-center justify-center text-[#522367] flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[#522367]/60 text-sm mb-1">Phone</p>
                    <a
                      href="tel:+94771234567"
                      className="text-[#310f3c] hover:text-[#522367] transition-colors"
                    >
                      +94 77 123 4567
                    </a>
                  </div>
                </div>
              </div>

              <motion.a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 w-full bg-[#522367] hover:bg-[#3d1950] text-white px-6 py-4 rounded-full font-semibold tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-[#522367]/20"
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
              className="bg-white border border-[#522367]/15 rounded-2xl p-8 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
            >
              <div>
                <label className="text-[#522367]/70 text-sm mb-2 block font-semibold">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl px-4 py-3 text-[#310f3c] placeholder:text-[#522367]/40 focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="text-[#522367]/70 text-sm mb-2 block font-semibold">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl px-4 py-3 text-[#310f3c] placeholder:text-[#522367]/40 focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="text-[#522367]/70 text-sm mb-2 block font-semibold">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl px-4 py-3 text-[#310f3c] placeholder:text-[#522367]/40 focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all"
                  placeholder="Tour inquiry"
                />
              </div>

              <div>
                <label className="text-[#522367]/70 text-sm mb-2 block font-semibold">Message</label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#522367]/5 border border-[#522367]/20 rounded-xl px-4 py-3 text-[#310f3c] placeholder:text-[#522367]/40 focus:outline-none focus:border-[#522367] focus:ring-1 focus:ring-[#522367] transition-all resize-none"
                  placeholder="Tell us about your travel plans..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#522367] hover:bg-[#3d1950] text-white px-6 py-4 rounded-full font-semibold tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-[#522367]/20"
              >
                <Send className="w-5 h-5" />
                <span>SEND MESSAGE</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
