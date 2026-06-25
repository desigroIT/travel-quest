'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { FaTiktok, FaFacebook, FaInstagram } from 'react-icons/fa';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useLanguage } from './LanguageContext';
import { translations } from '@/lib/utils';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState('');
  const { language } = useLanguage();
  const t = translations[language];

  const [footerConfig, setFooterConfig] = useState({
    addressLine1: "No 21/12A, Dewala Road,",
    addressLine2: "Pagoda, Nugegoda,",
    addressLine3: "Sri Lanka.",
    inquiriesEmail: "info@travelquest.com",
    instagramLink: "https://instagram.com",
    facebookLink: "https://facebook.com",
    tiktokLink: "https://tiktok.com",
    whatsappNumber: "+94717922356",
    expeditions: [
      { name: "Pulli Trail", link: "/tours/pulli-trail" },
      { name: "Kanda Trail", link: "/tours/kanda-trail" },
      { name: "Ukmaya Trail", link: "/tours/ukmaya-trail" },
      { name: "Luxury Tours", link: "/tours/luxury-tours" }
    ]
  });

  useEffect(() => {
    const docRef = doc(db, 'footer_settings', 'config');
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setFooterConfig({
          addressLine1: data.addressLine1 ?? "No 21/12A, Dewala Road,",
          addressLine2: data.addressLine2 ?? "Pagoda, Nugegoda,",
          addressLine3: data.addressLine3 ?? "Sri Lanka.",
          inquiriesEmail: data.inquiriesEmail ?? "info@travelquest.com",
          instagramLink: data.instagramLink ?? "https://instagram.com",
          facebookLink: data.facebookLink ?? "https://facebook.com",
          tiktokLink: data.tiktokLink ?? "https://tiktok.com",
          whatsappNumber: data.whatsappNumber ?? "+94717922356",
          expeditions: data.expeditions ?? [
            { name: "Pulli Trail", link: "/tours/pulli-trail" },
            { name: "Kanda Trail", link: "/tours/kanda-trail" },
            { name: "Ukmaya Trail", link: "/tours/ukmaya-trail" },
            { name: "Luxury Tours", link: "/tours/luxury-tours" }
          ]
        });
      }
    }, (err) => {
      console.error("Error listening to footer settings:", err);
    });
    return () => unsubscribe();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
    alert('Thank you for subscribing!');
  };

  if (pathname?.startsWith('/admin-traelquest86')) return null;

  return (
    <footer className="relative bg-[#062b6e] text-white overflow-hidden">
      {/* Newsletter Section */}
      <div className="relative py-24 border-b border-white/10">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">
              {t.newsletter.subtitle}
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              {t.newsletter.title}
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              {t.newsletter.description}
            </p>

            <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
              <div className="flex flex-col md:flex-row gap-3 w-full">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.newsletter.placeholder}
                  required
                  className="w-full md:flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full md:w-auto bg-[#FF3B30] hover:bg-[#e6352b] text-white px-8 py-4 rounded-full font-semibold tracking-wider transition-all duration-300 shadow-lg shadow-[#FF3B30]/30"
                >
                  {t.newsletter.button}
                </motion.button>
              </div>
              <p className="text-white/40 text-xs mt-4">
                *Your privacy is protected. We do not share your data.
              </p>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-24">
            {/* Brand */}
            <div className="lg:w-2/5">
              <div className="flex items-center mb-6">
                <div className="inline-flex bg-white px-5 py-3 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.15)] items-center justify-center">
                  <img src="/images/logo/brand-logo.png" alt="Travel Quest Logo" className="h-12 md:h-14 w-auto object-contain" />
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed max-w-md">
                {t.footer.tagline}
              </p>

              {/* Magnetic Social Icons */}
              <div className="flex space-x-4 mt-8">
                {footerConfig.instagramLink && <MagneticIcon icon={<FaInstagram className="w-5 h-5" />} href={footerConfig.instagramLink} />}
                {footerConfig.facebookLink && <MagneticIcon icon={<FaFacebook className="w-5 h-5" />} href={footerConfig.facebookLink} />}
                {footerConfig.tiktokLink && <MagneticIcon icon={<FaTiktok className="w-5 h-5" />} href={footerConfig.tiktokLink} />}
              </div>
            </div>

            {/* Links Container - Side by side on mobile */}
            <div className="flex flex-row justify-between lg:justify-end lg:w-3/5 gap-8 sm:gap-24">
              {/* Explore Links */}
              <div className="w-1/2 lg:w-auto">
                <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-4">
                  {t.footer.explore}
                </h3>
                <ul className="space-y-3">
                  {['Home', 'Gallery', 'About', 'Tours'].map((item) => (
                    <li key={item}>
                      <Link
                        href={`/${item.toLowerCase()}`}
                        className="text-white/60 hover:text-emerald text-sm transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expeditions */}
              <div className="w-1/2 lg:w-auto">
                <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-4">
                  {t.footer.expeditions}
                </h3>
                <ul className="space-y-3">
                  {footerConfig.expeditions.map((item, index) => (
                    <li key={index}>
                      <Link href={item.link} className="text-white/60 hover:text-emerald text-sm transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-start gap-10">

              {/* Contact Details (Side-by-side on mobile) */}
              <div className="flex flex-row justify-between w-full md:w-auto gap-8 sm:gap-24">
                <div className="w-1/2 md:w-auto">
                  <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-3">
                    {t.footer.headquarters}
                  </h4>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {footerConfig.addressLine1}<br />
                    {footerConfig.addressLine2}<br />
                    {footerConfig.addressLine3}
                  </p>
                </div>
                <div className="w-1/2 md:w-auto">
                  <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-3">
                    {t.footer.inquiries}
                  </h4>
                  <p className="text-white/60 text-sm">{footerConfig.inquiriesEmail}</p>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="w-full md:w-auto mt-4 md:mt-0">
                <Link href={`https://wa.me/${footerConfig.whatsappNumber.replace(/\D/g, '')}`}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full md:w-auto justify-center bg-[#FF3B30] hover:bg-[#e6352b] text-white px-6 py-3 rounded-full text-sm font-semibold tracking-wider transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-[#FF3B30]/30"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.footer.chatWhatsapp}</span>
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Massive Typography Background */}
      <div className="relative py-12 overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <h2 className="font-serif text-[15vw] font-bold leading-none whitespace-nowrap">
            TRAVEL QUEST
          </h2>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-white/40">
            <p>{t.footer.copyright}</p>
            <p>{t.footer.websiteBy}</p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="hover:text-emerald transition-colors">
                {t.footer.privacy}
              </Link>
              <Link href="/terms" className="hover:text-emerald transition-colors">
                {t.footer.terms}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface MagneticIconProps {
  icon: React.ReactNode;
  href: string;
}

function MagneticIcon({ icon, href }: MagneticIconProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-emerald/20 hover:border-emerald/50 transition-colors"
    >
      {icon}
    </motion.a>
  );
}
