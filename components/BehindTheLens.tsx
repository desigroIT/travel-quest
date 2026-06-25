'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaTiktok, FaFacebook, FaInstagram } from 'react-icons/fa';
import { Compass, Maximize2, ArrowRight } from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface AboutMeSettings {
  header: string;
  name: string;
  profileImage: string;
  description: string;
  subDescription: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  yearsOfExp: number;
  expeditions: number;
  logo1Url?: string;
  logo1Title?: string;
  logo2Url?: string;
  logo2Title?: string;
  logo3Url?: string;
  logo3Title?: string;
}

const defaultAboutMeSettings: AboutMeSettings = {
  header: 'ABOUT TRAVEL QUEST',
  name: 'Travel Quest Pvt Ltd',
  profileImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800',
  description: '"Founded in 2014, Travel Quest Pvt Ltd has grown into a trusted name in Sri Lanka’s travel and tourism industry. We specialize in both inbound and outbound journeys, creating seamless and memorable experiences for every traveler."',
  subDescription: 'Our foundation rests on trust, reliability, and customer care — values that guide every interaction and ensure our clients feel supported from the first inquiry to the final destination. With over a decade of expertise, we are passionate about showcasing the beauty of Sri Lanka to international visitors while curating enriching adventures abroad for local travelers.',
  instagram: 'https://instagram.com',
  facebook: 'https://www.facebook.com/share/1GbgZVfEww/',
  tiktok: 'https://tiktok.com',
  yearsOfExp: 12,
  expeditions: 250,
  logo1Url: '',
  logo1Title: 'Trustworthy',
  logo2Url: '',
  logo2Title: 'Reliability',
  logo3Url: '',
  logo3Title: 'Licensed SLTDA',
};

