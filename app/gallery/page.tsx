'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin, Camera } from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { galleryImages as defaultImages } from '@/lib/data';

interface GalleryItem {
  id: string;
  url: string;
  title: string;
  location: string;
  category: string;
  description: string;
}

interface GalleryConfig {
  useDefault: boolean;
  images: GalleryItem[];
  categories?: string[];
}

export default function GalleryPage() {
  const [config, setConfig] = useState<GalleryConfig>({
    useDefault: true,
    images: [],
    categories: [],
  });
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState('All');

  // Subscribe to real-time changes
  useEffect(() => {
    const docRef = doc(db, 'gallery_settings', 'config');
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setConfig({
            useDefault: data.useDefault ?? true,
            images: data.images ?? [],
            categories: data.categories ?? [],
          });
        } else {
          setConfig({
            useDefault: true,
            images: [],
            categories: [],
          });
        }
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching gallery config:', err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const activeImages = config.useDefault || config.images.length === 0
    ? defaultImages
    : config.images;

  // Extract unique categories dynamically based on active images and config categories
  const categories = [
    'All',
    ...Array.from(
      new Set([
        ...(config.categories && config.categories.length > 0
          ? config.categories
          : ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari']),
        ...activeImages.map((img) => img.category),
      ])
    ),
  ];

  // Filter images
  const filteredImages =
    filter === 'All' ? activeImages : activeImages.filter((img) => img.category === filter);

  // Lightbox Navigation
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((prev) => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0));
    }
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'ArrowLeft') {
        setSelectedImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1));
      } else if (e.key === 'ArrowRight') {
        setSelectedImageIndex((prev) => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'Escape') {
        setSelectedImageIndex(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, filteredImages]);

  const selectedImage = selectedImageIndex !== null ? filteredImages[selectedImageIndex] : null;

  return (
    <div className="min-h-screen bg-gray-50 pb-24 relative overflow-hidden">
      {/* Navbar Background */}
      <div className="absolute top-0 left-0 right-0 h-[100px] bg-[#003580] z-0" />
      {/* Background Decorative Blobs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-emerald/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-emerald/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <div className="container mx-auto px-6 mb-16 relative z-10 pt-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-[#003580] text-xs md:text-sm tracking-[0.3em] uppercase mb-4 font-bold">
            CAPTURED MOMENTS
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#FF3B30] mb-6 leading-tight">
            THE WILDLIFE <span className="text-[#003580] font-serif">GALLERY</span>
          </h1>
          <p className="text-[#003580]/80 text-sm md:text-base leading-relaxed font-medium">
            Explore our collection of award-winning shots captured by our guests and professional guides. Witness Ceylon's untamed beauty in high resolution.
          </p>
        </motion.div>

        {/* Categories Horizontal Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 flex justify-start md:justify-center items-center w-full overflow-x-auto scrollbar-hide py-4 gap-3 px-4 md:px-0"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setFilter(category);
                setSelectedImageIndex(null);
              }}
              className={`whitespace-nowrap px-6 py-3 rounded-full text-xs md:text-sm font-bold tracking-wider transition-all duration-300 cursor-pointer ${filter === category
                  ? 'bg-[#FF3B30] text-white shadow-lg shadow-[#FF3B30]/30 border border-transparent'
                  : 'bg-[#003580]/5 text-[#003580]/70 hover:bg-[#003580]/10 hover:text-[#003580] border border-[#003580]/10'
                }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Gallery Grid */}
      <div className="container mx-auto px-6 relative z-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-10 h-10 border-4 border-[#003580]/20 border-t-[#003580] rounded-full animate-spin" />
            <p className="text-[#003580]/80 text-sm font-medium">Loading memories...</p>
          </div>
        ) : filteredImages.length === 0 ? (
          <div className="text-center py-20 bg-[#003580]/5 border border-[#003580]/10 rounded-[2rem] max-w-lg mx-auto">
            <Camera className="w-8 h-8 text-[#003580]/30 mx-auto mb-3" />
            <p className="text-[#003580] font-bold text-sm">No images in this category</p>
            <p className="text-[#003580]/60 text-xs mt-1">Please select another category or check back later.</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  onClick={() => setSelectedImageIndex(index)}
                  className="relative aspect-[4/3] rounded-[2rem] overflow-hidden cursor-pointer group border-transparent bg-white shadow-lg shadow-xl hover:shadow-emerald/5 hover:border-white/20 transition-all"
                >
                  {/* Image Element */}
                  <img
                    src={image.url}
                    alt={image.title}
                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Subtle Gradient Shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Text Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-left translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 text-[#FF3B30] text-[10px] md:text-xs tracking-widest uppercase mb-2 font-bold">
                      <MapPin className="w-3.5 h-3.5" />
                      {image.location}
                    </div>
                    <h3 className="text-white font-bold text-xl md:text-2xl leading-tight">
                      {image.title}
                    </h3>
                    <p className="text-white/60 text-xs md:text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                      {image.description}
                    </p>
                  </div>

                  {/* Top Right Category Tag */}
                  <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-full">
                    <span className="text-white/80 text-[10px] font-semibold tracking-wider uppercase">
                      {image.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Lightbox / Fullscreen Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImageIndex(null)}
            className="fixed inset-0 bg-[#020617]/95 backdrop-blur-xl z-[999] flex items-center justify-center p-4 md:p-10 select-none"
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white border border-white/10 transition-colors z-20 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Lightbox Navigation Buttons */}
            {filteredImages.length > 1 && (
              <>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handlePrev}
                  className="absolute left-4 md:left-8 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white border border-white/10 transition-colors z-20 cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleNext}
                  className="absolute right-4 md:right-8 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white border border-white/10 transition-colors z-20 cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </motion.button>
              </>
            )}

            {/* Content Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center gap-6"
            >
              {/* Main Image */}
              <div className="relative w-full aspect-[16/10] md:max-h-[65vh] overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Description Box */}
              <div className="w-full max-w-3xl text-center text-white px-4">
                <div className="flex items-center justify-center gap-2 text-emerald text-xs md:text-sm tracking-widest uppercase mb-2 font-bold">
                  <MapPin className="w-4 h-4" />
                  {selectedImage.location}
                </div>
                <h3 className="font-serif text-3xl md:text-4xl font-bold mb-3 leading-tight">
                  {selectedImage.title}
                </h3>
                <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
                  {selectedImage.description}
                </p>
                <div className="inline-block mt-4 bg-emerald/10 border border-emerald/20 px-4 py-1.5 rounded-full">
                  <span className="text-emerald text-xs font-bold uppercase tracking-wider">
                    {selectedImage.category}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
