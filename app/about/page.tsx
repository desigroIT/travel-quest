'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Eye, Target, Compass, Globe, Briefcase, FileText, Ticket, Hotel, Sparkles,
  Users, CheckCircle2, ChevronRight, ArrowRight, ShieldCheck, Milestone
} from 'lucide-react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import BehindTheLens from '@/components/BehindTheLens';

interface AboutConfig {
  header: string;
  name: string;
  profileImage: string;
  description: string;
  subDescription: string;
  vision?: string;
  mission?: string[];
  services?: { title: string; description: string }[];
  team?: { role: string; description: string; accent?: string }[];
}

const defaultVision = "To be the most trusted travel partner in the region, inspiring people to explore the world and discover themselves through meaningful journeys.";

const defaultMission = [
  "Exceptional experiences blending comfort, adventure, and cultural immersion.",
  "Personalized services tailored to the unique needs of every traveller.",
  "Upholding integrity, reliability, and innovation in all travel solutions.",
  "Promoting sustainable tourism that respects local communities and the environment."
];

const defaultServices = [
  {
    title: 'Inbound Tours',
    description: 'Cultural heritage tours, wildlife safaris, beach holidays, wellness retreats, and adventure travel across Sri Lanka.'
  },
  {
    title: 'Outbound Tours',
    description: 'Curated international holiday packages, guided tours, and customized travel itineraries to destinations worldwide.'
  },
  {
    title: 'Corporate Travel',
    description: 'Seamless business travel management, MICE (meetings, incentives, conferences, and exhibitions) tours.'
  },
  {
    title: 'Visa Consultancy',
    description: 'Expert guidance for embassy communications, visa interview preparation, and end-to-end documentation processes.'
  },
  {
    title: 'Ticketing Services',
    description: 'Hassle-free air, rail, and bus reservations with competitive pricing and optimized routes.'
  },
  {
    title: 'Hotel Bookings',
    description: 'Handpicked accommodation options worldwide tailored to your budget, preference, and travel theme.'
  },
  {
    title: 'Specialized Tours',
    description: 'Custom honeymoon packages, memorable family vacations, coordinated group tours, and sacred pilgrimages.'
  }
];

const defaultTeam = [
  {
    role: 'Directors',
    description: 'Provide strategic leadership and ensure the company’s vision of excellence remains at the heart of all operations.',
    accent: '#E85D04'
  },
  {
    role: 'Visa Consultant',
    description: 'Specialist in embassy communications and visa documentation, guiding clients seamlessly through complex processes.',
    accent: '#2B9348'
  },
  {
    role: 'Tour Executive',
    description: 'Designs and manages customized itineraries, ensuring every single tour is perfectly planned and unforgettable.',
    accent: '#00B4D8'
  }
];

// Curated Unsplash images to represent each service professionally
const serviceImages: { [key: string]: string } = {
  'inbound tours': 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=800',
  'outbound tours': 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800',
  'corporate travel': 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800',
  'visa consultancy': 'https://images.unsplash.com/photo-1530785602389-07594beb8b73?q=80&w=800',
  'ticketing services': 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800',
  'hotel bookings': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800',
  'specialized tours': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800'
};

const serviceIcons: { [key: string]: React.ReactNode } = {
  'inbound tours': <Compass className="w-6 h-6 text-emerald" />,
  'outbound tours': <Globe className="w-6 h-6 text-emerald" />,
  'corporate travel': <Briefcase className="w-6 h-6 text-emerald" />,
  'visa consultancy': <FileText className="w-6 h-6 text-emerald" />,
  'ticketing services': <Ticket className="w-6 h-6 text-emerald" />,
  'hotel bookings': <Hotel className="w-6 h-6 text-emerald" />,
  'specialized tours': <Sparkles className="w-6 h-6 text-emerald" />
};

