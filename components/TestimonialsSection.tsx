'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { testimonials } from '@/lib/data';
import { useLanguage } from './LanguageContext';
import { translations } from '@/lib/utils';

export default function TestimonialsSection() {
  const { language } = useLanguage();
  const t = translations[language].testimonials;

  const [config, setConfig] = useState<{ useDefault: boolean; testimonials: any[] }>({
    useDefault: true,
    testimonials: []
  });
  const [loading, setLoading] = useState(true);

  // Subscribe to real-time updates
  useEffect(() => {
    const docRef = doc(db, 'testimonials_settings', 'config');
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setConfig({
            useDefault: data.useDefault ?? true,
            testimonials: data.testimonials ?? []
          });
        } else {
          setConfig({
            useDefault: true,
            testimonials: []
          });
        }
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching testimonials:', err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const activeTestimonials = config.useDefault || config.testimonials.length === 0
    ? testimonials.map(item => ({
        id: item.id,
        name: item.name,
        country: item.country,
        rating: item.rating,
        review: item.text,
        profileImage: ''
      }))
    : config.testimonials;

  // Duplicate the array for seamless looping
  const scrollItems = [...activeTestimonials, ...activeTestimonials];

  return (
    <section className="relative py-32 bg-transparent overflow-hidden">
      {/* Section Header */}
      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">{t.subtitle}</p>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-white">{t.title}</h2>
        </motion.div>
      </div>

      {/* Horizontal Auto-Scroll Track */}
      <div className="relative group">
        {/* Scrolling container */}
        <div
          className="flex testimonial-scroll"
          style={{
            width: 'max-content',
          }}
        >
          {scrollItems.map((testimonial, index) => (
            <div
              key={`${testimonial.id}-${index}`}
              className="flex-shrink-0 w-[380px] mx-3"
            >
              <div className="h-full bg-white shadow-xl border border-white/20 rounded-2xl p-8 hover:-translate-y-1 transition-all duration-500 relative overflow-hidden group/card">
                {/* Decorative quote icon */}
                <Quote className="absolute top-6 right-6 w-10 h-10 text-[#522367]/10 group-hover/card:text-[#522367]/20 transition-colors duration-500" />

                {/* Stars */}
                <div className="flex space-x-1 mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote icon inline */}
                <div className="w-10 h-10 bg-[#522367]/5 rounded-xl flex items-center justify-center mb-5 border border-[#522367]/10">
                  <Quote className="w-5 h-5 text-[#522367]" />
                </div>

                {/* Quote Text */}
                <p className="text-[#522367]/90 text-[15px] leading-relaxed mb-8 italic line-clamp-5">
                  &ldquo;{testimonial.review}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center space-x-4 mt-auto">
                  {testimonial.profileImage ? (
                    <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#522367]/20 shrink-0">
                      <Image
                        src={testimonial.profileImage}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-11 h-11 bg-[#522367]/5 rounded-full flex items-center justify-center border border-[#522367]/20 shrink-0">
                      <span className="text-[#522367] font-bold text-base">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div>
                    <p className="text-[#522367] font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-[#522367]/60 text-xs tracking-wide">{testimonial.country}</p>
                  </div>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#522367]/40 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Black Overlay on Edges (Hidden on mobile) */}
        <div className="absolute inset-y-0 left-0 w-52 bg-gradient-to-r from-[#522367] via-[#522367]/90 to-transparent pointer-events-none z-10 hidden md:block" />
        <div className="absolute inset-y-0 right-0 w-52 bg-gradient-to-l from-[#522367] via-[#522367]/90 to-transparent pointer-events-none z-10 hidden md:block" />
      </div>
    </section>
  );
}
