'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  Waves, Fish, MapPin, Building, ArrowRight, 
  Sun, Compass, ShoppingBag, Utensils, Trees,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { useTourType } from './TourTypeContext';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const destinations = [
  {
    id: 'maldives',
    title: 'Maldives',
    description: 'The Maldives, a tropical paradise in the Indian Ocean, is renowned for its crystal-clear turquoise waters, pristine white-sand beaches, and vibrant coral islands grouped in 26 atolls. With its idyllic overwater villas, luxury resorts, world-class diving, and rich marine life, the Maldives offers an unparalleled destination for relaxation, romance, or adventure.',
    features: [
      { icon: Waves, label: "Crystal Waters" },
      { icon: MapPin, label: "Private Islands" },
      { icon: Fish, label: "Marine Life" },
      { icon: Building, label: "Luxury Resorts" },
    ],
    buttonText: 'Explore Maldives Packages',
    images: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1000&auto=format&fit=crop'
    ],
    badgeValue: '26',
    badgeLabel: 'Atolls to Explore'
  },
  {
    id: 'dubai',
    title: 'Dubai',
    description: 'Experience the ultimate fusion of modern luxury and rich heritage in Dubai. Marvel at the soaring Burj Khalifa, shop in world-class malls, and venture into the golden desert dunes for an unforgettable Arabian adventure.',
    features: [
      { icon: Building, label: "Iconic Skyline" },
      { icon: Sun, label: "Desert Safaris" },
      { icon: ShoppingBag, label: "Luxury Shopping" },
      { icon: Compass, label: "Cultural Heritage" },
    ],
    buttonText: 'Explore Dubai Packages',
    images: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546412414-e1885259563a?q=80&w=1000&auto=format&fit=crop'
    ],
    badgeValue: '1st',
    badgeLabel: 'Class Luxury'
  },
  {
    id: 'singapore',
    title: 'Singapore',
    description: 'Discover the Garden City where futuristic architecture meets lush greenery. From the iconic Marina Bay Sands and Gardens by the Bay to the vibrant street food culture, Singapore is a sensory delight.',
    features: [
      { icon: Building, label: "Modern Marvels" },
      { icon: Trees, label: "Gardens by the Bay" },
      { icon: MapPin, label: "Night Safari" },
      { icon: Utensils, label: "Street Food" },
    ],
    buttonText: 'Explore Singapore Packages',
    images: [
      'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=1000&auto=format&fit=crop'
    ],
    badgeValue: 'Top',
    badgeLabel: 'Modern City'
  }
];