export default function AboutPage() {
  const [config, setConfig] = useState<AboutConfig>({
    header: 'ABOUT TRAVEL QUEST',
    name: 'Travel Quest Pvt Ltd',
    profileImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800',
    description: '"Founded in 2014, Travel Quest Pvt Ltd has grown into a trusted name in Sri Lanka’s travel and tourism industry. We specialize in both inbound and outbound journeys, creating seamless and memorable experiences for every traveler."',
    subDescription: 'Our foundation rests on trust, reliability, and customer care — values that guide every interaction and ensure our clients feel supported from the first inquiry to the final destination. With over a decade of expertise, we are passionate about showcasing the beauty of Sri Lanka to international visitors while curating enriching adventures abroad for local travelers.',
    vision: defaultVision,
    mission: defaultMission,
    services: defaultServices,
    team: defaultTeam
  });

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'aboutme', 'profile'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setConfig({
          header: data.header ?? 'ABOUT TRAVEL QUEST',
          name: data.name ?? 'Travel Quest Pvt Ltd',
          profileImage: data.profileImage ?? 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800',
          description: data.description ?? '',
          subDescription: data.subDescription ?? '',
          vision: data.vision ?? defaultVision,
          mission: data.mission ?? defaultMission,
          services: data.services ?? defaultServices,
          team: data.team ?? defaultTeam
        });
      }
    });
    return () => unsub();
  }, []);

  const getServiceImage = (title: string) => {
    const key = title.toLowerCase().trim();
    return serviceImages[key] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800';
  };

  const getServiceIcon = (title: string) => {
    const key = title.toLowerCase().trim();
    return serviceIcons[key] || <Sparkles className="w-6 h-6 text-emerald" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 relative overflow-hidden">
      {/* Navbar Background */}
      <div className="absolute top-0 left-0 right-0 h-[100px] bg-[#003580] z-0" />
      {/* Dynamic Glowing Ambient Blobs */}
      <div className="absolute top-[-10%] left-[-20%] w-[60%] aspect-square bg-[#0b57d0] opacity-25 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-[-10%] right-[-20%] w-[60%] aspect-square bg-emerald/10 opacity-30 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Hero Header */}
      <div className="container mx-auto px-6 mb-20 relative text-center pt-36">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#003580]/10 border border-[#003580]/20 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
            <span className="text-[10px] tracking-[0.25em] font-bold text-[#003580]/80 uppercase">Established in 2014</span>
          </div>
          <h1 className="font-serif text-5xl md:text-8xl font-black tracking-tight text-[#FF3B30] leading-[1.1]">
            Curating Journeys <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF3B30] via-[#FF6B6B] to-[#003580]">
              With Trust & Care
            </span>
          </h1>
          <p className="text-[#003580]/90 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto font-bold">
            Founded in 2014, Travel Quest Pvt Ltd has grown into a trusted name in Sri Lanka’s travel and tourism industry. Specializing in both inbound and outbound journeys, we design seamless, memorable, and personalized travel solutions.
          </p>
        </motion.div>
      </div>

      {/* Main Bento Intro Section */}
      <BehindTheLens />

      {/* Vision & Mission Section */}
      <div className="container mx-auto px-6 mt-32 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative bg-[#003580] backdrop-blur-md border border-transparent rounded-[2.5rem] p-10 flex flex-col justify-between group hover:border-emerald/40 hover:shadow-[0_20px_50px_rgba(74,155,127,0.15)] transition-all duration-500 overflow-hidden"
          >
            {/* Soft backdrop glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div>
              <div className="w-16 h-16 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center text-white mb-8 transition-transform group-hover:scale-110 duration-500 shadow-inner">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-4xl font-bold text-white mb-6">Our Vision</h3>
              <p className="text-white/80 text-lg leading-relaxed font-light italic">
                "{config.vision}"
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/15">
              <Link href="/tours" className="inline-flex bg-[#FF3B30] hover:bg-[#e6352b] text-white font-bold tracking-widest text-xs uppercase px-6 py-3 rounded-full transition-all duration-300 items-center gap-2 shadow-lg shadow-[#FF3B30]/30">
                <span>EXPLORE THE WORLD</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative bg-[#003580] backdrop-blur-md border border-transparent rounded-[2.5rem] p-10 group hover:border-emerald/40 hover:shadow-[0_20px_50px_rgba(74,155,127,0.15)] transition-all duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="w-16 h-16 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center text-white mb-8 transition-transform group-hover:scale-110 duration-500 shadow-inner">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-4xl font-bold text-white mb-6">Our Mission</h3>
            <ul className="space-y-4">
              {config.mission?.map((point, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="w-7 h-7 bg-white/20 border border-white/30 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </span>
                  <span className="text-white/80 text-sm md:text-base leading-relaxed font-light">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Services Section */}
      <div className="container mx-auto px-6 mt-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">OUR EXPERTISE</p>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-[#FF3B30]">Our Services</h2>
          <p className="text-[#003580]/80 text-sm md:text-base mt-4 max-w-xl mx-auto font-semibold leading-relaxed">
            We provide a complete range of luxury and budget travel solutions tailored to the unique needs of every traveler.
          </p>
        </motion.div>

        {/* Dynamic & Beautiful Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {config.services?.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="bg-[#003580] backdrop-blur-md border border-transparent rounded-3xl overflow-hidden hover:border-emerald/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-all duration-500 group flex flex-col justify-between"
            >
              <div>
                {/* Image Header with Hover Scale */}
                <div className="relative h-48 w-full overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    style={{ backgroundImage: `url(${getServiceImage(service.title)})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#260C33] via-transparent to-transparent opacity-80" />

                  {/* Floating Number and Icon Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full">
                    <span className="text-[10px] font-mono text-emerald font-bold">{(index + 1).toString().padStart(2, '0')}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald" />
                    <span className="text-[9px] tracking-wider font-bold text-white/80 uppercase">TravelQuest</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald/10 border border-emerald/20 flex items-center justify-center transition-colors group-hover:bg-emerald/20">
                      {getServiceIcon(service.title)}
                    </div>
                    <h3 className="text-white font-bold text-xl leading-tight group-hover:text-emerald transition-colors">{service.title}</h3>
                  </div>
                  <p className="text-white/60 text-sm leading-relaxed font-light">{service.description}</p>
                </div>
              </div>

              {/* Bottom footer bar */}
              <div className="px-8 pb-8 pt-2">
                <div className="border-t border-white/15 pt-4 flex items-center justify-between text-xs text-white/30 font-bold uppercase tracking-wider group-hover:text-emerald transition-colors">
                  <span>Explore Service</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="container mx-auto px-6 mt-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">THE TRAVEL QUEST FAMILY</p>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-[#FF3B30]">Our Team</h2>
          <p className="text-[#003580]/80 text-sm md:text-base mt-4 max-w-xl mx-auto font-semibold leading-relaxed">
            Behind Travel Quest Pvt Ltd is a team of travel professionals combining corporate standards with a personal touch.
          </p>
        </motion.div>

        {/* Elegant team layout without images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {config.team?.map((member, index) => {
            const getRoleIcon = (role: string) => {
              const r = role.toLowerCase();
              if (r.includes('director')) return <Users className="w-6 h-6" />;
              if (r.includes('visa')) return <FileText className="w-6 h-6" />;
              return <Compass className="w-6 h-6" />;
            };

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative bg-[#003580] backdrop-blur-md border border-transparent rounded-[2rem] p-8 flex flex-col justify-between hover:border-emerald/40 hover:shadow-[0_20px_50px_rgba(74,155,127,0.1)] transition-all duration-500 group min-h-[320px] overflow-hidden"
              >
                {/* Glowing subtle color blob matching role accent */}
                <div
                  className="absolute -top-12 -right-12 w-32 h-32 blur-3xl rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: member.accent || '#10b981' }}
                />

                {/* Left accent bar */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-300"
                  style={{ backgroundColor: member.accent || '#10b981' }}
                />

                <div className="space-y-6 pl-2">
                  {/* Top Bar with Icon */}
                  <div className="flex justify-between items-start">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300"
                      style={{
                        borderColor: `${member.accent || '#10b981'}44`,
                        color: member.accent || '#10b981',
                        backgroundColor: `${member.accent || '#10b981'}11`
                      }}
                    >
                      {getRoleIcon(member.role)}
                    </div>
                    <span
                      className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border border-white/15 bg-white/[0.02] text-white/50"
                    >
                      Expertise
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-white font-serif font-bold text-3xl leading-tight group-hover:text-emerald transition-colors">{member.role}</h3>
                    <p className="text-white/70 text-sm leading-relaxed font-light">{member.description}</p>
                  </div>
                </div>

                <div className="pl-2 pt-6 border-t border-white/15 flex items-center justify-between text-[10px] text-white/30 font-bold uppercase tracking-wider">
                  <span>Professional Assistance</span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: member.accent || '#10b981' }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
