'use client';

import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

export default function PrintsPage() {
  const prints = [
    {
      id: 1,
      title: 'The Leopard Gaze',
      image: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=800',
      price: 250,
      sizes: ['A3', 'A2', 'A1'],
    },
    {
      id: 2,
      title: 'Elephant Majesty',
      image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=800',
      price: 200,
      sizes: ['A3', 'A2', 'A1'],
    },
    {
      id: 3,
      title: 'Golden Sunrise',
      image: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?q=80&w=800',
      price: 180,
      sizes: ['A3', 'A2'],
    },
    {
      id: 4,
      title: 'The Wild King',
      image: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?q=80&w=800',
      price: 220,
      sizes: ['A3', 'A2', 'A1'],
    },
  ];

  return (
    <div className="min-h-screen bg-obsidian pt-32 pb-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">
            FINE ART COLLECTION
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#FF3B30] mb-6">
            LIMITED EDITION <span className="text-emerald">PRINTS</span>
          </h1>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
            Own a piece of Sri Lanka's wild beauty. Each print is numbered, signed, and printed on
            museum-quality paper.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {prints.map((print, index) => (
            <motion.div
              key={print.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-emerald/50 transition-all duration-300"
            >
              <div className="relative h-[300px] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url(${print.image})` }}
                />
              </div>

              <div className="p-6">
                <h3 className="text-white font-bold text-xl mb-2">{print.title}</h3>
                <p className="text-white/60 text-sm mb-4">
                  Available: {print.sizes.join(', ')}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-emerald font-bold text-2xl">${print.price}</span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-emerald hover:bg-emerald-light text-white p-3 rounded-full transition-colors"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
