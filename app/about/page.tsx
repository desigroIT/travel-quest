'use client';

import { motion } from 'framer-motion';
import { Award, Heart, Camera, Shield } from 'lucide-react';
import BehindTheLens from '@/components/BehindTheLens';

export default function AboutPage() {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Ethical Wildlife Tourism',
      description: 'We prioritize animal welfare and conservation in every expedition',
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: 'Photography Excellence',
      description: 'Expert guidance for capturing award-winning wildlife moments',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safety & Comfort',
      description: 'Premium accommodations and experienced guides ensure your safety',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Unmatched Experience',
      description: "Years of expertise tracking Sri Lanka's rarest wildlife species",
    },
  ];

  return (
    <div className="min-h-screen bg-obsidian pt-32 pb-20">
      {/* Hero */}
      <div className="container mx-auto px-6 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">OUR STORY</p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6">
            WHERE LUXURY MEETS <span className="text-emerald">THE WILD</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed">
            Ceylon Wild Escapes was born from a passion for wildlife photography and a deep love
            for Sri Lanka's untamed wilderness. We don't just show you animals—we immerse you in
            their world.
          </p>
        </motion.div>
      </div>

      {/* Behind The Lens Component */}
      <BehindTheLens />

      {/* Values Section */}
      <div className="container mx-auto px-6 mt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">WHAT WE STAND FOR</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">Our Values</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-emerald/50 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-emerald/20 rounded-2xl flex items-center justify-center text-emerald mb-6">
                {value.icon}
              </div>
              <h3 className="text-white font-bold text-xl mb-3">{value.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