export default function BehindTheLens() {
  const [profile, setProfile] = useState<AboutMeSettings>(defaultAboutMeSettings);
  const [yearsCount, setYearsCount] = useState(0);
  const [expeditionsCount, setExpeditionsCount] = useState(0);

  // Subscribe to Firestore changes
  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutme', 'profile'), (docSnap) => {
      if (docSnap.exists()) {
        setProfile(docSnap.data() as AboutMeSettings);
      }
    });
    return () => unsub();
  }, []);

  // Animate stats when profile data is loaded
  useEffect(() => {
    const maxYears = profile.yearsOfExp || 6;
    const maxExp = profile.expeditions || 10;

    // Reset counters first
    setYearsCount(0);
    setExpeditionsCount(0);

    const yearsInterval = setInterval(() => {
      setYearsCount((prev) => (prev < maxYears ? prev + 1 : maxYears));
    }, 200);

    const expeditionsInterval = setInterval(() => {
      setExpeditionsCount((prev) => (prev < maxExp ? prev + 1 : maxExp));
    }, 150);

    return () => {
      clearInterval(yearsInterval);
      clearInterval(expeditionsInterval);
    };
  }, [profile.yearsOfExp, profile.expeditions]);

  return (
    <section className="relative py-32 bg-transparent">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4 font-semibold">WHO WE ARE</p>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-[#FF3B30]">{profile.header || 'ABOUT TRAVEL QUEST'}</h2>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto">
          {/* Large Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 md:row-span-2 relative group overflow-hidden rounded-3xl h-[600px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700"
              style={{
                backgroundImage: `url(${profile.profileImage || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800'})`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          </motion.div>

          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-7 bg-[#003580] shadow-xl rounded-3xl p-8 hover:shadow-2xl transition-all duration-300"
          >
            <h3 className="font-serif text-3xl font-bold text-white mb-4">{profile.name}</h3>
            <p className="text-white text-sm tracking-widest uppercase mb-4 font-semibold">
              — ESTD. 2014
            </p>
            <p className="text-white/70 text-base leading-relaxed mb-6">
              {profile.description}
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              {profile.subDescription}
            </p>

            {/* Social Links & Partner Logos */}
            <div className="flex flex-wrap items-center justify-between gap-6 mt-8 border-t border-white/10 pt-6">
              {/* Social Links */}
              <div className="flex space-x-4">
                {profile.instagram && (
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#FF3B30] border border-[#FF3B30] rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#FF3B30] transition-all"
                  >
                    <FaInstagram className="w-5 h-5" />
                  </a>
                )}
                {profile.facebook && (
                  <a
                    href={profile.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#FF3B30] border border-[#FF3B30] rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#FF3B30] transition-all"
                  >
                    <FaFacebook className="w-5 h-5" />
                  </a>
                )}
                {profile.tiktok && (
                  <a
                    href={profile.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#FF3B30] border border-[#FF3B30] rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#FF3B30] transition-all"
                  >
                    <FaTiktok className="w-5 h-5" />
                  </a>
                )}
              </div>

              {/* Affiliation / Partner Logos */}
              <div className="flex flex-row gap-2 w-full mt-4">
                {/* Badge 1 */}
                <div className="flex-1 flex flex-col md:flex-row items-center justify-center space-y-1 md:space-y-0 md:space-x-2 bg-[#FF3B30] border border-[#FF3B30] px-1 md:px-3.5 py-2 rounded-xl md:rounded-full hover:bg-white group/badge cursor-default transition-all duration-300 text-center">
                  {profile.logo1Url ? (
                    <img src={profile.logo1Url} alt={profile.logo1Title || "Trustworthy"} className="w-4 h-4 md:w-5 md:h-5 object-contain filter brightness-95 group-hover/badge:scale-110 transition-transform" />
                  ) : (
                    <svg className="w-4 h-4 text-white group-hover/badge:text-[#FF3B30] group-hover/badge:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                  <span className="text-[7px] md:text-[9px] tracking-wider md:tracking-[0.2em] font-bold uppercase text-white group-hover/badge:text-[#FF3B30] transition-colors leading-tight">{profile.logo1Title || "Trustworthy"}</span>
                </div>

                {/* Badge 2 */}
                <div className="flex-1 flex flex-col md:flex-row items-center justify-center space-y-1 md:space-y-0 md:space-x-2 bg-[#FF3B30] border border-[#FF3B30] px-1 md:px-3.5 py-2 rounded-xl md:rounded-full hover:bg-white group/badge cursor-default transition-all duration-300 text-center">
                  {profile.logo2Url ? (
                    <img src={profile.logo2Url} alt={profile.logo2Title || "Reliability"} className="w-4 h-4 md:w-5 md:h-5 object-contain filter brightness-95 group-hover/badge:scale-110 transition-transform" />
                  ) : (
                    <svg className="w-4 h-4 text-white group-hover/badge:text-[#FF3B30] group-hover/badge:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2L2 22h20L12 2z" />
                      <path d="M12 18v4" />
                    </svg>
                  )}
                  <span className="text-[7px] md:text-[9px] tracking-wider md:tracking-[0.2em] font-bold uppercase text-white group-hover/badge:text-[#FF3B30] transition-colors leading-tight">{profile.logo2Title || "Reliability"}</span>
                </div>

                {/* Badge 3 */}
                <div className="flex-1 flex flex-col md:flex-row items-center justify-center space-y-1 md:space-y-0 md:space-x-2 bg-[#FF3B30] border border-[#FF3B30] px-1 md:px-3.5 py-2 rounded-xl md:rounded-full hover:bg-white group/badge cursor-default transition-all duration-300 text-center">
                  {profile.logo3Url ? (
                    <img src={profile.logo3Url} alt={profile.logo3Title || "Licensed SLTDA"} className="w-4 h-4 md:w-5 md:h-5 object-contain filter brightness-95 group-hover/badge:scale-110 transition-transform" />
                  ) : (
                    <svg className="w-4 h-4 text-white group-hover/badge:text-[#FF3B30] group-hover/badge:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  )}
                  <span className="text-[7px] md:text-[9px] tracking-wider md:tracking-[0.2em] font-bold uppercase text-white group-hover/badge:text-[#FF3B30] transition-colors leading-tight">{profile.logo3Title || "Licensed SLTDA"}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-3 bg-gradient-to-br from-emerald/20 to-emerald/5 border border-emerald/30 rounded-3xl p-8 flex flex-col justify-center items-center text-center"
          >
            <motion.h4
              className="font-serif text-6xl font-bold text-emerald mb-2"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100, delay: 0.5 }}
            >
              {yearsCount}+
            </motion.h4>
            <p className="text-gray-700 font-semibold text-sm tracking-wider uppercase">Years of Excellence</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-4 bg-gradient-to-br from-emerald/20 to-emerald/5 border border-emerald/30 rounded-3xl p-8 flex flex-col justify-center items-center text-center"
          >
            <motion.h4
              className="font-serif text-6xl font-bold text-emerald mb-2"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100, delay: 0.6 }}
            >
              {expeditionsCount}+
            </motion.h4>
            <p className="text-gray-700 font-semibold text-sm tracking-wider uppercase">Curated Packages</p>
          </motion.div>
        </div>

        {/* Premium Experiences Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-24"
        >
          <p className="text-gray-600 text-sm tracking-[0.3em] uppercase text-center mb-4 font-semibold">
            WHY DIFFERENT
          </p>
          <h3 className="font-serif text-4xl md:text-5xl font-bold text-[#FF3B30] text-center mb-12">
            PREMIUM WILDLIFE EXPERIENCES
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'PACKAGES',
                description: 'Expert-guided safari adventures',
                hoverDescription: "Our expert trackers ensure you witness Sri Lanka's most spectacular wildlife moments.",
                image: '/images/premium-wildlife/wildlife-toures.jpg',
                badge: '98% SUCCESS RATE'
              },
              {
                title: 'GALLERY',
                description: 'Stunning wildlife photography',
                hoverDescription: "Explore our collection of award-winning shots captured by our guests and guides.",
                image: '/images/premium-wildlife/gallery.png',
                badge: '1000+ PHOTOS'
              },
              {
                title: 'DESTINATIONS',
                description: "Explore nature's hidden gems",
                hoverDescription: "From the dense jungles of Yala to the misty plains of Horton Plains National Park.",
                image: '/images/premium-wildlife/destinations.png',
                badge: '15+ LOCATIONS'
              },
            ].map((item, index) => {
              const isGallery = item.title === 'GALLERY';
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => {
                    if (item.title === 'GALLERY') {
                      window.location.href = '/gallery';
                    } else if (item.title === 'DESTINATIONS') {
                      window.location.href = '/destinations';
                    } else if (item.title === 'PACKAGES') {
                      window.location.href = '/tours';
                    }
                  }}
                  className="relative group overflow-hidden rounded-3xl h-[350px] md:h-[450px] lg:h-[500px] cursor-pointer"
                >
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />

                  {/* Dark overlay for text readability - animates taller on hover */}
                  <div className="absolute inset-x-0 bottom-0 h-[50%] group-hover:h-[60%] bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-all duration-500 ease-out" />

                  {/* Top Hover Elements */}
                  <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
                    <div className="border border-emerald/50 bg-[#0b57d0]/50 backdrop-blur-sm rounded-full px-4 py-1.5">
                      <span className="text-emerald text-xs font-semibold tracking-widest">{item.badge}</span>
                    </div>
                    <div className="bg-white/10 hover:bg-white/20 backdrop-blur-md p-2 rounded-full transition-colors">
                      <Maximize2 className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Main Content Area */}
                  <div className="absolute inset-0 flex flex-col justify-end items-start text-left p-6 md:px-8 md:pb-6 z-10">
                    {/* Title Area */}
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-emerald/20 flex items-center justify-center">
                        <Compass className="w-4 h-4 text-emerald" />
                      </div>
                      <h4 className="text-white font-serif text-2xl md:text-3xl font-bold">{item.title}</h4>
                    </div>

                    {/* Description - crossfades on hover */}
                    <div className="relative w-full h-[40px] md:h-[48px] overflow-hidden mb-4">
                      <p className="absolute inset-0 text-white/70 text-sm md:text-base leading-relaxed transition-opacity duration-500 group-hover:opacity-0">
                        {item.description}
                      </p>
                      <p className="absolute inset-0 text-white/90 text-sm md:text-base leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {item.hoverDescription}
                      </p>
                    </div>

                    {/* Button */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-6 py-2.5 bg-[#FF3B30] text-white hover:bg-[#e6352b] rounded-full font-bold tracking-widest text-xs transition-colors shadow-lg shadow-[#FF3B30]/30"
                    >
                      DISCOVER <ArrowRight className="w-4 h-4 text-white" />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