export default function OutboundBanner() {
  const { tourType } = useTourType();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Real-time Firestore State
  const [config, setConfig] = useState<{ enabled: boolean; banners: any[] }>({
    enabled: true,
    banners: []
  });
  const [loading, setLoading] = useState(true);

  // Subscribe to real-time updates
  useEffect(() => {
    const docRef = doc(db, 'outbound_banner_settings', 'config');
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setConfig({
            enabled: data.enabled ?? true,
            banners: data.banners ?? []
          });
        } else {
          // If no doc exists, use fallback
          setConfig({
            enabled: true,
            banners: []
          });
        }
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching outbound banners:', err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Determine active banners (use dynamic ones if present, fallback to static destinations)
  const activeBanners = config.banners && config.banners.length > 0 ? config.banners : destinations;

  // Auto-advance carousel
  useEffect(() => {
    if (activeBanners.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeBanners.length]);

  const handleNext = () => {
    if (activeBanners.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
  };

  const handlePrev = () => {
    if (activeBanners.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  // Helper function to map labels to Lucide icon components
  const getIconComponent = (label: string) => {
    const l = label.toLowerCase();
    if (l.includes('water') || l.includes('crystal') || l.includes('beach') || l.includes('sea') || l.includes('pool')) return Waves;
    if (l.includes('island') || l.includes('pin') || l.includes('location')) return MapPin;
    if (l.includes('marine') || l.includes('fish') || l.includes('wild') || l.includes('animal') || l.includes('coral')) return Fish;
    if (l.includes('resort') || l.includes('hotel') || l.includes('building') || l.includes('skyline') || l.includes('architecture')) return Building;
    if (l.includes('sun') || l.includes('safari') || l.includes('desert') || l.includes('warm')) return Sun;
    if (l.includes('compass') || l.includes('tour') || l.includes('guide') || l.includes('explore')) return Compass;
    if (l.includes('shop') || l.includes('mall') || l.includes('bag') || l.includes('market')) return ShoppingBag;
    if (l.includes('food') || l.includes('restaurant') || l.includes('eat') || l.includes('utensils') || l.includes('meal')) return Utensils;
    if (l.includes('garden') || l.includes('tree') || l.includes('park') || l.includes('forest') || l.includes('green')) return Trees;
    return Compass; // Default
  };

  // Hide entirely if disabled
  if (!loading && !config.enabled) {
    return null;
  }

  if (activeBanners.length === 0) {
    return null;
  }

  // Adjust current index if it goes out of bounds when list changes
  const safeIndex = currentIndex >= activeBanners.length ? 0 : currentIndex;
  const activeDest = activeBanners[safeIndex];

  return (
    <section className="relative w-full py-20 overflow-hidden">
      {/* The full-width sea green/turquoise band in the background */}
      <div 
        className="absolute inset-y-12 inset-x-0 bg-gradient-to-r from-teal-500/80 via-teal-400/70 to-[#522367]/30 z-0 bg-cover bg-center bg-no-repeat transition-all duration-1000" 
        style={activeDest.mainbgImage ? { backgroundImage: `url("${activeDest.mainbgImage}")` } : undefined}
      />
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
        
        {/* Left Side: Dark Content Box */}
        <div className="w-full lg:w-[55%] bg-[#522367] rounded-[2rem] p-6 md:p-12 shadow-2xl relative z-20 border border-white/10 overflow-hidden min-h-[450px] md:min-h-[500px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDest.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-white/60 text-xs tracking-[0.2em] uppercase mb-3 font-semibold">
                EXPLORE
              </p>
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">
                {activeDest.title}
              </h2>
              
              <p className="text-white/80 text-sm md:text-base leading-relaxed mb-6 md:mb-10 h-auto md:h-[80px]">
                {activeDest.description}
              </p>
              
              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-3 md:gap-6 mb-8 md:mb-12">
                {activeDest.features.map((feature: any, idx: number) => {
                  const isString = typeof feature === 'string';
                  const label = isString ? feature : feature.label;
                  const IconComp = isString ? getIconComponent(feature) : feature.icon;
                  
                  return (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center border border-white/10 shrink-0">
                        <IconComp className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white/90 text-sm font-medium">{label}</span>
                    </div>
                  );
                })}
              </div>
              
              {/* Button */}
              <Link href="/tours?type=outbound">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative inline-flex items-center gap-3 bg-[#3D1950] hover:bg-[#2e1040] text-white px-8 py-4 rounded-full text-sm font-bold tracking-wide transition-all border border-white/40 hover:border-white/70 shadow-[0_0_20px_rgba(61,25,80,0.5)]"
                >
                  {activeDest.buttonText}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="flex gap-3 mt-8 md:mt-0 md:absolute md:bottom-8 md:right-8 z-30">
            <button 
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right Side: Organic Shapes & Images */}
        <div className="w-full lg:w-[45%] relative h-[400px] md:h-[600px] flex items-center justify-center lg:justify-end mt-10 lg:mt-0 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDest.id + '-images'}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              {/* Top Blob Image */}
              <div 
                className="absolute top-0 right-0 md:right-10 w-[240px] md:w-[350px] h-[240px] md:h-[350px] bg-cover bg-center shadow-2xl z-20 transition-all duration-1000"
                style={{ 
                  backgroundImage: `url("${activeDest.images[0]}")`,
                  borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                }}
              />
              
              {/* Bottom Blob Image */}
              <div 
                className="absolute bottom-10 left-0 md:left-10 w-[180px] md:w-[280px] h-[180px] md:h-[280px] bg-cover bg-center shadow-2xl z-10 transition-all duration-1000"
                style={{ 
                  backgroundImage: `url("${activeDest.images[1]}")`,
                  borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                }}
              />
            </motion.div>
          </AnimatePresence>
          
          {/* Floating Badge */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeDest.id + '-badge'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, -10, 0] }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ 
                opacity: { duration: 0.3 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
              className="absolute top-1/2 left-1/2 md:left-1/4 -translate-y-1/2 -translate-x-1/2 bg-[#522367] border border-[#3D1950] rounded-xl p-6 shadow-xl z-30 text-center min-w-[140px]"
            >
              <div className="text-4xl font-bold text-white mb-1">{activeDest.badgeValue}</div>
              <div className="text-white/80 text-xs uppercase tracking-widest font-semibold">{activeDest.badgeLabel}</div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
