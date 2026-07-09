'use client';

import { useState, useEffect, useRef } from 'react';
import { doc, getDoc, setDoc, collection, getDocs, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { tours as defaultInboundTours, outboundTours as defaultOutboundTours } from '@/lib/data';
import { dummyInboundTours } from '@/lib/dummy_inbound_data';
import { dummyOutboundTours } from '@/lib/dummy_outbound_data';
import type { Tour } from '@/types';
import {
  TreePine, Globe, Image as ImageIcon,
  Trash2, Upload, Loader2, Save,
  CheckCircle, AlertCircle, Eye, EyeOff, User, Camera,
  Plus, X, ChevronUp, ChevronDown, Edit, ListCollapse, Sparkles,
  MessageSquare, Star, Clock, Mail, Calendar, Users, Phone,
  BookOpen
} from 'lucide-react';
import Image from 'next/image';

type TourType = 'inbound' | 'outbound';
type ActiveTab = 'inbound' | 'outbound' | 'aboutme' | 'outboundbanner' | 'testimonials' | 'footer' | 'gallery' | 'packages' | 'inbound-packages' | 'outbound-packages' | 'messages' | 'tour-inquiries' | 'blogs';
type ImageTab = 'desktop' | 'mobile';

interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  introduction: string;
  content: {
    type: 'paragraph' | 'heading' | 'quote' | 'list';
    value: string | string[];
  }[];
}

interface BlogConfig {
  useDefault: boolean;
}



interface TourInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  tour: string;
  groupSize: string;
  startDate: string;
  childrenCount: string;
  childrenAges: string;
  specialRequests: string;
  createdAt: string;
  status: 'new' | 'pending' | 'processing' | 'completed';
}

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  readStatus: boolean;
}

interface HeroSettings {
  useDefault: boolean;
  mainHeader: string;
  subHeading: string;
  description: string;
  desktopImages: string[];
  mobileImages: string[];
}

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
  vision: string;
  mission: string[];
  services: { title: string; description: string }[];
  team: { role: string; description: string; accent?: string }[];
}

interface OutboundBannerItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  buttonText: string;
  badgeValue: string;
  badgeLabel: string;
  mainbgImage: string;
  images: string[];
}

interface OutboundBannerConfig {
  enabled: boolean;
  banners: OutboundBannerItem[];
}

const defaultInboundSettings: HeroSettings = {
  useDefault: true,
  mainHeader: 'THE WILDLIFE',
  subHeading: 'OF SRI LANKA',
  description: 'Discover the extraordinary biodiversity of Sri Lanka — a global hotspot with the highest species density in Asia. Experience a land where rare endemic wildlife and protected species thrive in a truly immersive natural setting. Join us for a journey through the untouched wilderness.',
  desktopImages: [
    '/hero/inbound/desktop/image1.jpg',
    '/hero/inbound/desktop/image2.jpg',
    '/hero/inbound/desktop/image3.jpg',
    '/hero/inbound/desktop/image4.png',
  ],
  mobileImages: [
    '/hero/inbound/mobile/image1.jpg',
    '/hero/inbound/mobile/image2.webp',
    '/hero/inbound/mobile/image3.jpg',
    '/hero/inbound/mobile/image4.jpg',
  ]
};

const defaultOutboundSettings: HeroSettings = {
  useDefault: true,
  mainHeader: 'DISCOVER',
  subHeading: 'THE WORLD',
  description: 'Embark on world-class outbound journeys crafted for the discerning traveller. From ancient temples to pristine coastlines, from vibrant cityscapes to remote highlands — we take you beyond the ordinary, to destinations that inspire, refresh and transform.',
  desktopImages: [
    '/hero/outbound/desktop/image1.webp',
    '/hero/outbound/desktop/image2.webp',
    '/hero/outbound/desktop/image3.jpg',
    '/hero/outbound/desktop/image4.webp',
  ],
  mobileImages: [
    '/hero/outbound/mobile/image1.jpg',
    '/hero/outbound/mobile/image2.jpg',
    '/hero/outbound/mobile/image3.webp',
    '/hero/outbound/mobile/image4.webp',
  ]
};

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
  vision: 'To be the most trusted travel partner in the region, inspiring people to explore the world and discover themselves through meaningful journeys.',
  mission: [
    "Exceptional experiences blending comfort, adventure, and cultural immersion.",
    "Personalized services tailored to the unique needs of every traveller.",
    "Upholding integrity, reliability, and innovation in all travel solutions.",
    "Promoting sustainable tourism that respects local communities and the environment."
  ],
  services: [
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
  ],
  team: [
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
  ]
};

const defaultOutboundBannerConfig: OutboundBannerConfig = {
  enabled: true,
  banners: [
    {
      id: 'maldives',
      title: 'Maldives',
      description: 'The Maldives, a tropical paradise in the Indian Ocean, is renowned for its crystal-clear turquoise waters, pristine white-sand beaches, and vibrant coral islands grouped in 26 atolls. With its idyllic overwater villas, luxury resorts, world-class diving, and rich marine life, the Maldives offers an unparalleled destination for relaxation, romance, or adventure.',
      features: ['Crystal Waters', 'Private Islands', 'Marine Life', 'Luxury Resorts'],
      buttonText: 'Explore Maldives Packages',
      mainbgImage: '',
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
      features: ['Iconic Skyline', 'Desert Safaris', 'Luxury Shopping', 'Cultural Heritage'],
      buttonText: 'Explore Dubai Packages',
      mainbgImage: '',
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
      features: ['Modern Marvels', 'Gardens by the Bay', 'Night Safari', 'Street Food'],
      buttonText: 'Explore Singapore Packages',
      mainbgImage: '',
      images: [
        'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=1000&auto=format&fit=crop'
      ],
      badgeValue: 'Top',
      badgeLabel: 'Modern City'
    }
  ]
};

interface TestimonialItem {
  id: string;
  name: string;
  country: string;
  profileImage: string;
  review: string;
  rating: number;
}

interface TestimonialsConfig {
  useDefault: boolean;
  testimonials: TestimonialItem[];
}

const defaultTestimonialsConfig: TestimonialsConfig = {
  useDefault: true,
  testimonials: [
    {
      id: "1",
      name: "Yuhanhui Zang",
      country: "China",
      rating: 5,
      profileImage: "",
      review: "From the luxury glamping arrangements to the thrill of tracking sloth bears, every detail was curated to perfection. Roshan's team are true masters of the wild."
    },
    {
      id: "2",
      name: "Milind Naik",
      country: "India",
      rating: 5,
      profileImage: "",
      review: "The leopard sightings were beyond anything I could have imagined. The guides' knowledge was exceptional, getting us into the perfect position for light and composition without disturbing the animals."
    },
    {
      id: "3",
      name: "Santhosh Anand",
      country: "India",
      rating: 5,
      profileImage: "",
      review: "Ceylon Wild Escapes delivered the most authentic wildlife experience I've had in 15 years of travel. Nothing just pure, unadulterated nature. Truly a photographer's dream."
    },
    {
      id: "4",
      name: "Roy Rebeira",
      country: "UK",
      rating: 5,
      profileImage: "",
      review: "Their ethical approach to wildlife tourism sets a new standard for the industry. It was refreshing to see a team so dedicated to preservation while providing a luxury experience."
    },
    {
      id: "5",
      name: "Sarah Chen",
      country: "USA",
      rating: 5,
      profileImage: "",
      review: "An unforgettable journey into Sri Lanka's wild heart. The attention to detail, from accommodations to daily itineraries, was impeccable. This isn't just a tour—it's a transformation."
    },
    {
      id: "6",
      name: "James Patterson",
      country: "Australia",
      rating: 5,
      profileImage: "",
      review: "The bird diversity was astounding. Our guide could identify every species by call alone. This is the level of expertise that makes Ceylon Wild Escapes stand above the rest."
    }
  ]
};

interface FooterConfig {
  addressLine1: string;
  addressLine2: string;
  addressLine3: string;
  inquiriesEmail: string;
  instagramLink: string;
  facebookLink: string;
  tiktokLink: string;
  whatsappNumber: string;
  expeditions: {
    name: string;
    link: string;
  }[];
}

const defaultFooterConfig: FooterConfig = {
  addressLine1: "No 21/12A, Dewala Road,",
  addressLine2: "Pagoda, Nugegoda,",
  addressLine3: "Sri Lanka.",
  inquiriesEmail: "info@travelquest.lk",
  instagramLink: "https://instagram.com",
  facebookLink: "https://www.facebook.com/share/1GbgZVfEww/",
  tiktokLink: "https://tiktok.com",
  whatsappNumber: "+94777150250",
  expeditions: [
    { name: "Pulli Trail", link: "/tours/pulli-trail" },
    { name: "Kanda Trail", link: "/tours/kanda-trail" },
    { name: "Ukmaya Trail", link: "/tours/ukmaya-trail" },
    { name: "Luxury Tours", link: "/tours/luxury-tours" }
  ]
};

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  location: string;
  category: string;
  description: string;
}

export interface GalleryConfig {
  useDefault: boolean;
  images: GalleryItem[];
  categories?: string[];
}

const defaultGalleryConfig: GalleryConfig = {
  useDefault: true,
  categories: ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari'],
  images: [
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=1200",
      title: "Sri Lankan Leopard",
      description: "A majestic leopard tracking prey through the dry-zone scrublands of Yala National Park.",
      category: "Wild Animals",
      location: "Yala National Park"
    },
    {
      id: "2",
      url: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=1200",
      title: "Elephant Gathering",
      description: "A large herd of Asian elephants gathered near the ancient reservoir in Minneriya.",
      category: "Wild Animals",
      location: "Minneriya National Park"
    },
    {
      id: "3",
      url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
      title: "Mirissa Golden Coast",
      description: "Pristine sandy beach bordered by leaning coconut trees and brilliant azure waters.",
      category: "Beaches",
      location: "Mirissa"
    },
    {
      id: "4",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
      title: "Nilaveli Beach Tranquility",
      description: "Quiet morning shoreline on the east coast, perfect for relaxation and sunbathing.",
      category: "Beaches",
      location: "Trincomalee"
    },
    {
      id: "5",
      url: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1200",
      title: "Diyaluma Falls Peak",
      description: "Breathtaking views from the top of the second-highest waterfall in Sri Lanka.",
      category: "Waterfalls",
      location: "Koslanda"
    },
    {
      id: "6",
      url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200",
      title: "Ravana Falls Ella",
      description: "Water cascading down rock face surrounded by dense mountain forest.",
      category: "Waterfalls",
      location: "Ella"
    },
    {
      id: "7",
      url: "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?q=80&w=1200",
      title: "Yala Jeep Safari",
      description: "An early morning drive in a custom 4WD jeep searching for big cats and bears.",
      category: "Safari",
      location: "Yala National Park"
    },
    {
      id: "8",
      url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1200",
      title: "Wilpattu Safari Camp",
      description: "Exploring the dense forest tracks and natural lakes of Sri Lanka's largest national park.",
      category: "Safari",
      location: "Wilpattu National Park"
    }
  ]
};

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const [selectedMenu, setSelectedMenu] = useState<ActiveTab>('inbound');

  // Messages State
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  useEffect(() => {
    if (selectedMenu === 'messages') {
      fetchMessages();
    }
  }, [selectedMenu]);

  const fetchMessages = async () => {
    setLoadingMessages(true);
    try {
      const msgsRef = collection(db, 'clientData', 'contact_form', 'messages');
      const snapshot = await getDocs(msgsRef);
      const msgsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ContactMessage[];

      // Sort by newest first
      msgsData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setMessages(msgsData);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoadingMessages(false);
    }
  };


  // Tour Inquiries State
  const [tourInquiries, setTourInquiries] = useState<TourInquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<string>('all');

  useEffect(() => {
    if (selectedMenu === 'tour-inquiries') {
      fetchTourInquiries();
    }
  }, [selectedMenu]);

  const fetchTourInquiries = async () => {
    setLoadingInquiries(true);
    try {
      const inqRef = collection(db, 'clientData', 'tour_inquiries', 'submissions');
      const snapshot = await getDocs(inqRef);
      const inqData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as TourInquiry[];

      inqData.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setTourInquiries(inqData);
    } catch (error) {
      console.error('Error fetching tour inquiries:', error);
    } finally {
      setLoadingInquiries(false);
    }
  };

  const updateInquiryStatus = async (inquiryId: string, newStatus: 'new' | 'pending' | 'processing' | 'completed') => {
    try {
      const inqRef = doc(db, 'clientData', 'tour_inquiries', 'submissions', inquiryId);
      await setDoc(inqRef, { status: newStatus }, { merge: true });
      setTourInquiries(tourInquiries.map(inq =>
        inq.id === inquiryId ? { ...inq, status: newStatus } : inq
      ));
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status.');
    }
  };

  const toggleReadStatus = async (messageId: string, currentStatus: boolean) => {
    try {
      const msgRef = doc(db, 'clientData', 'contact_form', 'messages', messageId);
      await setDoc(msgRef, { readStatus: !currentStatus }, { merge: true });
      // Update local state
      setMessages(messages.map(msg =>
        msg.id === messageId ? { ...msg, readStatus: !currentStatus } : msg
      ));
    } catch (error) {
      console.error('Error updating read status:', error);
      alert('Failed to update status.');
    }
  };

  const [imageTab, setImageTab] = useState<ImageTab>('desktop');
  const [defaultHero, setDefaultHero] = useState<TourType>('inbound');

  // Form states
  const [settings, setSettings] = useState<HeroSettings>(defaultInboundSettings);
  const [aboutMeSettings, setAboutMeSettings] = useState<AboutMeSettings>(defaultAboutMeSettings);
  const [outboundBannerConfig, setOutboundBannerConfig] = useState<OutboundBannerConfig>(defaultOutboundBannerConfig);
  const [testimonialsConfig, setTestimonialsConfig] = useState<TestimonialsConfig>(defaultTestimonialsConfig);
  const [footerConfig, setFooterConfig] = useState<FooterConfig>(defaultFooterConfig);
  const [galleryConfig, setGalleryConfig] = useState<GalleryConfig>(defaultGalleryConfig);
  const [newCategoryInput, setNewCategoryInput] = useState('');

  // Popup/Modal States for Outbound Banner
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [bannerEditItem, setBannerEditItem] = useState<OutboundBannerItem | null>(null);
  const [newSubItem, setNewSubItem] = useState('');
  const [bannerUploadTarget, setBannerUploadTarget] = useState<'main' | 'card1' | 'card2' | null>(null);

  // Popup/Modal States for Testimonials
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false);
  const [testimonialEditItem, setTestimonialEditItem] = useState<TestimonialItem | null>(null);

  // Popup/Modal States for Gallery
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [galleryEditItem, setGalleryEditItem] = useState<GalleryItem | null>(null);

  // Blog Management States
  const [blogConfig, setBlogConfig] = useState<BlogConfig>({ useDefault: true });
  const [blogArticles, setBlogArticles] = useState<BlogArticle[]>([]);
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [blogEditItem, setBlogEditItem] = useState<BlogArticle | null>(null);
  const blogFileInputRef = useRef<HTMLInputElement>(null);
  const authorAvatarFileInputRef = useRef<HTMLInputElement>(null);

  // Packages management states
  const [packagesList, setPackagesList] = useState<Tour[]>([]);
  const [activePackageType, setActivePackageType] = useState<TourType>('inbound');
  const [editingPackage, setEditingPackage] = useState<Tour | null>(null);
  const [activeFormTab, setActiveFormTab] = useState<'basic' | 'overview' | 'itinerary' | 'wildlife'>('basic');
  const [savingPackage, setSavingPackage] = useState(false);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [logoUploading, setLogoUploading] = useState<'logo1' | 'logo2' | 'logo3' | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const bannerFileInputRef = useRef<HTMLInputElement>(null);
  const testimonialFileInputRef = useRef<HTMLInputElement>(null);
  const galleryFileInputRef = useRef<HTMLInputElement>(null);

  // Authentication checking and handling
  useEffect(() => {
    const authState = localStorage.getItem('admin_authenticated');
    if (authState === 'true') {
      setIsAuthenticated(true);
    }
    setAuthLoading(false);
  }, []);

  // Fetch global default hero setting
  useEffect(() => {
    async function loadGlobalSettings() {
      try {
        const docSnap = await getDoc(doc(db, 'hero_settings', 'global'));
        if (docSnap.exists()) {
          setDefaultHero((docSnap.data().defaultType as TourType) || 'inbound');
        }
      } catch (err) {
        console.error('Error fetching global settings:', err);
      }
    }
    loadGlobalSettings();
  }, []);

  const hashPassword = async (password: string) => {
    const msgBuffer = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    try {
      const credRef = doc(db, 'adminUser', 'credentials');
      let docSnap = await getDoc(credRef);

      if (!docSnap.exists()) {
        const initialHash = await hashPassword('TravelQuest1998@');
        await setDoc(credRef, {
          username: 'admin@travelquest56.com',
          password: initialHash
        });
        docSnap = await getDoc(credRef);
      }

      const data = docSnap.data();
      const hashedInputPassword = await hashPassword(password);
      let isPasswordValid = false;

      if (data) {
        if (data.password === password) {
          // Upgrade plain text password to hashed
          isPasswordValid = true;
          await setDoc(credRef, { username: data.username, password: hashedInputPassword }, { merge: true });
        } else if (data.password === hashedInputPassword) {
          isPasswordValid = true;
        }
      }

      if (data && data.username === username && isPasswordValid) {
        if (isChangingPassword) {
          if (newPassword !== confirmNewPassword) {
            setAuthError('New passwords do not match.');
            return;
          }
          if (newPassword.length < 6) {
            setAuthError('New password must be at least 6 characters.');
            return;
          }
          const hashedNewPassword = await hashPassword(newPassword);
          await setDoc(credRef, { username: data.username, password: hashedNewPassword });
          setAuthSuccess('Password changed successfully! Please login with your new password.');
          setIsChangingPassword(false);
          setPassword('');
          setNewPassword('');
          setConfirmNewPassword('');
        } else {
          localStorage.setItem('admin_authenticated', 'true');
          setIsAuthenticated(true);
        }
      } else {
        setAuthError('Invalid username or password.');
      }
    } catch (error) {
      console.error('Login error:', error);
      setAuthError('An error occurred during authentication.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated');
    setIsAuthenticated(false);
  };

  // Auto-logout after 1 hour of inactivity
  useEffect(() => {
    if (!isAuthenticated) return;

    let timeoutId: NodeJS.Timeout;

    const resetTimer = () => {
      clearTimeout(timeoutId);
      // 1 hour = 3600000 ms
      timeoutId = setTimeout(() => {
        handleLogout();
        alert('You have been logged out due to inactivity.');
      }, 3600000);
    };

    // Initialize timer
    resetTimer();

    // Events that indicate user activity
    const events = ['mousemove', 'mousedown', 'keypress', 'scroll', 'touchstart'];

    events.forEach(event => {
      window.addEventListener(event, resetTimer);
    });

    return () => {
      clearTimeout(timeoutId);
      events.forEach(event => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [isAuthenticated]);

  // Fetch settings from Firebase
  useEffect(() => {
    async function loadSettings() {
      setLoading(true);
      try {
        if (selectedMenu === 'aboutme') {
          const docRef = doc(db, 'aboutme', 'profile');
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setAboutMeSettings({
              ...defaultAboutMeSettings,
              ...docSnap.data()
            });
          } else {
            setAboutMeSettings(defaultAboutMeSettings);
          }
        } else if (selectedMenu === 'outboundbanner') {
          const docRef = doc(db, 'outbound_banner_settings', 'config');
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setOutboundBannerConfig(docSnap.data() as OutboundBannerConfig);
          } else {
            setOutboundBannerConfig(defaultOutboundBannerConfig);
          }
        } else if (selectedMenu === 'testimonials') {
          const docRef = doc(db, 'testimonials_settings', 'config');
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setTestimonialsConfig(docSnap.data() as TestimonialsConfig);
          } else {
            setTestimonialsConfig(defaultTestimonialsConfig);
          }
        } else if (selectedMenu === 'footer') {
          const docRef = doc(db, 'footer_settings', 'config');
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setFooterConfig(docSnap.data() as FooterConfig);
          } else {
            setFooterConfig(defaultFooterConfig);
          }
        } else if (selectedMenu === 'gallery') {
          const docRef = doc(db, 'gallery_settings', 'config');
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data() as GalleryConfig;
            setGalleryConfig({
              useDefault: data.useDefault ?? true,
              images: data.images ?? [],
              categories: data.categories ?? ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari']
            });
          } else {
            setGalleryConfig(defaultGalleryConfig);
          }
        } else if (selectedMenu === 'packages') {
          const toursRef = collection(db, 'packages', activePackageType, 'tours');
          const docSnap = await getDocs(toursRef);
          const list: Tour[] = [];
          docSnap.forEach((doc) => {
            list.push({ id: doc.id, ...doc.data() } as Tour);
          });
          list.sort((a, b) => a.title.localeCompare(b.title));
          setPackagesList(list);

        } else if (selectedMenu === 'blogs') {
          const docRef = doc(db, 'blog_settings', 'config');
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setBlogConfig(docSnap.data() as BlogConfig);
          } else {
            setBlogConfig({ useDefault: true });
          }

          const blogsRef = collection(db, 'blogs');
          const snapshot = await getDocs(blogsRef);
          const list: BlogArticle[] = [];
          snapshot.forEach((doc) => {
            list.push({ id: doc.id, ...doc.data() } as BlogArticle);
          });
          list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
          setBlogArticles(list);
        } else {
          const docRef = doc(db, 'hero_settings', selectedMenu);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const data = docSnap.data() as HeroSettings;
            if (data.useDefault === undefined) {
              data.useDefault = true;
            }
            setSettings(data);
          } else {
            setSettings(selectedMenu === 'inbound' ? defaultInboundSettings : defaultOutboundSettings);
          }
        }
      } catch (err: any) {
        console.error('Error fetching settings:', err);
        showFeedback('error', 'Failed to load settings from database.');
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, [selectedMenu, activePackageType]);

  const showFeedback = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  // Handle saving to Firestore
  const handleSave = async () => {
    setSaving(true);
    try {
      if (selectedMenu === 'aboutme') {
        const docRef = doc(db, 'aboutme', 'profile');
        await setDoc(docRef, aboutMeSettings);
      } else if (selectedMenu === 'outboundbanner') {
        const docRef = doc(db, 'outbound_banner_settings', 'config');
        await setDoc(docRef, outboundBannerConfig);
      } else if (selectedMenu === 'testimonials') {
        const docRef = doc(db, 'testimonials_settings', 'config');
        await setDoc(docRef, testimonialsConfig);
      } else if (selectedMenu === 'footer') {
        const docRef = doc(db, 'footer_settings', 'config');
        await setDoc(docRef, footerConfig);
      } else if (selectedMenu === 'gallery') {
        const docRef = doc(db, 'gallery_settings', 'config');
        await setDoc(docRef, galleryConfig);
      } else if (selectedMenu === 'blogs') {
        const docRef = doc(db, 'blog_settings', 'config');
        await setDoc(docRef, blogConfig);
      } else if (selectedMenu === 'packages') {
        // Packages are saved individually via their own handlers; global Save button not applicable here
        showFeedback('success', 'Use the dedicated package save buttons to save changes.');
        setSaving(false);
        return;
      } else {
        const docRef = doc(db, 'hero_settings', selectedMenu);
        await setDoc(docRef, settings);
      }
      showFeedback('success', `${selectedMenu === 'aboutme' ? 'About Me' : selectedMenu === 'outboundbanner' ? 'Outbound Banner' : selectedMenu === 'testimonials' ? 'Client Testimonials' : selectedMenu === 'footer' ? 'Footer' : selectedMenu === 'gallery' ? 'Gallery' : selectedMenu.toUpperCase()} settings updated successfully!`);
    } catch (err: any) {
      console.error('Error saving settings:', err);
      showFeedback('error', 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  // Helper to upload image to Cloudinary and return URL
  const uploadImageFile = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Upload server error');
    }
    return data.url;
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: 'logo1' | 'logo2' | 'logo3') => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    setLogoUploading(target);
    try {
      const url = await uploadImageFile(file);
      setAboutMeSettings((prev) => {
        if (target === 'logo1') return { ...prev, logo1Url: url };
        if (target === 'logo2') return { ...prev, logo2Url: url };
        return { ...prev, logo3Url: url };
      });
      showFeedback('success', 'Logo uploaded successfully!');
    } catch (err) {
      console.error(err);
      showFeedback('error', 'Failed to upload logo.');
    } finally {
      setLogoUploading(null);
    }
  };

  // Handle uploading cover image for editing package
  const handlePackageCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !editingPackage) return;
    setUploading(true);
    try {
      const url = await uploadImageFile(files[0]);
      setEditingPackage({ ...editingPackage, image: url });
      showFeedback('success', 'Cover image uploaded successfully!');
    } catch (err) {
      console.error(err);
      showFeedback('error', 'Failed to upload cover image.');
    } finally {
      setUploading(false);
    }
  };

  // Handle uploading cover image for editing blog
  const handleBlogCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !blogEditItem) return;
    setUploading(true);
    try {
      const url = await uploadImageFile(files[0]);
      setBlogEditItem({ ...blogEditItem, image: url });
      showFeedback('success', 'Blog cover image uploaded successfully!');
    } catch (err) {
      console.error(err);
      showFeedback('error', 'Failed to upload blog cover image.');
    } finally {
      setUploading(false);
    }
  };

  // Handle uploading avatar for blog author
  const handleBlogAuthorAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !blogEditItem) return;
    setUploading(true);
    try {
      const url = await uploadImageFile(files[0]);
      setBlogEditItem({
        ...blogEditItem,
        author: {
          ...blogEditItem.author,
          avatar: url
        }
      });
      showFeedback('success', 'Author avatar uploaded successfully!');
    } catch (err) {
      console.error(err);
      showFeedback('error', 'Failed to upload author avatar.');
    } finally {
      setUploading(false);
    }
  };

  // Handle uploading image for an itinerary part
  const handleItineraryPartUpload = async (e: React.ChangeEvent<HTMLInputElement>, partIndex: number) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !editingPackage || !editingPackage.itinerary) return;
    setUploading(true);
    try {
      const url = await uploadImageFile(files[0]);
      const newItinerary = [...editingPackage.itinerary];
      newItinerary[partIndex] = { ...newItinerary[partIndex], image: url };
      setEditingPackage({ ...editingPackage, itinerary: newItinerary });
      showFeedback('success', 'Itinerary part image uploaded successfully!');
    } catch (err) {
      console.error(err);
      showFeedback('error', 'Failed to upload itinerary image.');
    } finally {
      setUploading(false);
    }
  };

  // Handle uploading image for a wildlife sight
  const handleWildlifeImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, itemIndex: number) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !editingPackage || !editingPackage.wildlife) return;
    setUploading(true);
    try {
      const url = await uploadImageFile(files[0]);
      const newWildlife = [...editingPackage.wildlife];
      newWildlife[itemIndex] = { ...newWildlife[itemIndex], image: url };
      setEditingPackage({ ...editingPackage, wildlife: newWildlife });
      showFeedback('success', 'Wildlife image uploaded successfully!');
    } catch (err) {
      console.error(err);
      showFeedback('error', 'Failed to upload wildlife image.');
    } finally {
      setUploading(false);
    }
  };

  // Seed default packages
  const handleSeedPackages = async () => {
    setLoading(true);
    try {
      // 1. Seed Inbound Tours
      const allInbound = [...defaultInboundTours, ...dummyInboundTours];
      for (const tour of allInbound) {
        const docRef = doc(db, 'packages', 'inbound', 'tours', tour.id);
        await setDoc(docRef, { ...tour, useDefault: true });
      }
      // 2. Seed Outbound Tours
      const allOutbound = [...defaultOutboundTours, ...dummyOutboundTours];
      for (const tour of allOutbound) {
        const docRef = doc(db, 'packages', 'outbound', 'tours', tour.id);
        await setDoc(docRef, { ...tour, useDefault: true });
      }
      showFeedback('success', 'Default packages seeded successfully!');

      // Reload current list
      const toursRef = collection(db, 'packages', activePackageType, 'tours');
      const docSnap = await getDocs(toursRef);
      const list: Tour[] = [];
      docSnap.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() } as Tour);
      });
      list.sort((a, b) => a.title.localeCompare(b.title));
      setPackagesList(list);
    } catch (err: any) {
      console.error('Error seeding packages:', err);
      showFeedback('error', 'Failed to seed default packages.');
    } finally {
      setLoading(false);
    }
  };

  // Save dynamic package
  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPackage || !editingPackage.id) {
      showFeedback('error', 'Package Slug / ID is required.');
      return;
    }
    setSavingPackage(true);
    try {
      const docRef = doc(db, 'packages', activePackageType, 'tours', editingPackage.id);
      await setDoc(docRef, editingPackage);
      showFeedback('success', `Package "${editingPackage.title}" saved successfully!`);

      // Reset editing states and reload
      setEditingPackage(null);

      const toursRef = collection(db, 'packages', activePackageType, 'tours');
      const docSnap = await getDocs(toursRef);
      const list: Tour[] = [];
      docSnap.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() } as Tour);
      });
      list.sort((a, b) => a.title.localeCompare(b.title));
      setPackagesList(list);
    } catch (err: any) {
      console.error('Error saving package:', err);
      showFeedback('error', 'Failed to save package details.');
    } finally {
      setSavingPackage(false);
    }
  };

  // Delete package
  const handleDeletePackage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this package?')) return;
    setLoading(true);
    try {
      const docRef = doc(db, 'packages', activePackageType, 'tours', id);
      await deleteDoc(docRef);
      showFeedback('success', 'Package deleted successfully.');

      // Reload current list
      const toursRef = collection(db, 'packages', activePackageType, 'tours');
      const docSnap = await getDocs(toursRef);
      const list: Tour[] = [];
      docSnap.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() } as Tour);
      });
      list.sort((a, b) => a.title.localeCompare(b.title));
      setPackagesList(list);
    } catch (err: any) {
      console.error('Error deleting package:', err);
      showFeedback('error', 'Failed to delete package.');
    } finally {
      setLoading(false);
    }
  };

  // Save dynamic blog article
  const handleSaveBlogArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogEditItem || !blogEditItem.id) {
      showFeedback('error', 'Blog Article Slug / ID is required.');
      return;
    }
    setLoading(true);
    try {
      const docRef = doc(db, 'blogs', blogEditItem.id);
      await setDoc(docRef, blogEditItem);
      showFeedback('success', `Blog article "${blogEditItem.title}" saved successfully!`);
      setIsBlogModalOpen(false);
      setBlogEditItem(null);

      // Reload
      const blogsRef = collection(db, 'blogs');
      const snapshot = await getDocs(blogsRef);
      const list: BlogArticle[] = [];
      snapshot.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() } as BlogArticle);
      });
      list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setBlogArticles(list);
    } catch (err: any) {
      console.error('Error saving blog article:', err);
      showFeedback('error', 'Failed to save blog article.');
    } finally {
      setLoading(false);
    }
  };

  // Delete blog article
  const handleDeleteBlogArticle = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog article?')) return;
    setLoading(true);
    try {
      const docRef = doc(db, 'blogs', id);
      await deleteDoc(docRef);
      showFeedback('success', 'Blog article deleted successfully.');

      // Reload
      const blogsRef = collection(db, 'blogs');
      const snapshot = await getDocs(blogsRef);
      const list: BlogArticle[] = [];
      snapshot.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() } as BlogArticle);
      });
      list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setBlogArticles(list);
    } catch (err: any) {
      console.error('Error deleting blog article:', err);
      showFeedback('error', 'Failed to delete blog article.');
    } finally {
      setLoading(false);
    }
  };

  // Handle uploading images to Cloudinary
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const isAboutMe = selectedMenu === 'aboutme';

    if (!isAboutMe) {
      const currentImages = imageTab === 'desktop' ? settings.desktopImages : settings.mobileImages;
      if (currentImages.length >= 10) {
        showFeedback('error', 'You can upload a maximum of 10 images.');
        return;
      }
    }

    const file = files[0];
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error('Upload server error');
      }

      const data = await res.json();
      const uploadedUrl = data.url;

      if (isAboutMe) {
        setAboutMeSettings((prev) => ({ ...prev, profileImage: uploadedUrl }));
      } else {
        setSettings((prev) => {
          if (imageTab === 'desktop') {
            return { ...prev, desktopImages: [...prev.desktopImages, uploadedUrl] };
          } else {
            return { ...prev, mobileImages: [...prev.mobileImages, uploadedUrl] };
          }
        });
      }

      showFeedback('success', 'Image uploaded successfully!');
    } catch (err: any) {
      console.error('Upload error:', err);
      showFeedback('error', 'Failed to upload image to Cloudinary.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Handle uploading images specifically for the Outbound Banner modal
  const handleBannerImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !bannerUploadTarget || !bannerEditItem) return;

    const file = files[0];
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error('Upload server error');
      }

      const data = await res.json();
      const uploadedUrl = data.url;

      setBannerEditItem((prev) => {
        if (!prev) return null;
        if (bannerUploadTarget === 'main') {
          return { ...prev, mainbgImage: uploadedUrl };
        } else if (bannerUploadTarget === 'card1') {
          const newImages = [...prev.images];
          newImages[0] = uploadedUrl;
          return { ...prev, images: newImages };
        } else if (bannerUploadTarget === 'card2') {
          const newImages = [...prev.images];
          newImages[1] = uploadedUrl;
          return { ...prev, images: newImages };
        }
        return prev;
      });

      showFeedback('success', 'Banner image uploaded successfully!');
    } catch (err: any) {
      console.error('Banner upload error:', err);
      showFeedback('error', 'Failed to upload banner image to Cloudinary.');
    } finally {
      setUploading(false);
      setBannerUploadTarget(null);
      if (bannerFileInputRef.current) bannerFileInputRef.current.value = '';
    }
  };

  // Handle uploading testimonial profile images
  const handleTestimonialImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !testimonialEditItem) return;

    const file = files[0];
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error('Upload server error');
      }

      const data = await res.json();
      const uploadedUrl = data.url;

      setTestimonialEditItem((prev) => {
        if (!prev) return null;
        return { ...prev, profileImage: uploadedUrl };
      });

      showFeedback('success', 'Profile image uploaded successfully!');
    } catch (err: any) {
      console.error('Testimonial upload error:', err);
      showFeedback('error', 'Failed to upload profile image to Cloudinary.');
    } finally {
      setUploading(false);
      if (testimonialFileInputRef.current) testimonialFileInputRef.current.value = '';
    }
  };

  // Handle uploading gallery images
  const handleGalleryImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !galleryEditItem) return;

    const file = files[0];
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error('Upload server error');
      }

      const data = await res.json();
      const uploadedUrl = data.url;

      setGalleryEditItem((prev) => {
        if (!prev) return null;
        return { ...prev, url: uploadedUrl };
      });

      showFeedback('success', 'Gallery image uploaded successfully!');
    } catch (err: any) {
      console.error('Gallery upload error:', err);
      showFeedback('error', 'Failed to upload image to Cloudinary.');
    } finally {
      setUploading(false);
      if (galleryFileInputRef.current) galleryFileInputRef.current.value = '';
    }
  };

  // Delete an image from list
  const handleDeleteImage = (indexToDelete: number) => {
    setSettings((prev) => {
      if (imageTab === 'desktop') {
        const filtered = prev.desktopImages.filter((_, idx) => idx !== indexToDelete);
        return { ...prev, desktopImages: filtered };
      } else {
        const filtered = prev.mobileImages.filter((_, idx) => idx !== indexToDelete);
        return { ...prev, mobileImages: filtered };
      }
    });
    showFeedback('success', 'Image removed from list (Save to apply changes).');
  };

  const activeImages = imageTab === 'desktop' ? settings.desktopImages : settings.mobileImages;

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center gap-4 text-white">
        <Loader2 className="w-8 h-8 animate-spin text-[#4A9B7F]" />
        <span className="text-white/60 text-sm font-semibold">Checking session...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4 text-white relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0b57d0]/15 blur-[100px] rounded-full" />

        <div className="w-full max-w-md bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.37)] rounded-3xl p-8 md:p-10 relative z-10">
          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-white mb-2 leading-tight">
              Welcome To Travel Quest Admin panel
            </h1>
            <p className="text-white/60 text-sm">
              please Login
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {authError && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 animate-pulse">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">{authError}</span>
              </div>
            )}
            {authSuccess && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald/10 border border-emerald/30 text-emerald-light">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">{authSuccess}</span>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-white/70 text-xs font-semibold uppercase tracking-wider block">
                Username / Email
              </label>
              <input
                type="email"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@travelquest56.com"
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#4A9B7F]/50 transition-all text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-white/70 text-xs font-semibold uppercase tracking-wider block">
                {isChangingPassword ? 'Current Password' : 'Password'}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 pr-10 text-white placeholder-white/20 focus:outline-none focus:border-[#4A9B7F]/50 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {isChangingPassword && (
              <>
                <div className="space-y-2">
                  <label className="text-white/70 text-xs font-semibold uppercase tracking-wider block">
                    New Password
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#4A9B7F]/50 transition-all text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white/70 text-xs font-semibold uppercase tracking-wider block">
                    Confirm New Password
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#4A9B7F]/50 transition-all text-sm"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full bg-[#4A9B7F] hover:bg-[#3A7A63] text-white font-bold text-sm uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-[#4A9B7F]/20 transition-all flex items-center justify-center gap-2 mt-4"
            >
              {isChangingPassword ? 'Update Password' : 'Sign In'}
            </button>

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={() => {
                  setIsChangingPassword(!isChangingPassword);
                  setAuthError('');
                  setAuthSuccess('');
                  setNewPassword('');
                  setConfirmNewPassword('');
                }}
                className="text-white/50 hover:text-white text-xs underline transition-colors"
              >
                {isChangingPassword ? 'Cancel Password Change' : 'Change Password?'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617]/95 pt-12 pb-16 relative z-10 text-white w-full">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full">

        {/* Top Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-6 mb-10 gap-4">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-tight">
              Welcome Admin
            </h1>
            <p className="text-white/60 text-sm mt-1">
              Customize the Travel Quest Hero layouts and media assets
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleSave}
              disabled={saving || loading}
              className="flex items-center gap-2 bg-[#4A9B7F] hover:bg-[#3A7A63] text-white font-bold text-sm uppercase tracking-wider px-6 py-3 rounded-full shadow-lg shadow-[#4A9B7F]/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Changes
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-sm uppercase tracking-wider px-6 py-3 rounded-full shadow-lg shadow-red-600/20 transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Feedback Message */}
        {message && (
          <div className={`flex items-center gap-3 p-4 rounded-xl mb-6 backdrop-blur-md border ${message.type === 'success'
            ? 'bg-emerald/10 border-emerald/30 text-emerald-light'
            : 'bg-red-500/10 border-red-500/30 text-red-400'
            }`}>
            {message.type === 'success' ? <CheckCircle className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
            <span className="text-sm font-medium">{message.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Left Menu / Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-2">
            <h3 className="text-white/40 text-xs font-bold tracking-widest uppercase px-4 mb-2">
              Hero Sections
            </h3>

            <button
              onClick={() => setSelectedMenu('inbound')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'inbound'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <TreePine className="w-4 h-4" />
              Inbound
            </button>
            <button
              onClick={() => setSelectedMenu('outbound')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'outbound'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <Globe className="w-4 h-4" />
              Outbound Tours
            </button>


            <h3 className="text-white/40 text-xs font-bold tracking-widest uppercase px-4 mt-6 mb-2">
              Website Content
            </h3>

            <button
              onClick={() => setSelectedMenu('aboutme')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'aboutme'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <User className="w-4 h-4" />
              About Me
            </button>

            <button
              onClick={() => setSelectedMenu('outboundbanner')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'outboundbanner'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <ListCollapse className="w-4 h-4" />
              Outbound Banner
            </button>

            <button
              onClick={() => setSelectedMenu('testimonials')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'testimonials'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <MessageSquare className="w-4 h-4" />
              Client Testimonials
            </button>

            <button
              onClick={() => setSelectedMenu('footer')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'footer'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <Globe className="w-4 h-4" />
              Footer Settings
            </button>

            <button
              onClick={() => setSelectedMenu('gallery')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'gallery'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <ImageIcon className="w-4 h-4" />
              Gallery Settings
            </button>

            <button
              onClick={() => setSelectedMenu('packages')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'packages'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <TreePine className="w-4 h-4" />
              Tour Packages
            </button>

            <button
              onClick={() => setSelectedMenu('blogs')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'blogs'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <BookOpen className="w-4 h-4" />
              Blog Articles
            </button>

            <button
              onClick={() => setSelectedMenu('messages')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'messages'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <MessageSquare className="w-4 h-4" />
              Inquiries
            </button>

            <button
              onClick={() => setSelectedMenu('tour-inquiries')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${selectedMenu === 'tour-inquiries'
                ? 'bg-white/10 text-white border-l-4 border-emerald pl-3'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
            >
              <Calendar className="w-4 h-4" />
              Tour Inquiries
            </button>

          </div>

          {/* Right Form / Panel */}
          <div className="lg:col-span-3 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-[2rem] p-6 md:p-8 shadow-xl">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <Loader2 className="w-8 h-8 text-emerald animate-spin" />
                <span className="text-white/60 text-sm">Loading configurations...</span>
              </div>
            ) : selectedMenu === 'aboutme' ? (
              /* About Me Form */
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Header Title
                    </label>
                    <input
                      type="text"
                      value={aboutMeSettings.header}
                      onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, header: e.target.value.toUpperCase() })}
                      placeholder="e.g. BEHIND THE LENSE"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Profile Name
                    </label>
                    <input
                      type="text"
                      value={aboutMeSettings.name}
                      onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, name: e.target.value })}
                      placeholder="e.g. Nethmal Peiris"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                </div>

                {/* Profile Image Upload & Preview */}
                <div className="border-t border-white/10 pt-6">
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
                    Profile Image
                  </label>
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="relative w-40 h-40 rounded-2xl overflow-hidden border border-white/10 shrink-0 bg-white/5">
                      {aboutMeSettings.profileImage ? (
                        <Image
                          src={aboutMeSettings.profileImage}
                          alt="Profile Preview"
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-white/20">
                          <Camera className="w-8 h-8" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 w-full">
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all hover:border-emerald/50 hover:bg-white/[0.01]"
                      >
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleImageUpload}
                          accept="image/*"
                          className="hidden"
                          disabled={uploading}
                        />
                        {uploading ? (
                          <div className="flex items-center gap-3">
                            <Loader2 className="w-5 h-5 text-emerald animate-spin" />
                            <span className="text-sm font-semibold">Uploading to Cloudinary...</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-2 text-center">
                            <Upload className="w-5 h-5 text-white/60" />
                            <span className="text-sm font-bold text-white">Click to upload Profile Image</span>
                            <span className="text-white/40 text-xs">Supports JPG, PNG, WEBP.</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Descriptions */}
                <div className="border-t border-white/10 pt-6 space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Main Description (Paragraph 1)
                    </label>
                    <textarea
                      value={aboutMeSettings.description}
                      onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, description: e.target.value })}
                      placeholder="e.g. Since 2019, my lens..."
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Bio Paragraph (Paragraph 2)
                    </label>
                    <textarea
                      value={aboutMeSettings.subDescription}
                      onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, subDescription: e.target.value })}
                      placeholder="e.g. After dedicating several years..."
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                    />
                  </div>
                </div>

                {/* Stats */}
                <div className="border-t border-white/10 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Years of Experience
                    </label>
                    <input
                      type="number"
                      value={aboutMeSettings.yearsOfExp}
                      onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, yearsOfExp: Number(e.target.value) })}
                      placeholder="e.g. 6"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Signature Expeditions
                    </label>
                    <input
                      type="number"
                      value={aboutMeSettings.expeditions}
                      onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, expeditions: Number(e.target.value) })}
                      placeholder="e.g. 10"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="border-t border-white/10 pt-6 space-y-6">
                  <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider">Social Media Links</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-2">
                        Instagram URL
                      </label>
                      <input
                        type="text"
                        value={aboutMeSettings.instagram}
                        onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, instagram: e.target.value })}
                        placeholder="https://instagram.com/username"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-2">
                        Facebook URL
                      </label>
                      <input
                        type="text"
                        value={aboutMeSettings.facebook}
                        onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, facebook: e.target.value })}
                        placeholder="https://facebook.com/username"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/40 mb-2">
                        TikTok URL
                      </label>
                      <input
                        type="text"
                        value={aboutMeSettings.tiktok}
                        onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, tiktok: e.target.value })}
                        placeholder="https://tiktok.com/@username"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Partner / Affiliation Logos Upload */}
                <div className="border-t border-white/10 pt-6">
                  <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider mb-4">Partner & Affiliation Logos</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Logo 1 */}
                    <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-4">
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/40">
                        Logo 1 Details
                      </label>
                      <input
                        type="text"
                        value={aboutMeSettings.logo1Title || ''}
                        onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, logo1Title: e.target.value })}
                        placeholder="e.g. Nikon Pro"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                      />
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-white/5 flex items-center justify-center">
                          {aboutMeSettings.logo1Url ? (
                            <img
                              src={aboutMeSettings.logo1Url}
                              alt="Logo 1 Preview"
                              className="w-10 h-10 object-contain"
                            />
                          ) : (
                            <Camera className="w-5 h-5 text-white/20" />
                          )}
                        </div>
                        <div className="flex-1">
                          <label htmlFor="logo1-file-input" className="cursor-pointer inline-block bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-2 rounded-lg transition-colors">
                            {logoUploading === 'logo1' ? 'Uploading...' : 'Upload Logo'}
                          </label>
                          <input
                            type="file"
                            id="logo1-file-input"
                            onChange={(e) => handleLogoUpload(e, 'logo1')}
                            accept="image/*"
                            className="hidden"
                            disabled={logoUploading !== null}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Logo 2 */}
                    <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-4">
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/40">
                        Logo 2 Details
                      </label>
                      <input
                        type="text"
                        value={aboutMeSettings.logo2Title || ''}
                        onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, logo2Title: e.target.value })}
                        placeholder="e.g. WNPS SL"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                      />
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-white/5 flex items-center justify-center">
                          {aboutMeSettings.logo2Url ? (
                            <img
                              src={aboutMeSettings.logo2Url}
                              alt="Logo 2 Preview"
                              className="w-10 h-10 object-contain"
                            />
                          ) : (
                            <Camera className="w-5 h-5 text-white/20" />
                          )}
                        </div>
                        <div className="flex-1">
                          <label htmlFor="logo2-file-input" className="cursor-pointer inline-block bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-2 rounded-lg transition-colors">
                            {logoUploading === 'logo2' ? 'Uploading...' : 'Upload Logo'}
                          </label>
                          <input
                            type="file"
                            id="logo2-file-input"
                            onChange={(e) => handleLogoUpload(e, 'logo2')}
                            accept="image/*"
                            className="hidden"
                            disabled={logoUploading !== null}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Logo 3 */}
                    <div className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-4">
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/40">
                        Logo 3 Details
                      </label>
                      <input
                        type="text"
                        value={aboutMeSettings.logo3Title || ''}
                        onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, logo3Title: e.target.value })}
                        placeholder="e.g. SLTDA Certified"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                      />
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-white/5 flex items-center justify-center">
                          {aboutMeSettings.logo3Url ? (
                            <img
                              src={aboutMeSettings.logo3Url}
                              alt="Logo 3 Preview"
                              className="w-10 h-10 object-contain"
                            />
                          ) : (
                            <Camera className="w-5 h-5 text-white/20" />
                          )}
                        </div>
                        <div className="flex-1">
                          <label htmlFor="logo3-file-input" className="cursor-pointer inline-block bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-2 rounded-lg transition-colors">
                            {logoUploading === 'logo3' ? 'Uploading...' : 'Upload Logo'}
                          </label>
                          <input
                            type="file"
                            id="logo3-file-input"
                            onChange={(e) => handleLogoUpload(e, 'logo3')}
                            accept="image/*"
                            className="hidden"
                            disabled={logoUploading !== null}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vision & Mission Editor */}
                <div className="border-t border-white/10 pt-6 space-y-6">
                  <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider">Vision & Mission</h4>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Vision Statement
                    </label>
                    <textarea
                      value={aboutMeSettings.vision || ''}
                      onChange={(e) => setAboutMeSettings({ ...aboutMeSettings, vision: e.target.value })}
                      placeholder="Our corporate vision statement..."
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/60">
                        Mission Points
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const newMission = [...(aboutMeSettings.mission || [])];
                          newMission.push('');
                          setAboutMeSettings({ ...aboutMeSettings, mission: newMission });
                        }}
                        className="flex items-center gap-1 text-[10px] text-emerald hover:text-emerald/80 font-bold uppercase tracking-wider"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Point
                      </button>
                    </div>

                    <div className="space-y-3">
                      {(aboutMeSettings.mission || []).map((point, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <input
                            type="text"
                            value={point}
                            onChange={(e) => {
                              const newMission = [...aboutMeSettings.mission];
                              newMission[index] = e.target.value;
                              setAboutMeSettings({ ...aboutMeSettings, mission: newMission });
                            }}
                            placeholder={`Mission point ${index + 1}`}
                            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm font-semibold"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const newMission = (aboutMeSettings.mission || []).filter((_, i) => i !== index);
                              setAboutMeSettings({ ...aboutMeSettings, mission: newMission });
                            }}
                            className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Services Editor */}
                <div className="border-t border-white/10 pt-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider">Our Services</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const newServices = [...(aboutMeSettings.services || [])];
                        newServices.push({ title: 'New Service', description: '' });
                        setAboutMeSettings({ ...aboutMeSettings, services: newServices });
                      }}
                      className="flex items-center gap-1 text-[10px] text-emerald hover:text-emerald/80 font-bold uppercase tracking-wider"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Service
                    </button>
                  </div>

                  <div className="space-y-4">
                    {(aboutMeSettings.services || []).map((service, index) => (
                      <div key={index} className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold uppercase text-white/30">Service #{index + 1}</span>
                          <button
                            type="button"
                            onClick={() => {
                              const newServices = (aboutMeSettings.services || []).filter((_, i) => i !== index);
                              setAboutMeSettings({ ...aboutMeSettings, services: newServices });
                            }}
                            className="text-red-400 hover:text-red-300 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1">Service Title</label>
                            <input
                              type="text"
                              value={service.title}
                              onChange={(e) => {
                                const newServices = [...aboutMeSettings.services];
                                newServices[index] = { ...service, title: e.target.value };
                                setAboutMeSettings({ ...aboutMeSettings, services: newServices });
                              }}
                              placeholder="e.g. Outbound tours"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1">Service Description</label>
                            <textarea
                              value={service.description}
                              onChange={(e) => {
                                const newServices = [...aboutMeSettings.services];
                                newServices[index] = { ...service, description: e.target.value };
                                setAboutMeSettings({ ...aboutMeSettings, services: newServices });
                              }}
                              placeholder="Provide description..."
                              rows={2}
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Team Editor */}
                <div className="border-t border-white/10 pt-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider">Our Team</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const newTeam = [...(aboutMeSettings.team || [])];
                        newTeam.push({ role: 'New Role', description: '', accent: '#10b981' });
                        setAboutMeSettings({ ...aboutMeSettings, team: newTeam });
                      }}
                      className="flex items-center gap-1 text-[10px] text-emerald hover:text-emerald/80 font-bold uppercase tracking-wider"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Member
                    </button>
                  </div>

                  <div className="space-y-4">
                    {(aboutMeSettings.team || []).map((member, index) => (
                      <div key={index} className="bg-white/5 border border-white/10 p-5 rounded-2xl space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold uppercase text-white/30">Team Role #{index + 1}</span>
                          <button
                            type="button"
                            onClick={() => {
                              const newTeam = (aboutMeSettings.team || []).filter((_, i) => i !== index);
                              setAboutMeSettings({ ...aboutMeSettings, team: newTeam });
                            }}
                            className="text-red-400 hover:text-red-300 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1">Role Title</label>
                            <input
                              type="text"
                              value={member.role}
                              onChange={(e) => {
                                const newTeam = [...aboutMeSettings.team];
                                newTeam[index] = { ...member, role: e.target.value };
                                setAboutMeSettings({ ...aboutMeSettings, team: newTeam });
                              }}
                              placeholder="e.g. Visa Consultant"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1">Accent Hex Color</label>
                            <input
                              type="text"
                              value={member.accent || ''}
                              onChange={(e) => {
                                const newTeam = [...aboutMeSettings.team];
                                newTeam[index] = { ...member, accent: e.target.value };
                                setAboutMeSettings({ ...aboutMeSettings, team: newTeam });
                              }}
                              placeholder="e.g. #2B9348"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1">Role Description</label>
                            <textarea
                              value={member.description}
                              onChange={(e) => {
                                const newTeam = [...aboutMeSettings.team];
                                newTeam[index] = { ...member, description: e.target.value };
                                setAboutMeSettings({ ...aboutMeSettings, team: newTeam });
                              }}
                              placeholder="Provide description..."
                              rows={2}
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : selectedMenu === 'outboundbanner' ? (
              /* Outbound Banner Form */
              <div className="space-y-6">
                {/* Enable/Disable status switch */}
                <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-5 rounded-3xl mb-8">
                  <div>
                    <h3 className="font-bold text-base text-white">Outbound Banner Status</h3>
                    <p className="text-white/50 text-xs mt-1">
                      Toggle whether the outbound destinations banner carousel is active on the homepage
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={outboundBannerConfig.enabled}
                      onChange={(e) => setOutboundBannerConfig({ ...outboundBannerConfig, enabled: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A9B7F]"></div>
                  </label>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-white font-bold font-serif text-xl">Manage Destinations</h3>
                  <button
                    type="button"
                    onClick={() => {
                      setBannerEditItem({
                        id: Math.random().toString(36).substring(2, 9),
                        title: '',
                        description: '',
                        features: [],
                        buttonText: '',
                        badgeValue: '',
                        badgeLabel: '',
                        mainbgImage: '',
                        images: ['', '']
                      });
                      setNewSubItem('');
                      setIsBannerModalOpen(true);
                    }}
                    className="flex items-center gap-2 bg-[#4A9B7F] hover:bg-[#3A7A63] text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full shadow-lg transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Create Outbound Banner
                  </button>
                </div>

                {outboundBannerConfig.banners.length === 0 ? (
                  <div className="flex flex-col items-center justify-center border border-white/5 bg-white/[0.01] rounded-3xl py-12 px-4 text-center">
                    <ImageIcon className="w-12 h-12 text-white/20 mb-3" />
                    <p className="text-white/60 text-sm font-semibold">No destinations created yet</p>
                    <p className="text-white/40 text-xs mt-1">Click the button above to add your first destination banner</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {outboundBannerConfig.banners.map((banner, index) => (
                      <div key={banner.id} className="bg-white/[0.02] border border-white/10 rounded-3xl p-5 relative group hover:border-white/20 transition-all flex flex-col justify-between">
                        <div>
                          {/* Thumbnail and Title */}
                          <div className="flex gap-4 mb-4">
                            <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white/5 border border-white/10 shrink-0">
                              {banner.images[0] ? (
                                <Image src={banner.images[0]} alt={banner.title} fill className="object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center"><ImageIcon className="w-6 h-6 text-white/20" /></div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-serif text-lg font-bold text-white truncate">{banner.title}</h4>
                              <p className="text-white/40 text-xs truncate max-w-[200px] mt-0.5">{banner.description}</p>
                              <span className="inline-block bg-teal-500/10 text-teal-400 text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full mt-1">
                                {banner.features.length} sub items
                              </span>
                            </div>
                          </div>

                          {/* Badge and Details */}
                          <div className="grid grid-cols-2 gap-4 bg-white/[0.01] border border-white/5 rounded-2xl p-3 mb-4 text-xs">
                            <div>
                              <span className="text-white/40 font-semibold block">Badge Value</span>
                              <span className="text-white/80 font-bold">{banner.badgeValue || '-'}</span>
                            </div>
                            <div>
                              <span className="text-white/40 font-semibold block">Badge Label</span>
                              <span className="text-white/80 truncate block">{banner.badgeLabel || '-'}</span>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                if (index > 0) {
                                  const newBanners = [...outboundBannerConfig.banners];
                                  const temp = newBanners[index];
                                  newBanners[index] = newBanners[index - 1];
                                  newBanners[index - 1] = temp;
                                  setOutboundBannerConfig({ ...outboundBannerConfig, banners: newBanners });
                                }
                              }}
                              disabled={index === 0}
                              className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-white/60 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <ChevronUp className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (index < outboundBannerConfig.banners.length - 1) {
                                  const newBanners = [...outboundBannerConfig.banners];
                                  const temp = newBanners[index];
                                  newBanners[index] = newBanners[index + 1];
                                  newBanners[index + 1] = temp;
                                  setOutboundBannerConfig({ ...outboundBannerConfig, banners: newBanners });
                                }
                              }}
                              disabled={index === outboundBannerConfig.banners.length - 1}
                              className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-white/60 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setBannerEditItem({ ...banner });
                                setNewSubItem('');
                                setIsBannerModalOpen(true);
                              }}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-emerald/20 border border-white/10 hover:border-emerald/30 text-white/80 hover:text-emerald-light font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete ${banner.title}?`)) {
                                  const newBanners = outboundBannerConfig.banners.filter((b) => b.id !== banner.id);
                                  setOutboundBannerConfig({ ...outboundBannerConfig, banners: newBanners });
                                  showFeedback('success', `${banner.title} removed (Save to apply changes).`);
                                }
                              }}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500 border border-red-500/20 hover:border-red-500/50 text-red-400 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : selectedMenu === 'testimonials' ? (
              /* Client Testimonials Form */
              <div className="space-y-6">
                {/* Default Toggle Section */}
                <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                  <div>
                    <h3 className="font-bold text-sm">Default Data Settings</h3>
                    <p className="text-white/50 text-xs mt-0.5">
                      Use standard hardcoded frontend values instead of customized fields
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={testimonialsConfig.useDefault}
                      onChange={(e) => setTestimonialsConfig({ ...testimonialsConfig, useDefault: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A9B7F]"></div>
                  </label>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-white font-bold font-serif text-xl">Manage Client Testimonials</h3>
                  <button
                    type="button"
                    onClick={() => {
                      setTestimonialEditItem({
                        id: Math.random().toString(36).substring(2, 9),
                        name: '',
                        country: '',
                        profileImage: '',
                        review: '',
                        rating: 5
                      });
                      setIsTestimonialModalOpen(true);
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald hover:bg-emerald/80 text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Create Testimonial
                  </button>
                </div>

                {testimonialsConfig.testimonials.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-12 bg-white/[0.02] border border-dashed border-white/10 rounded-3xl">
                    <MessageSquare className="w-8 h-8 text-white/20 mb-3" />
                    <p className="text-white/60 font-bold text-sm">No testimonials added yet</p>
                    <p className="text-white/40 text-xs mt-1">Click "Create Testimonial" to add your first review.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {testimonialsConfig.testimonials.map((item, index) => (
                      <div key={item.id} className="bg-white/[0.02] border border-white/10 rounded-3xl p-5 relative group hover:border-white/20 transition-all flex flex-col justify-between">
                        <div>
                          <div className="flex gap-4 mb-4">
                            <div className="relative w-14 h-14 rounded-full overflow-hidden bg-white/5 border border-white/10 shrink-0 flex items-center justify-center">
                              {item.profileImage ? (
                                <Image
                                  src={item.profileImage}
                                  alt={item.name}
                                  fill
                                  className="object-cover"
                                />
                              ) : (
                                <User className="w-6 h-6 text-white/30" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-serif font-bold text-white text-base truncate">{item.name || 'Unnamed Client'}</h4>
                              <p className="text-white/40 text-xs truncate">{item.country || 'No Country Specified'}</p>
                              <div className="flex space-x-0.5 mt-1">
                                {[...Array(item.rating || 5)].map((_, i) => (
                                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                                ))}
                              </div>
                            </div>
                          </div>
                          <p className="text-white/70 text-sm leading-relaxed mb-4 line-clamp-3 italic">
                            "{item.review || 'No review text...'}"
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              disabled={index === 0}
                              onClick={() => {
                                const newItems = [...testimonialsConfig.testimonials];
                                const temp = newItems[index];
                                newItems[index] = newItems[index - 1];
                                newItems[index - 1] = temp;
                                setTestimonialsConfig({ ...testimonialsConfig, testimonials: newItems });
                              }}
                              className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <ChevronUp className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              disabled={index === testimonialsConfig.testimonials.length - 1}
                              onClick={() => {
                                const newItems = [...testimonialsConfig.testimonials];
                                const temp = newItems[index];
                                newItems[index] = newItems[index + 1];
                                newItems[index + 1] = temp;
                                setTestimonialsConfig({ ...testimonialsConfig, testimonials: newItems });
                              }}
                              className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setTestimonialEditItem(item);
                                setIsTestimonialModalOpen(true);
                              }}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm('Are you sure you want to delete this testimonial?')) {
                                  const newItems = testimonialsConfig.testimonials.filter((t) => t.id !== item.id);
                                  setTestimonialsConfig({ ...testimonialsConfig, testimonials: newItems });
                                  showFeedback('success', `${item.name}'s testimonial removed (Save to apply changes).`);
                                }
                              }}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500 border border-red-500/20 hover:border-red-500/50 text-red-400 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : selectedMenu === 'messages' ? (
              /* Messages Display Panel */
              <div className="space-y-6">
                <div className="flex justify-between items-center bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-white mb-2">Customer Inquiries</h2>
                    <p className="text-white/60 text-sm">View and manage messages from the contact form.</p>
                  </div>
                  <button
                    onClick={fetchMessages}
                    className="flex items-center space-x-2 bg-emerald/20 text-emerald hover:bg-emerald/30 px-4 py-2 rounded-xl transition-colors"
                  >
                    {loadingMessages ? <Loader2 className="w-4 h-4 animate-spin" /> : <Loader2 className="w-4 h-4" />}
                    <span>Refresh</span>
                  </button>
                </div>

                {loadingMessages ? (
                  <div className="flex justify-center py-20">
                    <Loader2 className="w-8 h-8 text-emerald animate-spin" />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
                    <MessageSquare className="w-12 h-12 text-white/20 mx-auto mb-4" />
                    <p className="text-white/60">No messages found.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {messages.map(msg => (
                      <div
                        key={msg.id}
                        className={`bg-white/5 border rounded-2xl p-6 transition-all ${msg.readStatus ? 'border-white/10 opacity-70' : 'border-emerald/50 shadow-[0_0_15px_rgba(52,211,153,0.15)]'}`}
                      >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="text-lg font-bold text-white">{msg.name}</h3>
                              {!msg.readStatus && (
                                <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">New</span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                              <a href={`mailto:${msg.email}`} className="flex items-center gap-1 hover:text-emerald transition-colors">
                                <Mail className="w-4 h-4" /> {msg.email}
                              </a>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" /> {new Date(msg.createdAt).toLocaleString()}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => toggleReadStatus(msg.id, msg.readStatus)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${msg.readStatus ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-emerald text-[#020617] hover:bg-emerald/90'}`}
                          >
                            {msg.readStatus ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                            <span>{msg.readStatus ? 'Mark as Unread' : 'Mark as Read'}</span>
                          </button>
                        </div>

                        <div className="bg-black/20 rounded-xl p-4 border border-white/10">
                          <p className="text-white/60 text-xs uppercase tracking-wider font-bold mb-2">Subject: <span className="text-emerald ml-1">{msg.subject}</span></p>
                          <p className="text-white whitespace-pre-wrap text-sm leading-relaxed">{msg.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            ) : selectedMenu === 'tour-inquiries' ? (
              /* Tour Inquiries Display Panel */
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white/5 border border-white/10 rounded-2xl p-6 gap-4">
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-white mb-2">Tour Inquiries</h2>
                    <p className="text-white/60 text-sm">Manage incoming tour booking requests and their processing status.</p>
                  </div>
                  <div className="flex items-center gap-4 w-full md:w-auto">
                    <select
                      value={inquiryStatusFilter}
                      onChange={(e) => setInquiryStatusFilter(e.target.value)}
                      className="bg-white/10 border border-white/20 text-white text-sm rounded-xl px-4 py-2 focus:outline-none focus:border-emerald w-full md:w-auto"
                    >
                      <option value="all" className="text-black">All Statuses</option>
                      <option value="new" className="text-black">New</option>
                      <option value="pending" className="text-black">Pending</option>
                      <option value="processing" className="text-black">Processing</option>
                      <option value="completed" className="text-black">Completed</option>
                    </select>
                    <button
                      onClick={fetchTourInquiries}
                      className="flex items-center space-x-2 bg-emerald/20 text-emerald hover:bg-emerald/30 px-4 py-2 rounded-xl transition-colors shrink-0"
                    >
                      {loadingInquiries ? <Loader2 className="w-4 h-4 animate-spin" /> : <Loader2 className="w-4 h-4" />}
                      <span className="hidden md:inline">Refresh</span>
                    </button>
                  </div>
                </div>

                {/* Status Count Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/5 border border-emerald/20 rounded-2xl p-4 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-green-500">{tourInquiries.filter(i => i.status === 'new').length}</span>
                    <span className="text-white/60 text-xs uppercase tracking-wider font-bold mt-1">New</span>
                  </div>
                  <div className="bg-white/5 border border-amber-400/20 rounded-2xl p-4 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-amber-400">{tourInquiries.filter(i => i.status === 'pending').length}</span>
                    <span className="text-white/60 text-xs uppercase tracking-wider font-bold mt-1">Pending</span>
                  </div>
                  <div className="bg-white/5 border border-blue-400/20 rounded-2xl p-4 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-blue-400">{tourInquiries.filter(i => i.status === 'processing').length}</span>
                    <span className="text-white/60 text-xs uppercase tracking-wider font-bold mt-1">Processing</span>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-white/50">{tourInquiries.filter(i => i.status === 'completed').length}</span>
                    <span className="text-white/60 text-xs uppercase tracking-wider font-bold mt-1">Completed</span>
                  </div>
                </div>

                {loadingInquiries ? (
                  <div className="flex justify-center py-20">
                    <Loader2 className="w-8 h-8 text-emerald animate-spin" />
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {tourInquiries
                      .filter(inq => inquiryStatusFilter === 'all' || inq.status === inquiryStatusFilter)
                      .length === 0 ? (
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
                        <Calendar className="w-12 h-12 text-white/20 mx-auto mb-4" />
                        <p className="text-white/60">No tour inquiries found for the selected filter.</p>
                      </div>
                    ) : (
                      tourInquiries
                        .filter(inq => inquiryStatusFilter === 'all' || inq.status === inquiryStatusFilter)
                        .map(inq => (
                          <div
                            key={inq.id}
                            className={`bg-white/5 border rounded-2xl p-6 transition-all ${inq.status === 'completed' ? 'border-white/10 opacity-70' :
                                inq.status === 'new' ? 'border-emerald/50 shadow-[0_0_15px_rgba(52,211,153,0.15)]' :
                                  'border-white/20'
                              }`}
                          >
                            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-4 gap-4">
                              <div>
                                <div className="flex items-center gap-3 mb-1">
                                  <h3 className="text-lg font-bold text-white">{inq.fullName}</h3>
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${inq.status === 'new' ? 'bg-green-500 text-white' :
                                      inq.status === 'pending' ? 'bg-amber-400 text-black' :
                                        inq.status === 'processing' ? 'bg-blue-400 text-white' :
                                          'bg-white/20 text-white'
                                    }`}>
                                    {inq.status}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                                  <a href={`mailto:${inq.email}`} className="flex items-center gap-1 hover:text-emerald transition-colors">
                                    <Mail className="w-3.5 h-3.5" /> {inq.email}
                                  </a>
                                  <a href={`tel:${inq.phone}`} className="flex items-center gap-1 hover:text-emerald transition-colors">
                                    <Phone className="w-3.5 h-3.5" /> {inq.phone}
                                  </a>
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5" /> {new Date(inq.createdAt).toLocaleString()}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-white/40 text-xs font-bold uppercase">Change Status:</span>
                                <select
                                  value={inq.status}
                                  onChange={(e) => updateInquiryStatus(inq.id, e.target.value as any)}
                                  className="bg-white/10 border border-white/20 text-white text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:border-emerald"
                                >
                                  <option value="new" className="text-black">New</option>
                                  <option value="pending" className="text-black">Pending</option>
                                  <option value="processing" className="text-black">Processing</option>
                                  <option value="completed" className="text-black">Completed</option>
                                </select>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                              <div className="bg-black/20 rounded-xl p-4 border border-white/10">
                                <h4 className="text-emerald/80 text-[10px] font-bold uppercase tracking-wider mb-2">Tour Details</h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex justify-between border-b border-white/10 pb-1"><span className="text-white/70">Expedition:</span> <span className="text-emerald font-bold text-right">{inq.tour}</span></div>
                                  <div className="flex justify-between border-b border-white/10 pb-1"><span className="text-white/70">Start Date:</span> <span className="text-white font-medium">{inq.startDate || 'Not specified'}</span></div>
                                  <div className="flex justify-between border-b border-white/10 pb-1"><span className="text-white/70">Group Size:</span> <span className="text-white font-medium">{inq.groupSize} Person(s)</span></div>
                                  <div className="flex justify-between"><span className="text-white/70">Children:</span> <span className="text-white font-medium">{inq.childrenCount} (Ages: {inq.childrenAges || 'N/A'})</span></div>
                                </div>
                              </div>
                              <div className="bg-black/20 rounded-xl p-4 border border-white/10">
                                <h4 className="text-emerald/80 text-[10px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                                  <MessageSquare className="w-3 h-3" /> Special Requests
                                </h4>
                                <p className="text-white whitespace-pre-wrap text-sm leading-relaxed">
                                  {inq.specialRequests || <span className="italic text-white/40">No special requests provided.</span>}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                    )}
                  </div>
                )}
              </div>

            ) : selectedMenu === 'footer' ? (
              /* Footer Form */
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-white font-bold font-serif text-xl">Manage Footer Details</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left: General Info */}
                  <div className="space-y-6 bg-white/[0.01] border border-white/5 p-6 rounded-3xl">
                    <h4 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/5 pb-2">
                      General Information
                    </h4>

                    {/* Headquarters Address */}
                    <div className="space-y-3">
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/50">
                        Headquarters Address
                      </label>
                      <input
                        type="text"
                        value={footerConfig.addressLine1}
                        onChange={(e) => setFooterConfig({ ...footerConfig, addressLine1: e.target.value })}
                        placeholder="Address Line 1"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-medium text-sm"
                      />
                      <input
                        type="text"
                        value={footerConfig.addressLine2}
                        onChange={(e) => setFooterConfig({ ...footerConfig, addressLine2: e.target.value })}
                        placeholder="Address Line 2"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-medium text-sm"
                      />
                      <input
                        type="text"
                        value={footerConfig.addressLine3}
                        onChange={(e) => setFooterConfig({ ...footerConfig, addressLine3: e.target.value })}
                        placeholder="Address Line 3"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-medium text-sm"
                      />
                    </div>

                    {/* Inquiries */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-2">
                        Inquiries Email
                      </label>
                      <input
                        type="email"
                        value={footerConfig.inquiriesEmail}
                        onChange={(e) => setFooterConfig({ ...footerConfig, inquiriesEmail: e.target.value })}
                        placeholder="e.g. info@travelquest.lk"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold text-sm"
                      />
                    </div>

                    {/* WhatsApp Contact */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-2">
                        WhatsApp Number
                      </label>
                      <input
                        type="text"
                        value={footerConfig.whatsappNumber}
                        onChange={(e) => setFooterConfig({ ...footerConfig, whatsappNumber: e.target.value })}
                        placeholder="e.g. +94777150250"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold text-sm"
                      />
                    </div>

                    {/* Social Media Links */}
                    <div className="space-y-4 pt-2">
                      <h4 className="text-white font-semibold text-xs uppercase tracking-wider text-white/40 border-t border-white/5 pt-4">
                        Social Media Links
                      </h4>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-2">
                          Instagram Link
                        </label>
                        <input
                          type="text"
                          value={footerConfig.instagramLink}
                          onChange={(e) => setFooterConfig({ ...footerConfig, instagramLink: e.target.value })}
                          placeholder="https://instagram.com/..."
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-2">
                          Facebook Link
                        </label>
                        <input
                          type="text"
                          value={footerConfig.facebookLink}
                          onChange={(e) => setFooterConfig({ ...footerConfig, facebookLink: e.target.value })}
                          placeholder="https://facebook.com/..."
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-white/50 mb-2">
                          TikTok Link
                        </label>
                        <input
                          type="text"
                          value={footerConfig.tiktokLink}
                          onChange={(e) => setFooterConfig({ ...footerConfig, tiktokLink: e.target.value })}
                          placeholder="https://tiktok.com/@..."
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right: Expeditions */}
                  <div className="space-y-6 bg-white/[0.01] border border-white/5 p-6 rounded-3xl flex flex-col justify-between">
                    <div>
                      <h4 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-white/5 pb-2 mb-4">
                        Expeditions Links
                      </h4>

                      {/* Expedition inputs */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/5 p-4 rounded-2xl mb-6">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/40 mb-1.5">
                            Trail/Expedition Name
                          </label>
                          <input
                            type="text"
                            id="newExpeditionName"
                            placeholder="e.g. Sinharaja Tour"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-white/40 mb-1.5">
                            Link Path
                          </label>
                          <input
                            type="text"
                            id="newExpeditionLink"
                            placeholder="e.g. /tours/sinharaja"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                          />
                        </div>
                        <div className="sm:col-span-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              const nameEl = document.getElementById('newExpeditionName') as HTMLInputElement;
                              const linkEl = document.getElementById('newExpeditionLink') as HTMLInputElement;
                              if (!nameEl.value.trim() || !linkEl.value.trim()) {
                                alert('Please fill in both Expedition Name and Link Path.');
                                return;
                              }
                              const newExp = { name: nameEl.value.trim(), link: linkEl.value.trim() };
                              setFooterConfig({
                                ...footerConfig,
                                expeditions: [...footerConfig.expeditions, newExp]
                              });
                              nameEl.value = '';
                              linkEl.value = '';
                            }}
                            className="flex items-center gap-1.5 px-4 py-2 bg-emerald hover:bg-emerald/80 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Expedition
                          </button>
                        </div>
                      </div>

                      {/* Expedition list */}
                      {footerConfig.expeditions.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 border border-dashed border-white/10 rounded-2xl">
                          <span className="text-white/40 text-xs">No expeditions added</span>
                        </div>
                      ) : (
                        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                          {footerConfig.expeditions.map((exp, index) => (
                            <div key={index} className="flex items-center justify-between bg-white/[0.02] border border-white/5 px-4 py-3 rounded-2xl group hover:border-white/10 transition-all">
                              <div className="min-w-0 flex-1 pr-4">
                                <p className="text-white text-sm font-semibold truncate">{exp.name}</p>
                                <p className="text-white/40 text-[10px] truncate font-mono">{exp.link}</p>
                              </div>

                              <div className="flex items-center gap-1">
                                {/* Order Buttons */}
                                <button
                                  type="button"
                                  disabled={index === 0}
                                  onClick={() => {
                                    const items = [...footerConfig.expeditions];
                                    const temp = items[index];
                                    items[index] = items[index - 1];
                                    items[index - 1] = temp;
                                    setFooterConfig({ ...footerConfig, expeditions: items });
                                  }}
                                  className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-white/50 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
                                >
                                  <ChevronUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={index === footerConfig.expeditions.length - 1}
                                  onClick={() => {
                                    const items = [...footerConfig.expeditions];
                                    const temp = items[index];
                                    items[index] = items[index + 1];
                                    items[index + 1] = temp;
                                    setFooterConfig({ ...footerConfig, expeditions: items });
                                  }}
                                  className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-white/50 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
                                >
                                  <ChevronDown className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const items = footerConfig.expeditions.filter((_, i) => i !== index);
                                    setFooterConfig({ ...footerConfig, expeditions: items });
                                  }}
                                  className="p-1.5 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-red-400 hover:text-red-300 transition-all ml-1"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : selectedMenu === 'gallery' ? (
              /* Gallery Form */
              <div className="space-y-6">
                {/* Default Toggle Section */}
                <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                  <div>
                    <h3 className="font-bold text-sm">Default Data Settings</h3>
                    <p className="text-white/50 text-xs mt-0.5">
                      Use standard hardcoded frontend values instead of customized fields
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={galleryConfig.useDefault}
                      onChange={(e) => setGalleryConfig({ ...galleryConfig, useDefault: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A9B7F]"></div>
                  </label>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-white font-bold font-serif text-xl">Manage Gallery Images</h3>
                  <button
                    type="button"
                    onClick={() => {
                      setGalleryEditItem({
                        id: Math.random().toString(36).substring(2, 9),
                        url: '',
                        title: '',
                        location: '',
                        category: 'Wild Animals',
                        description: ''
                      });
                      setIsGalleryModalOpen(true);
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald hover:bg-emerald/80 text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Create Gallery Item
                  </button>
                </div>

                {galleryConfig.images.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-12 bg-white/[0.02] border border-dashed border-white/10 rounded-3xl">
                    <ImageIcon className="w-8 h-8 text-white/20 mb-3" />
                    <p className="text-white/60 font-bold text-sm">No gallery items added yet</p>
                    <p className="text-white/40 text-xs mt-1">Click "Create Gallery Item" to add your first photo.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryConfig.images.map((item, index) => (
                      <div key={item.id} className="bg-white/[0.02] border border-white/10 rounded-3xl p-5 relative group hover:border-white/20 transition-all flex flex-col justify-between">
                        <div>
                          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white/5 border border-white/10 mb-4 flex items-center justify-center">
                            {item.url ? (
                              <Image
                                src={item.url}
                                alt={item.title}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <ImageIcon className="w-12 h-12 text-white/25" />
                            )}
                            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-white">{item.category}</span>
                            </div>
                          </div>
                          <h4 className="font-serif font-bold text-white text-base truncate mb-1">{item.title || 'Untitled Image'}</h4>
                          <p className="text-[#4A9B7F] text-xs font-semibold mb-2">{item.location || 'No Location Specified'}</p>
                          {item.description && (
                            <p className="text-white/50 text-xs leading-relaxed line-clamp-2 italic mb-4">
                              "{item.description}"
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              disabled={index === 0}
                              onClick={() => {
                                const newItems = [...galleryConfig.images];
                                const temp = newItems[index];
                                newItems[index] = newItems[index - 1];
                                newItems[index - 1] = temp;
                                setGalleryConfig({ ...galleryConfig, images: newItems });
                              }}
                              className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <ChevronUp className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              disabled={index === galleryConfig.images.length - 1}
                              onClick={() => {
                                const newItems = [...galleryConfig.images];
                                const temp = newItems[index];
                                newItems[index] = newItems[index + 1];
                                newItems[index + 1] = temp;
                                setGalleryConfig({ ...galleryConfig, images: newItems });
                              }}
                              className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setGalleryEditItem(item);
                                setIsGalleryModalOpen(true);
                              }}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm('Are you sure you want to delete this gallery item?')) {
                                  const newItems = galleryConfig.images.filter((g) => g.id !== item.id);
                                  setGalleryConfig({ ...galleryConfig, images: newItems });
                                  showFeedback('success', `Gallery item removed (Save to apply changes).`);
                                }
                              }}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500 border border-red-500/20 hover:border-red-500/50 text-red-400 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Category Management Section */}
                <div className="border-t border-white/10 pt-6 mt-8">
                  <h3 className="text-white font-bold font-serif text-xl mb-4">Manage Categories</h3>

                  <div className="flex gap-3 mb-4">
                    <input
                      type="text"
                      value={newCategoryInput}
                      onChange={(e) => setNewCategoryInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const trimmed = newCategoryInput.trim();
                          if (trimmed) {
                            const currentCats = galleryConfig.categories || ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari'];
                            if (currentCats.includes(trimmed)) {
                              alert('Category already exists.');
                              return;
                            }
                            setGalleryConfig({
                              ...galleryConfig,
                              categories: [...currentCats, trimmed]
                            });
                            setNewCategoryInput('');
                            showFeedback('success', `Category "${trimmed}" added (Save changes to apply).`);
                          }
                        }
                      }}
                      placeholder="Enter a new category name (e.g. Historical Places)..."
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const trimmed = newCategoryInput.trim();
                        if (trimmed) {
                          const currentCats = galleryConfig.categories || ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari'];
                          if (currentCats.includes(trimmed)) {
                            alert('Category already exists.');
                            return;
                          }
                          setGalleryConfig({
                            ...galleryConfig,
                            categories: [...currentCats, trimmed]
                          });
                          setNewCategoryInput('');
                          showFeedback('success', `Category "${trimmed}" added (Save changes to apply).`);
                        }
                      }}
                      className="bg-emerald/20 hover:bg-emerald/30 border border-emerald/30 text-emerald px-6 rounded-xl flex items-center justify-center font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Add Category
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {(galleryConfig.categories || ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari']).map((cat) => (
                      <div
                        key={cat}
                        className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs font-semibold text-white/80"
                      >
                        <span>{cat}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const currentCats = galleryConfig.categories || ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari'];
                            const updatedCats = currentCats.filter((c) => c !== cat);
                            setGalleryConfig({
                              ...galleryConfig,
                              categories: updatedCats
                            });
                            showFeedback('success', `Category "${cat}" deleted (Save changes to apply).`);
                          }}
                          className="w-4 h-4 rounded-full bg-white/10 hover:bg-red-500/80 hover:text-white flex items-center justify-center text-white/50 transition-all cursor-pointer"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : selectedMenu === 'blogs' ? (
              /* Blogs Form */
              <div className="space-y-6">
                {/* Default Toggle Section */}
                <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                  <div>
                    <h3 className="font-bold text-sm">Default Data Settings</h3>
                    <p className="text-white/50 text-xs mt-0.5">
                      Show standard hardcoded frontend blog posts alongside or instead of custom articles
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={blogConfig.useDefault}
                      onChange={(e) => setBlogConfig({ ...blogConfig, useDefault: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A9B7F]"></div>
                  </label>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-white font-bold font-serif text-xl">Manage Custom Blogs</h3>
                    <p className="text-white/50 text-xs mt-1">Publish wildlife stories, photography tips, and updates.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBlogEditItem({
                        id: '',
                        title: '',
                        excerpt: '',
                        image: '',
                        date: new Date().toISOString().split('T')[0],
                        category: 'Wildlife',
                        readTime: '5 min read',
                        author: {
                          name: '',
                          role: '',
                          avatar: ''
                        },
                        introduction: '',
                        content: [
                          { type: 'paragraph', value: '' }
                        ]
                      });
                      setIsBlogModalOpen(true);
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald hover:bg-emerald/80 text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Create Blog Post
                  </button>
                </div>

                {blogArticles.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-12 bg-white/[0.02] border border-dashed border-white/10 rounded-3xl">
                    <BookOpen className="w-8 h-8 text-white/20 mb-3" />
                    <p className="text-white/60 font-bold text-sm">No custom blog articles yet</p>
                    <p className="text-white/40 text-xs mt-1">Click "Create Blog Post" to publish your first article.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {blogArticles.map((article) => (
                      <div key={article.id} className="bg-white/[0.02] border border-white/10 rounded-3xl p-5 relative group hover:border-white/20 transition-all flex flex-col justify-between">
                        <div>
                          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-white/5 border border-white/10 mb-4 flex items-center justify-center">
                            {article.image ? (
                              <Image
                                src={article.image}
                                alt={article.title}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <BookOpen className="w-12 h-12 text-white/25" />
                            )}
                            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-white">{article.category}</span>
                            </div>
                          </div>
                          <h4 className="font-serif font-bold text-white text-lg truncate mb-1">{article.title || 'Untitled Article'}</h4>
                          <div className="flex items-center gap-2 mb-2 text-white/40 text-xs font-semibold">
                            <span>{article.date}</span>
                            <span>•</span>
                            <span>{article.readTime}</span>
                          </div>
                          <p className="text-white/50 text-xs leading-relaxed line-clamp-2 mb-4">
                            {article.excerpt || 'No summary excerpt provided.'}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                          <span className="text-[#4A9B7F] text-xs font-bold truncate max-w-[150px]">
                            Slug: {article.id}
                          </span>

                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setBlogEditItem(JSON.parse(JSON.stringify(article)));
                                setIsBlogModalOpen(true);
                              }}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteBlogArticle(article.id)}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500 border border-red-500/20 hover:border-red-500/50 text-red-400 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : selectedMenu === 'packages' ? (
              /* Packages Management Form */
              <div className="space-y-6">
                {/* Switcher & Create Button */}
                {editingPackage === null ? (
                  <div>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                      <div>
                        <h3 className="text-white font-serif font-bold text-2xl">Tour Packages Manager</h3>
                        <p className="text-white/50 text-xs mt-1">Add, update, or remove Inbound and Outbound tour packages.</p>
                      </div>

                      <div className="flex gap-2">
                        {packagesList.length === 0 && (
                          <button
                            type="button"
                            onClick={handleSeedPackages}
                            className="flex items-center gap-2 px-5 py-2.5 bg-emerald/20 hover:bg-emerald/30 border border-emerald/30 text-emerald rounded-full font-bold text-xs uppercase tracking-wider transition-all"
                          >
                            <Sparkles className="w-4 h-4" />
                            Seed Defaults
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setEditingPackage({
                              id: '',
                              title: '',
                              description: '',
                              longDescription: '',
                              duration: '',
                              price: 0,
                              image: '',
                              category: 'Wildlife Safari',
                              highlights: [],
                              color: '#D4AF37',
                              tourType: 'Expedition',
                              tourMood: 'Mixed',
                              includes: [],
                              excludes: [],
                              keyDestinations: [],
                              itinerary: [],
                              useDefault: false,
                              wildlife: []
                            });
                            setActiveFormTab('basic');
                          }}
                          className="flex items-center gap-2 px-5 py-2.5 bg-emerald hover:bg-emerald/80 text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all"
                        >
                          <Plus className="w-4 h-4" />
                          Create Package
                        </button>
                      </div>
                    </div>

                    {/* Sub Tab Switcher */}
                    <div className="flex border-b border-white/10 mb-6 font-semibold">
                      <button
                        type="button"
                        onClick={() => {
                          setActivePackageType('inbound');
                          setEditingPackage(null);
                        }}
                        className={`px-6 py-3 text-sm font-bold tracking-wide uppercase border-b-2 transition-all ${activePackageType === 'inbound'
                            ? 'border-emerald text-emerald bg-white/[0.02]'
                            : 'border-transparent text-white/55 hover:text-white hover:bg-white/[0.01]'
                          }`}
                      >
                        Inbound Tours
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActivePackageType('outbound');
                          setEditingPackage(null);
                        }}
                        className={`px-6 py-3 text-sm font-bold tracking-wide uppercase border-b-2 transition-all ${activePackageType === 'outbound'
                            ? 'border-emerald text-emerald bg-white/[0.02]'
                            : 'border-transparent text-white/55 hover:text-white hover:bg-white/[0.01]'
                          }`}
                      >
                        Outbound Tours
                      </button>
                    </div>

                    {/* Packages Grid */}
                    {packagesList.length === 0 ? (
                      <div className="flex flex-col items-center justify-center p-12 bg-white/[0.02] border border-dashed border-white/10 rounded-3xl">
                        <TreePine className="w-8 h-8 text-white/20 mb-3" />
                        <p className="text-white/60 font-bold text-sm">No packages found in this section</p>
                        <p className="text-white/40 text-xs mt-1">Click "Seed Defaults" to pre-populate or "Create Package" to make one.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {packagesList.map((pkg) => (
                          <div key={pkg.id} className="bg-white/[0.02] border border-white/10 rounded-3xl p-5 relative group hover:border-white/20 transition-all flex flex-col justify-between">
                            <div>
                              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-white/5 border border-white/10 mb-4 flex items-center justify-center">
                                {pkg.image ? (
                                  <Image
                                    src={pkg.image}
                                    alt={pkg.title}
                                    fill
                                    className="object-cover"
                                  />
                                ) : (
                                  <ImageIcon className="w-12 h-12 text-white/25" />
                                )}
                                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-white">{pkg.category}</span>
                                </div>
                                <div className="absolute bottom-3 left-3 bg-[#062b6e] backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                                  <span className="text-[10px] font-bold tracking-wider text-emerald">{pkg.duration}</span>
                                </div>
                              </div>
                              <h4 className="font-serif font-bold text-white text-lg truncate mb-1">{pkg.title || 'Untitled Package'}</h4>
                              <p className="text-white/50 text-xs leading-relaxed line-clamp-2 mb-2">{pkg.description || 'No description provided.'}</p>
                              <div className="flex gap-2 items-center mb-4">
                                <span className="text-white/40 text-xs font-semibold">Price:</span>
                                {pkg.discountPrice ? (
                                  <>
                                    <span className="text-white/45 text-sm line-through">{activePackageType === 'outbound' ? 'LKR ' : '$'}{pkg.price}</span>
                                    <span className="text-emerald text-base font-bold">{activePackageType === 'outbound' ? 'LKR ' : '$'}{pkg.discountPrice}</span>
                                  </>
                                ) : (
                                  <span className="text-emerald text-base font-bold">{activePackageType === 'outbound' ? 'LKR ' : '$'}{pkg.price}</span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                              <span className="text-white/30 text-[10px] font-bold uppercase tracking-wider">ID: {pkg.id}</span>
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingPackage(pkg);
                                    setActiveFormTab('basic');
                                  }}
                                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-bold transition-all border border-white/5"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeletePackage(pkg.id)}
                                  className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-xs font-bold transition-all border border-red-500/5"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Editing Package Form */
                  <form onSubmit={handleSavePackage} className="space-y-6">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <button
                          type="button"
                          onClick={() => setEditingPackage(null)}
                          className="text-white/50 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2 transition-colors"
                        >
                          &larr; Back to List
                        </button>
                        <h3 className="text-white font-serif font-bold text-2xl">
                          {editingPackage.title ? `Edit: ${editingPackage.title}` : 'Create Package'}
                        </h3>
                      </div>

                      <button
                        type="submit"
                        disabled={savingPackage}
                        className="flex items-center gap-2 px-6 py-3 bg-emerald hover:bg-emerald/80 text-white rounded-full font-bold text-sm tracking-wider uppercase transition-all shadow-lg shadow-emerald/20 disabled:opacity-55"
                      >
                        {savingPackage ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4" />
                            Save Package
                          </>
                        )}
                      </button>
                    </div>

                    {/* Default Settings Toggle */}
                    <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-4 rounded-2xl mb-4">
                      <div>
                        <h4 className="text-white font-bold text-sm">Enable default package details</h4>
                        <p className="text-white/50 text-xs mt-0.5">If checked, the frontend will use the standard hardcoded package details.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingPackage.useDefault ?? false}
                          onChange={(e) => setEditingPackage({ ...editingPackage, useDefault: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A9B7F]"></div>
                      </label>
                    </div>

                    {/* Show Price Toggle */}
                    <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-4 rounded-2xl mb-6">
                      <div>
                        <h4 className="text-white font-bold text-sm">Show Price on Frontend</h4>
                        <p className="text-white/50 text-xs mt-0.5">If disabled, the standard and discount prices will be hidden from users.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingPackage.showPrice ?? true}
                          onChange={(e) => setEditingPackage({ ...editingPackage, showPrice: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A9B7F]"></div>
                      </label>
                    </div>

                    {/* Inner Tabs Selector */}
                    <div className="flex bg-white/5 border border-white/15 rounded-xl p-1 mb-6 font-semibold">
                      {(['basic', 'overview', 'itinerary', 'wildlife'] as const).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setActiveFormTab(tab)}
                          className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeFormTab === tab ? 'bg-emerald text-white shadow-md' : 'text-white/60 hover:text-white'
                            }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    {/* Tab Content 1: Basic Info */}
                    {activeFormTab === 'basic' && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                              Package Slug / ID (unique, URL safe)
                            </label>
                            <input
                              type="text"
                              value={editingPackage.id}
                              onChange={(e) => setEditingPackage({ ...editingPackage, id: e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, '-') })}
                              placeholder="e.g. pulli-trail"
                              disabled={!!packagesList.find(p => p.id === editingPackage.id)}
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold disabled:opacity-50"
                              required
                            />
                            <p className="text-white/40 text-[10px] mt-1">This forms the link name, e.g. /tours/pulli-trail. Cannot be changed once saved.</p>
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                              Package Name / Title
                            </label>
                            <input
                              type="text"
                              value={editingPackage.title}
                              onChange={(e) => setEditingPackage({ ...editingPackage, title: e.target.value })}
                              placeholder="e.g. PULLI TRAIL"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                              Duration (Days / Nights)
                            </label>
                            <input
                              type="text"
                              value={editingPackage.duration}
                              onChange={(e) => setEditingPackage({ ...editingPackage, duration: e.target.value })}
                              placeholder="e.g. 15 Days / 14 Nights"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                              Category
                            </label>
                            <input
                              type="text"
                              value={editingPackage.category}
                              onChange={(e) => setEditingPackage({ ...editingPackage, category: e.target.value })}
                              placeholder="e.g. Wildlife Safari"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                              Standard Price ($)
                            </label>
                            <input
                              type="number"
                              value={editingPackage.price || ''}
                              onChange={(e) => setEditingPackage({ ...editingPackage, price: parseFloat(e.target.value) || 0 })}
                              placeholder="e.g. 1200"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                              Discount Price ($) (Optional)
                            </label>
                            <input
                              type="number"
                              value={editingPackage.discountPrice || ''}
                              onChange={(e) => setEditingPackage({ ...editingPackage, discountPrice: parseFloat(e.target.value) || undefined })}
                              placeholder="e.g. 1100"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                              Accent Color Theme (Hex)
                            </label>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={editingPackage.color}
                                onChange={(e) => setEditingPackage({ ...editingPackage, color: e.target.value })}
                                placeholder="e.g. #D4AF37"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                                required
                              />
                              <input
                                type="color"
                                value={editingPackage.color.startsWith('#') && editingPackage.color.length === 7 ? editingPackage.color : '#D4AF37'}
                                onChange={(e) => setEditingPackage({ ...editingPackage, color: e.target.value })}
                                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 cursor-pointer overflow-hidden p-1"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                              Tour Style / Type
                            </label>
                            <input
                              type="text"
                              value={editingPackage.tourType || ''}
                              onChange={(e) => setEditingPackage({ ...editingPackage, tourType: e.target.value })}
                              placeholder="e.g. Expedition"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                              Tour Mood
                            </label>
                            <input
                              type="text"
                              value={editingPackage.tourMood || ''}
                              onChange={(e) => setEditingPackage({ ...editingPackage, tourMood: e.target.value })}
                              placeholder="e.g. Mixed"
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                            Small Description / Tagline
                          </label>
                          <textarea
                            value={editingPackage.description}
                            onChange={(e) => setEditingPackage({ ...editingPackage, description: e.target.value })}
                            placeholder="e.g. Big Cat Tracking, Dry Zone Safaris..."
                            rows={2}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm font-semibold"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                            Detailed Long Description
                          </label>
                          <textarea
                            value={editingPackage.longDescription || ''}
                            onChange={(e) => setEditingPackage({ ...editingPackage, longDescription: e.target.value })}
                            placeholder="Write details about the tour..."
                            rows={4}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                          />
                        </div>

                        {/* Cover Image Upload */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                            Cover Photo Image
                          </label>
                          <div className="flex items-center gap-6">
                            <div className="relative w-32 aspect-video rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                              {editingPackage.image ? (
                                <Image
                                  src={editingPackage.image}
                                  alt="Cover preview"
                                  fill
                                  className="object-cover"
                                  unoptimized
                                />
                              ) : (
                                <ImageIcon className="w-8 h-8 text-white/35" />
                              )}
                              {uploading && (
                                <div className="absolute inset-0 bg-[#020617]/75 flex items-center justify-center">
                                  <Loader2 className="w-5 h-5 text-emerald animate-spin" />
                                </div>
                              )}
                            </div>
                            <div className="space-y-2 flex-1">
                              <input
                                type="file"
                                onChange={handlePackageCoverUpload}
                                className="hidden"
                                id="package-cover-input"
                                accept="image/*"
                              />
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => document.getElementById('package-cover-input')?.click()}
                                  className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all"
                                >
                                  <Upload className="w-3.5 h-3.5" />
                                  Upload Cover Image
                                </button>
                              </div>
                              <input
                                type="text"
                                value={editingPackage.image}
                                onChange={(e) => setEditingPackage({ ...editingPackage, image: e.target.value })}
                                placeholder="Or paste image URL directly..."
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Highlights list */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                            Key Highlights (one per line)
                          </label>
                          <textarea
                            value={editingPackage.highlights?.join('\n') || ''}
                            onChange={(e) => setEditingPackage({ ...editingPackage, highlights: e.target.value.split('\n').filter(Boolean) })}
                            placeholder="Leopard tracking with expert guides&#10;Luxury tented accommodation&#10;Night safari experiences"
                            rows={4}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                          />
                        </div>
                      </div>
                    )}

                    {/* Tab Content 2: Tour Overview */}
                    {activeFormTab === 'overview' && (
                      <div className="space-y-6">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                            This Tour Includes (one point per line)
                          </label>
                          <textarea
                            value={editingPackage.includes?.join('\n') || ''}
                            onChange={(e) => setEditingPackage({ ...editingPackage, includes: e.target.value.split('\n').filter(Boolean) })}
                            placeholder="Accommodation: 14 nights at good 3-star hotels...&#10;Room Sharing: Accommodation based on twin sharing..."
                            rows={6}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                            This Tour Excludes (one point per line)
                          </label>
                          <textarea
                            value={editingPackage.excludes?.join('\n') || ''}
                            onChange={(e) => setEditingPackage({ ...editingPackage, excludes: e.target.value.split('\n').filter(Boolean) })}
                            placeholder="Any meals other than meals included in the hotel package.&#10;Any extra beverages or food."
                            rows={6}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                            Key Destinations (one per line)
                          </label>
                          <textarea
                            value={editingPackage.keyDestinations?.join('\n') || ''}
                            onChange={(e) => setEditingPackage({ ...editingPackage, keyDestinations: e.target.value.split('\n').filter(Boolean) })}
                            placeholder="1. Wilpattu National Park&#10;2. Horton Plains National Park"
                            rows={4}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm font-semibold"
                          />
                        </div>
                      </div>
                    )}

                    {/* Tab Content 3: Detailed Itinerary */}
                    {activeFormTab === 'itinerary' && (
                      <div className="space-y-6">
                        {/* Toggle for disabling default itinerary images */}
                        <div className="flex items-center justify-between bg-white/[0.02] border border-white/10 rounded-2xl p-4 mb-4">
                          <div>
                            <label className="block text-sm font-semibold text-white">Disable Default Itinerary Images</label>
                            <p className="text-xs text-white/50 mt-0.5">When checked, default part header images are hidden and custom day-specific images are shown in the frontend itinerary.</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={editingPackage.disableDefaultItineraryImages || false}
                            onChange={(e) => {
                              setEditingPackage({
                                ...editingPackage,
                                disableDefaultItineraryImages: e.target.checked
                              });
                            }}
                            className="w-4 h-4 rounded border-white/10 text-emerald bg-white/5 focus:ring-emerald focus:ring-offset-obsidian cursor-pointer"
                          />
                        </div>

                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                          <h4 className="text-white font-bold font-serif text-lg">Itinerary Parts</h4>
                          <button
                            type="button"
                            onClick={() => {
                              const parts = editingPackage.itinerary ? [...editingPackage.itinerary] : [];
                              parts.push({
                                title: `PART ${parts.length + 1}: NEW ITINERARY REGION`,
                                image: '',
                                days: []
                              });
                              setEditingPackage({ ...editingPackage, itinerary: parts });
                            }}
                            className="flex items-center gap-1.5 px-4 py-2 bg-[#4A9B7F]/10 hover:bg-[#4A9B7F]/20 border border-[#4A9B7F]/20 text-[#4A9B7F] rounded-xl text-xs font-bold uppercase transition-all"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Itinerary Part
                          </button>
                        </div>

                        {(!editingPackage.itinerary || editingPackage.itinerary.length === 0) ? (
                          <div className="p-8 text-center bg-white/[0.01] border border-white/5 rounded-2xl text-white/40 text-xs">
                            No itinerary parts defined. Click "Add Itinerary Part" to start building your day-by-day plan.
                          </div>
                        ) : (
                          <div className="space-y-8">
                            {editingPackage.itinerary.map((part, partIndex) => (
                              <div key={partIndex} className="bg-white/[0.02] border border-white/10 rounded-3xl p-5 md:p-6 space-y-6">
                                <div className="flex justify-between items-center gap-4">
                                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A9B7F]">Part #{partIndex + 1}</span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const parts = [...(editingPackage.itinerary || [])];
                                      parts.splice(partIndex, 1);
                                      setEditingPackage({ ...editingPackage, itinerary: parts });
                                    }}
                                    className="text-red-400/60 hover:text-red-400 text-xs font-bold flex items-center gap-1 transition-colors"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    Remove Part
                                  </button>
                                </div>

                                {/* Part Title */}
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                                    Part Title (e.g. PART 1: THE NORTHERN WILDS — DAY 1-7)
                                  </label>
                                  <input
                                    type="text"
                                    value={part.title}
                                    onChange={(e) => {
                                      const parts = [...(editingPackage.itinerary || [])];
                                      parts[partIndex] = { ...parts[partIndex], title: e.target.value };
                                      setEditingPackage({ ...editingPackage, itinerary: parts });
                                    }}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                                    required
                                  />
                                </div>

                                {/* Part Image */}
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                                    Part Header Image URL
                                  </label>
                                  <div className="flex items-center gap-4">
                                    <div className="relative w-24 aspect-video rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                      {part.image ? (
                                        <Image
                                          src={part.image}
                                          alt="Part Header Preview"
                                          fill
                                          className="object-cover"
                                          unoptimized
                                        />
                                      ) : (
                                        <ImageIcon className="w-6 h-6 text-white/25" />
                                      )}
                                    </div>
                                    <div className="flex-1 space-y-2">
                                      <input
                                        type="file"
                                        onChange={(e) => handleItineraryPartUpload(e, partIndex)}
                                        className="hidden"
                                        id={`part-img-input-${partIndex}`}
                                        accept="image/*"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => document.getElementById(`part-img-input-${partIndex}`)?.click()}
                                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white transition-all"
                                      >
                                        Upload Image
                                      </button>
                                      <input
                                        type="text"
                                        value={part.image}
                                        onChange={(e) => {
                                          const parts = [...(editingPackage.itinerary || [])];
                                          parts[partIndex] = { ...parts[partIndex], image: e.target.value };
                                          setEditingPackage({ ...editingPackage, itinerary: parts });
                                        }}
                                        placeholder="Or enter image URL..."
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors"
                                      />
                                    </div>
                                  </div>
                                </div>

                                {/* Days nested in Part */}
                                <div className="border-t border-white/5 pt-4 space-y-4">
                                  <div className="flex justify-between items-center">
                                    <h5 className="text-white/70 font-bold text-xs uppercase tracking-wide">Days in Part #{partIndex + 1}</h5>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const parts = [...(editingPackage.itinerary || [])];
                                        const days = parts[partIndex].days ? [...parts[partIndex].days] : [];
                                        days.push({
                                          day: `DAY ${days.length + 1}`,
                                          title: 'New Day Activity',
                                          description: '',
                                          accommodation: '3-STAR HOTEL, FB'
                                        });
                                        parts[partIndex] = { ...parts[partIndex], days };
                                        setEditingPackage({ ...editingPackage, itinerary: parts });
                                      }}
                                      className="flex items-center gap-1 px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg text-[10px] font-bold uppercase transition-all"
                                    >
                                      <Plus className="w-3 h-3" />
                                      Add Day
                                    </button>
                                  </div>

                                  {(!part.days || part.days.length === 0) ? (
                                    <div className="p-4 text-center bg-white/[0.01] border border-dashed border-white/5 rounded-xl text-white/30 text-[10px]">
                                      No days added yet. Click "Add Day".
                                    </div>
                                  ) : (
                                    <div className="space-y-4">
                                      {part.days.map((dayItem, dayIndex) => (
                                        <div key={dayIndex} className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 space-y-4">
                                          <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-bold text-[#4A9B7F] bg-[#4A9B7F]/10 px-2 py-0.5 rounded-full">Day #{dayIndex + 1}</span>
                                            <button
                                              type="button"
                                              onClick={() => {
                                                const parts = [...(editingPackage.itinerary || [])];
                                                const days = [...parts[partIndex].days];
                                                days.splice(dayIndex, 1);
                                                parts[partIndex] = { ...parts[partIndex], days };
                                                setEditingPackage({ ...editingPackage, itinerary: parts });
                                              }}
                                              className="text-red-400/45 hover:text-red-400 text-[10px] font-bold flex items-center gap-0.5 transition-colors"
                                            >
                                              <X className="w-3 h-3" />
                                              Remove Day
                                            </button>
                                          </div>

                                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div>
                                              <label className="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1.5">
                                                Day ID / Label (e.g. DAY 1 or DAY 3-5)
                                              </label>
                                              <input
                                                type="text"
                                                value={dayItem.day}
                                                onChange={(e) => {
                                                  const parts = [...(editingPackage.itinerary || [])];
                                                  const days = [...parts[partIndex].days];
                                                  days[dayIndex] = { ...days[dayIndex], day: e.target.value };
                                                  parts[partIndex] = { ...parts[partIndex], days };
                                                  setEditingPackage({ ...editingPackage, itinerary: parts });
                                                }}
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald font-semibold"
                                                required
                                              />
                                            </div>
                                            <div className="md:col-span-2">
                                              <label className="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1.5">
                                                Day Activity / Title
                                              </label>
                                              <input
                                                type="text"
                                                value={dayItem.title}
                                                onChange={(e) => {
                                                  const parts = [...(editingPackage.itinerary || [])];
                                                  const days = [...parts[partIndex].days];
                                                  days[dayIndex] = { ...days[dayIndex], title: e.target.value };
                                                  parts[partIndex] = { ...parts[partIndex], days };
                                                  setEditingPackage({ ...editingPackage, itinerary: parts });
                                                }}
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald font-semibold"
                                                required
                                              />
                                            </div>
                                          </div>

                                          <div>
                                            <label className="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1.5">
                                              Accommodation details & Meal plan (e.g. HOTEL, FB)
                                            </label>
                                            <input
                                              type="text"
                                              value={dayItem.accommodation || ''}
                                              onChange={(e) => {
                                                const parts = [...(editingPackage.itinerary || [])];
                                                const days = [...parts[partIndex].days];
                                                days[dayIndex] = { ...days[dayIndex], accommodation: e.target.value };
                                                parts[partIndex] = { ...parts[partIndex], days };
                                                setEditingPackage({ ...editingPackage, itinerary: parts });
                                              }}
                                              placeholder="e.g. 3-STAR HOTEL, BED & BREAKFAST"
                                              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald font-semibold"
                                            />
                                          </div>

                                          <div>
                                            <label className="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1.5">
                                              Day Narrative / Description
                                            </label>
                                            <textarea
                                              value={dayItem.description}
                                              onChange={(e) => {
                                                const parts = [...(editingPackage.itinerary || [])];
                                                const days = [...parts[partIndex].days];
                                                days[dayIndex] = { ...days[dayIndex], description: e.target.value };
                                                parts[partIndex] = { ...parts[partIndex], days };
                                                setEditingPackage({ ...editingPackage, itinerary: parts });
                                              }}
                                              placeholder="Detail this day's adventures and transfers..."
                                              rows={4}
                                              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald"
                                              required
                                            />
                                          </div>

                                          {/* Day Photo Gallery Editor */}
                                          <div className="space-y-3 pt-2 border-t border-white/5">
                                            <label className="block text-[10px] font-bold uppercase tracking-wider text-white/50">
                                              Day-Specific Photo Gallery (URLs / Files)
                                            </label>

                                            {/* Thumbnail Previews */}
                                            {(dayItem.images || []).length > 0 && (
                                              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                                                {(dayItem.images || []).map((imgUrl, imgIndex) => (
                                                  <div key={imgIndex} className="relative aspect-video rounded-xl bg-white/5 border border-white/10 overflow-hidden group">
                                                    <img
                                                      src={imgUrl}
                                                      alt={`Day ${dayIndex + 1} Image ${imgIndex + 1}`}
                                                      className="object-cover w-full h-full"
                                                    />
                                                    <button
                                                      type="button"
                                                      onClick={() => {
                                                        const parts = [...(editingPackage.itinerary || [])];
                                                        const days = [...parts[partIndex].days];
                                                        const images = [...(days[dayIndex].images || [])];
                                                        images.splice(imgIndex, 1);
                                                        days[dayIndex] = { ...days[dayIndex], images };
                                                        parts[partIndex] = { ...parts[partIndex], days };
                                                        setEditingPackage({ ...editingPackage, itinerary: parts });
                                                      }}
                                                      className="absolute top-1.5 right-1.5 p-1 bg-black/60 rounded-full text-red-400 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
                                                      title="Remove Image"
                                                    >
                                                      <X className="w-3.5 h-3.5" />
                                                    </button>
                                                  </div>
                                                ))}
                                              </div>
                                            )}

                                            {/* Add URL / Upload File Controls */}
                                            <div className="flex flex-col sm:flex-row gap-3">
                                              {/* File Upload Input */}
                                              <div>
                                                <input
                                                  type="file"
                                                  onChange={async (e) => {
                                                    const files = e.target.files;
                                                    if (!files || files.length === 0) return;
                                                    setUploading(true);
                                                    try {
                                                      const url = await uploadImageFile(files[0]);
                                                      const parts = [...(editingPackage.itinerary || [])];
                                                      const days = [...parts[partIndex].days];
                                                      const images = [...(days[dayIndex].images || []), url];
                                                      days[dayIndex] = { ...days[dayIndex], images };
                                                      parts[partIndex] = { ...parts[partIndex], days };
                                                      setEditingPackage({ ...editingPackage, itinerary: parts });
                                                      showFeedback('success', 'Day photo uploaded successfully!');
                                                    } catch (err) {
                                                      console.error(err);
                                                      showFeedback('error', 'Failed to upload day photo.');
                                                    } finally {
                                                      setUploading(false);
                                                    }
                                                  }}
                                                  className="hidden"
                                                  id={`day-img-input-${partIndex}-${dayIndex}`}
                                                  accept="image/*"
                                                />
                                                <button
                                                  type="button"
                                                  onClick={() => document.getElementById(`day-img-input-${partIndex}-${dayIndex}`)?.click()}
                                                  className="w-full sm:w-auto px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all whitespace-nowrap cursor-pointer"
                                                >
                                                  Upload Photo
                                                </button>
                                              </div>

                                              {/* Image URL input */}
                                              <div className="flex-1 flex gap-2">
                                                <input
                                                  type="text"
                                                  placeholder="Or enter image URL and click Add..."
                                                  id={`day-img-url-input-${partIndex}-${dayIndex}`}
                                                  onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                      e.preventDefault();
                                                      const inputEl = e.currentTarget;
                                                      const value = inputEl.value.trim();
                                                      if (value) {
                                                        const parts = [...(editingPackage.itinerary || [])];
                                                        const days = [...parts[partIndex].days];
                                                        const images = [...(days[dayIndex].images || []), value];
                                                        days[dayIndex] = { ...days[dayIndex], images };
                                                        parts[partIndex] = { ...parts[partIndex], days };
                                                        setEditingPackage({ ...editingPackage, itinerary: parts });
                                                        inputEl.value = '';
                                                      }
                                                    }
                                                  }}
                                                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald font-semibold"
                                                />
                                                <button
                                                  type="button"
                                                  onClick={() => {
                                                    const inputEl = document.getElementById(`day-img-url-input-${partIndex}-${dayIndex}`) as HTMLInputElement;
                                                    const value = inputEl?.value.trim();
                                                    if (value) {
                                                      const parts = [...(editingPackage.itinerary || [])];
                                                      const days = [...parts[partIndex].days];
                                                      const images = [...(days[dayIndex].images || []), value];
                                                      days[dayIndex] = { ...days[dayIndex], images };
                                                      parts[partIndex] = { ...parts[partIndex], days };
                                                      setEditingPackage({ ...editingPackage, itinerary: parts });
                                                      inputEl.value = '';
                                                    }
                                                  }}
                                                  className="px-4 py-2 bg-[#4A9B7F]/10 hover:bg-[#4A9B7F]/20 border border-[#4A9B7F]/20 text-[#4A9B7F] rounded-xl text-xs font-bold uppercase transition-all cursor-pointer whitespace-nowrap"
                                                >
                                                  Add URL
                                                </button>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Tab Content 4: Wildlife Sights */}
                    {activeFormTab === 'wildlife' && (
                      <div className="space-y-6">
                        <div className="flex justify-between items-center border-b border-white/10 pb-4">
                          <h4 className="text-white font-bold font-serif text-lg">Wildlife Sights Highlights</h4>
                          <button
                            type="button"
                            onClick={() => {
                              const list = editingPackage.wildlife ? [...editingPackage.wildlife] : [];
                              list.push({
                                name: 'New Wildlife Animal',
                                image: ''
                              });
                              setEditingPackage({ ...editingPackage, wildlife: list });
                            }}
                            className="flex items-center gap-1.5 px-4 py-2 bg-[#4A9B7F]/10 hover:bg-[#4A9B7F]/20 border border-[#4A9B7F]/20 text-[#4A9B7F] rounded-xl text-xs font-bold uppercase transition-all"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Wildlife Sight
                          </button>
                        </div>

                        {(!editingPackage.wildlife || editingPackage.wildlife.length === 0) ? (
                          <div className="p-8 text-center bg-white/[0.01] border border-white/5 rounded-2xl text-white/40 text-xs">
                            No wildlife highlights defined. Click "Add Wildlife Sight" to list animals travelers might spot.
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {editingPackage.wildlife.map((item, index) => (
                              <div key={index} className="bg-white/[0.02] border border-white/10 rounded-3xl p-5 space-y-4 relative">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const list = [...(editingPackage.wildlife || [])];
                                    list.splice(index, 1);
                                    setEditingPackage({ ...editingPackage, wildlife: list });
                                  }}
                                  className="absolute top-4 right-4 text-red-400/50 hover:text-red-400 transition-colors"
                                >
                                  <X className="w-4 h-4" />
                                </button>

                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                                    Animal / Sight Name
                                  </label>
                                  <input
                                    type="text"
                                    value={item.name}
                                    onChange={(e) => {
                                      const list = [...(editingPackage.wildlife || [])];
                                      list[index] = { ...list[index], name: e.target.value };
                                      setEditingPackage({ ...editingPackage, wildlife: list });
                                    }}
                                    placeholder="e.g. Sri Lankan Leopard"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                                    required
                                  />
                                </div>

                                {/* Image upload */}
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                                    Animal Photo URL
                                  </label>
                                  <div className="flex items-center gap-4">
                                    <div className="relative w-20 aspect-square rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                                      {item.image ? (
                                        <Image
                                          src={item.image}
                                          alt={item.name}
                                          fill
                                          className="object-cover"
                                          unoptimized
                                        />
                                      ) : (
                                        <ImageIcon className="w-6 h-6 text-white/25" />
                                      )}
                                    </div>
                                    <div className="flex-1 space-y-2">
                                      <input
                                        type="file"
                                        onChange={(e) => handleWildlifeImageUpload(e, index)}
                                        className="hidden"
                                        id={`wildlife-img-input-${index}`}
                                        accept="image/*"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => document.getElementById(`wildlife-img-input-${index}`)?.click()}
                                        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white transition-all"
                                      >
                                        Upload Photo
                                      </button>
                                      <input
                                        type="text"
                                        value={item.image}
                                        onChange={(e) => {
                                          const list = [...(editingPackage.wildlife || [])];
                                          list[index] = { ...list[index], image: e.target.value };
                                          setEditingPackage({ ...editingPackage, wildlife: list });
                                        }}
                                        placeholder="Or enter URL..."
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </form>
                )}
              </div>
            ) : selectedMenu === 'inbound-packages' ? (
              /* Inbound Packages Display Panel */
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                  <div>
                    <h3 className="text-white font-serif font-bold text-2xl">Inbound Tour Packages</h3>
                    <p className="text-white/50 text-xs mt-1">
                      Client-provided inbound tour packages — {dummyInboundTours.length} packages loaded from inbound-details.md
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      setLoading(true);
                      try {
                        for (const tour of dummyInboundTours) {
                          const docRef = doc(db, 'packages', 'inbound', 'tours', tour.id);
                          await setDoc(docRef, tour);
                        }
                        showFeedback('success', `${dummyInboundTours.length} inbound packages pushed to Firestore successfully!`);
                      } catch (err: any) {
                        console.error(err);
                        showFeedback('error', 'Failed to push packages to Firestore.');
                      } finally {
                        setLoading(false);
                      }
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald hover:bg-emerald/80 text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald/20"
                  >
                    <Upload className="w-4 h-4" />
                    Push to Firestore
                  </button>
                </div>

                {/* Tour Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {dummyInboundTours.map((tour) => (
                    <div
                      key={tour.id}
                      className="bg-white/[0.02] border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all group"
                    >
                      {/* Image Header */}
                      <div className="relative h-48 overflow-hidden">
                        <div
                          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                          style={{ backgroundImage: `url(${tour.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-[#0a0a1a]/40 to-transparent" />
                        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                          <span className="bg-emerald/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                            {tour.category}
                          </span>
                          <span className="bg-black/60 backdrop-blur-md text-white/80 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/10">
                            {tour.tourType}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                          <div>
                            <p className="text-emerald text-[10px] font-bold uppercase tracking-widest mb-0.5">{tour.duration}</p>
                            <h4 className="font-serif text-white font-bold text-xl leading-tight">{tour.title}</h4>
                          </div>
                          <div className="text-right">
                            <p className="text-white/50 text-[10px]">from</p>
                            <p className="text-emerald font-bold text-lg">${tour.price}</p>
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 space-y-4">
                        <p className="text-white/70 text-sm leading-relaxed">{tour.description}</p>

                        {/* Key Destinations */}
                        {tour.keyDestinations && tour.keyDestinations.length > 0 && (
                          <div>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Key Destinations</p>
                            <div className="flex flex-wrap gap-1.5">
                              {tour.keyDestinations.map((dest) => (
                                <span
                                  key={dest}
                                  className="bg-white/5 border border-white/10 text-white/70 text-[10px] font-semibold px-2.5 py-1 rounded-full"
                                >
                                  {dest}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Highlights */}
                        {tour.highlights && tour.highlights.length > 0 && (
                          <div>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Highlights</p>
                            <ul className="space-y-1">
                              {tour.highlights.slice(0, 4).map((h) => (
                                <li key={h} className="flex items-start gap-2 text-white/60 text-xs">
                                  <CheckCircle className="w-3.5 h-3.5 text-emerald shrink-0 mt-0.5" />
                                  {h}
                                </li>
                              ))}
                              {tour.highlights.length > 4 && (
                                <li className="text-white/30 text-xs pl-5">+{tour.highlights.length - 4} more highlights...</li>
                              )}
                            </ul>
                          </div>
                        )}

                        {/* Itinerary Summary */}
                        {tour.itinerary && tour.itinerary.length > 0 && (
                          <div>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">
                              Itinerary — {tour.itinerary.length} Part{tour.itinerary.length > 1 ? 's' : ''}
                            </p>
                            <div className="space-y-1.5">
                              {tour.itinerary.map((part, pi) => (
                                <div key={pi} className="flex items-start gap-2">
                                  <span className="bg-emerald/20 text-emerald text-[9px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 mt-0.5">
                                    P{pi + 1}
                                  </span>
                                  <div>
                                    <p className="text-white/70 text-[10px] font-semibold leading-tight">{part.title}</p>
                                    <p className="text-white/35 text-[10px]">{part.days.length} day{part.days.length > 1 ? 's' : ''}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Includes / Excludes */}
                        <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
                          <div>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Includes</p>
                            <ul className="space-y-1">
                              {(tour.includes || []).slice(0, 3).map((inc, i) => (
                                <li key={i} className="flex items-start gap-1.5 text-[10px] text-white/50">
                                  <CheckCircle className="w-3 h-3 text-emerald shrink-0 mt-0.5" />
                                  {inc.split(':')[0]}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Excludes</p>
                            <ul className="space-y-1">
                              {(tour.excludes || []).slice(0, 3).map((exc, i) => (
                                <li key={i} className="flex items-start gap-1.5 text-[10px] text-white/50">
                                  <X className="w-3 h-3 text-red-400 shrink-0 mt-0.5" />
                                  {exc}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Wildlife / Attractions */}
                        {tour.wildlife && tour.wildlife.length > 0 && (
                          <div className="border-t border-white/5 pt-4">
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Attractions & Highlights</p>
                            <div className="flex gap-2">
                              {tour.wildlife.map((w) => (
                                <div key={w.name} className="relative flex-1 aspect-square rounded-xl overflow-hidden min-w-0">
                                  <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{ backgroundImage: `url(${w.image})` }}
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                  <p className="absolute bottom-1 left-1 right-1 text-white text-[8px] font-bold leading-tight text-center">
                                    {w.name}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Package ID Badge */}
                        <div className="border-t border-white/5 pt-3 flex items-center justify-between">
                          <span className="text-white/25 text-[10px] font-mono">ID: {tour.id}</span>
                          <span
                            className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                            style={{ backgroundColor: `${tour.color}22`, color: tour.color, border: `1px solid ${tour.color}44` }}
                          >
                            {tour.tourMood}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Info Notice */}
                <div className="bg-emerald/5 border border-emerald/20 rounded-2xl p-5 flex items-start gap-4">
                  <Sparkles className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                  <div>
                    <p className="text-emerald font-bold text-sm mb-1">About These Packages</p>
                    <p className="text-white/60 text-xs leading-relaxed">
                      These {dummyInboundTours.length} inbound packages are sourced from the client-provided
                      <span className="text-white/80 font-semibold"> inbound-details.md</span> file and stored in{' '}
                      <span className="text-white/80 font-semibold">lib/dummy_inbound_data.ts</span>. They are automatically
                      merged with the existing wildlife inbound tours and displayed on the website's tours section.
                      Use the <span className="text-emerald font-bold">Push to Firestore</span> button above to save them
                      to the database for full admin management via the <span className="text-white/80 font-semibold">Tour Packages</span> section.
                    </p>
                  </div>
                </div>
              </div>
            ) : selectedMenu === 'outbound-packages' ? (
              /* Outbound Packages Display Panel */
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                  <div>
                    <h3 className="text-white font-serif font-bold text-2xl">Outbound Tour Packages</h3>
                    <p className="text-white/50 text-xs mt-1">
                      Client-provided outbound tour packages — {dummyOutboundTours.length} packages loaded from outbound-details.md
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      setLoading(true);
                      try {
                        for (const tour of dummyOutboundTours) {
                          const docRef = doc(db, 'packages', 'outbound', 'tours', tour.id);
                          await setDoc(docRef, tour);
                        }
                        showFeedback('success', `${dummyOutboundTours.length} outbound packages pushed to Firestore successfully!`);
                      } catch (err: any) {
                        console.error(err);
                        showFeedback('error', 'Failed to push packages to Firestore.');
                      } finally {
                        setLoading(false);
                      }
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-emerald hover:bg-emerald/80 text-white rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald/20"
                  >
                    <Upload className="w-4 h-4" />
                    Push to Firestore
                  </button>
                </div>

                {/* Tour Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {dummyOutboundTours.map((tour) => (
                    <div
                      key={tour.id}
                      className="bg-white/[0.02] border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all group"
                    >
                      {/* Image Header */}
                      <div className="relative h-48 overflow-hidden">
                        <div
                          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                          style={{ backgroundImage: `url(${tour.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1a] via-[#0a0a1a]/40 to-transparent" />
                        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                          <span className="bg-emerald/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                            {tour.category}
                          </span>
                          <span className="bg-black/60 backdrop-blur-md text-white/80 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/10">
                            {tour.tourType}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                          <div>
                            <p className="text-emerald text-[10px] font-bold uppercase tracking-widest mb-0.5">{tour.duration}</p>
                            <h4 className="font-serif text-white font-bold text-xl leading-tight">{tour.title}</h4>
                          </div>
                          <div className="text-right">
                            <p className="text-white/50 text-[10px]">from</p>
                            <p className="text-emerald font-bold text-lg">LKR {tour.price?.toLocaleString() || tour.price}</p>
                          </div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 space-y-4">
                        <p className="text-white/70 text-sm leading-relaxed">{tour.description}</p>

                        {/* Key Destinations */}
                        {tour.keyDestinations && tour.keyDestinations.length > 0 && (
                          <div>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Key Destinations</p>
                            <div className="flex flex-wrap gap-1.5">
                              {tour.keyDestinations.map((dest) => (
                                <span
                                  key={dest}
                                  className="bg-white/5 border border-white/10 text-white/70 text-[10px] font-semibold px-2.5 py-1 rounded-full"
                                >
                                  {dest}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Highlights */}
                        {tour.highlights && tour.highlights.length > 0 && (
                          <div>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Highlights</p>
                            <ul className="space-y-1">
                              {tour.highlights.slice(0, 4).map((h) => (
                                <li key={h} className="flex items-start gap-2 text-white/60 text-xs">
                                  <CheckCircle className="w-3.5 h-3.5 text-emerald shrink-0 mt-0.5" />
                                  {h}
                                </li>
                              ))}
                              {tour.highlights.length > 4 && (
                                <li className="text-white/30 text-xs pl-5">+{tour.highlights.length - 4} more highlights...</li>
                              )}
                            </ul>
                          </div>
                        )}

                        {/* Itinerary Summary */}
                        {tour.itinerary && tour.itinerary.length > 0 && (
                          <div>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">
                              Itinerary — {tour.itinerary.length} Part{tour.itinerary.length > 1 ? 's' : ''}
                            </p>
                            <div className="space-y-1.5">
                              {tour.itinerary.map((part, pi) => (
                                <div key={pi} className="flex items-start gap-2">
                                  <span className="bg-emerald/20 text-emerald text-[9px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 mt-0.5">
                                    P{pi + 1}
                                  </span>
                                  <div>
                                    <p className="text-white/70 text-[10px] font-semibold leading-tight">{part.title}</p>
                                    <p className="text-white/35 text-[10px]">{part.days.length} day{part.days.length > 1 ? 's' : ''}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Includes / Excludes */}
                        <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
                          <div>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Includes</p>
                            <ul className="space-y-1">
                              {(tour.includes || []).slice(0, 3).map((inc, i) => (
                                <li key={i} className="flex items-start gap-1.5 text-[10px] text-white/50">
                                  <CheckCircle className="w-3 h-3 text-emerald shrink-0 mt-0.5" />
                                  {inc.split(':')[0]}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-2">Excludes</p>
                            <ul className="space-y-1">
                              {(tour.excludes || []).slice(0, 3).map((exc, i) => (
                                <li key={i} className="flex items-start gap-1.5 text-[10px] text-white/50">
                                  <X className="w-3 h-3 text-red-400 shrink-0 mt-0.5" />
                                  {exc}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Package ID Badge */}
                        <div className="border-t border-white/5 pt-3 flex items-center justify-between">
                          <span className="text-white/25 text-[10px] font-mono">ID: {tour.id}</span>
                          <span
                            className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                            style={{ backgroundColor: `${tour.color}22`, color: tour.color, border: `1px solid ${tour.color}44` }}
                          >
                            {tour.tourMood}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Info Notice */}
                <div className="bg-emerald/5 border border-emerald/20 rounded-2xl p-5 flex items-start gap-4">
                  <Sparkles className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                  <div>
                    <p className="text-emerald font-bold text-sm mb-1">About These Packages</p>
                    <p className="text-white/60 text-xs leading-relaxed">
                      These {dummyOutboundTours.length} outbound packages are sourced from the client-provided
                      <span className="text-white/80 font-semibold"> outbound-details.md</span> file and stored in{' '}
                      <span className="text-white/80 font-semibold">lib/dummy_outbound_data.ts</span>. They are automatically
                      merged with the existing outbound tours and displayed on the website's tours section.
                      Use the <span className="text-emerald font-bold">Push to Firestore</span> button above to save them
                      to the database for full admin management via the <span className="text-white/80 font-semibold">Tour Packages</span> section.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* Hero Form */
              <div className="space-y-8">
                {/* Default Hero Type Selection */}
                <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                  <div>
                    <h3 className="font-bold text-sm">Default Hero View</h3>
                    <p className="text-white/50 text-xs mt-0.5">
                      Select which section should load first when users visit the website
                    </p>
                  </div>
                  <div className="flex bg-black/40 rounded-full p-1 border border-white/10">
                    <button
                      type="button"
                      onClick={async () => {
                        setDefaultHero('inbound');
                        await setDoc(doc(db, 'hero_settings', 'global'), { defaultType: 'inbound' }, { merge: true });
                        showFeedback('success', 'Default hero set to Inbound');
                      }}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase transition-all ${defaultHero === 'inbound' ? 'bg-[#4A9B7F] text-white' : 'text-white/50 hover:text-white'
                        }`}
                    >
                      Inbound
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        setDefaultHero('outbound');
                        await setDoc(doc(db, 'hero_settings', 'global'), { defaultType: 'outbound' }, { merge: true });
                        showFeedback('success', 'Default hero set to Outbound');
                      }}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase transition-all ${defaultHero === 'outbound' ? 'bg-[#E07B45] text-white' : 'text-white/50 hover:text-white'
                        }`}
                    >
                      Outbound
                    </button>
                  </div>
                </div>

                {/* Default Toggle Section */}
                <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                  <div>
                    <h3 className="font-bold text-sm">Default Data Settings</h3>
                    <p className="text-white/50 text-xs mt-0.5">
                      Use standard hardcoded frontend values instead of customized fields
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.useDefault}
                      onChange={(e) => setSettings({ ...settings, useDefault: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4A9B7F]"></div>
                  </label>
                </div>

                {/* Form fields - disabled if default data is active */}
                <div className={`space-y-6 transition-opacity duration-300 ${settings.useDefault ? 'opacity-40 pointer-events-none' : ''}`}>

                  {/* Text Header inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                        Main Title
                      </label>
                      <input
                        type="text"
                        value={settings.mainHeader}
                        onChange={(e) => setSettings({ ...settings, mainHeader: e.target.value.toUpperCase() })}
                        placeholder="e.g. THE WILDLIFE"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                        Subtitle Accent
                      </label>
                      <input
                        type="text"
                        value={settings.subHeading}
                        onChange={(e) => setSettings({ ...settings, subHeading: e.target.value.toUpperCase() })}
                        placeholder="e.g. OF SRI LANKA"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                      />
                    </div>
                  </div>

                  {/* Description Input */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Description
                    </label>
                    <textarea
                      value={settings.description}
                      onChange={(e) => setSettings({ ...settings, description: e.target.value })}
                      placeholder="e.g. Discover the extraordinary biodiversity..."
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                    />
                  </div>

                  {/* Tabs Toggle for Images */}
                  <div className="border-t border-white/10 pt-6">
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex bg-white/5 border border-white/5 rounded-full p-1">
                        <button
                          type="button"
                          onClick={() => setImageTab('desktop')}
                          className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${imageTab === 'desktop' ? 'bg-emerald text-white' : 'text-white/50 hover:text-white/80'
                            }`}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Desktop Assets
                        </button>
                        <button
                          type="button"
                          onClick={() => setImageTab('mobile')}
                          className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${imageTab === 'mobile' ? 'bg-emerald text-white' : 'text-white/50 hover:text-white/80'
                            }`}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Mobile Assets
                        </button>
                      </div>

                      <span className="text-white/40 text-xs font-bold">
                        {activeImages.length} / 10 images
                      </span>
                    </div>

                    {/* Upload Box */}
                    <div
                      onClick={() => activeImages.length < 10 && fileInputRef.current?.click()}
                      className={`border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all hover:border-emerald/50 hover:bg-white/[0.01] ${activeImages.length >= 10 ? 'opacity-40 cursor-not-allowed' : ''
                        }`}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        className="hidden"
                        disabled={uploading || activeImages.length >= 10}
                      />

                      {uploading ? (
                        <div className="flex flex-col items-center gap-3">
                          <Loader2 className="w-8 h-8 text-emerald animate-spin" />
                          <span className="text-sm font-semibold">Uploading to Cloudinary...</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-3 text-center">
                          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/60">
                            <Upload className="w-6 h-6" />
                          </div>
                          <div>
                            <span className="text-sm font-bold text-white block">
                              Click to upload image
                            </span>
                            <span className="text-white/40 text-xs mt-1 block">
                              Supports JPG, PNG, WEBP. Max 10 images.
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Uploaded Images Grid */}
                    {activeImages.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                        {activeImages.map((imgUrl, index) => (
                          <div key={index} className="relative aspect-video rounded-xl overflow-hidden group border border-white/5">
                            <Image
                              src={imgUrl}
                              alt={`${imageTab} asset ${index + 1}`}
                              fill
                              sizes="(max-width: 768px) 50vw, 25vw"
                              className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleDeleteImage(index)}
                                className="w-8 h-8 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center text-white transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Create/Edit Outbound Banner Popup Modal */}
        {isBannerModalOpen && bannerEditItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/90 backdrop-blur-md p-4 overflow-y-auto">
            <div className="bg-[#0b1329] border border-white/10 rounded-[2.5rem] w-full max-w-4xl p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative my-8">
              <button
                type="button"
                onClick={() => setIsBannerModalOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-6 flex items-center gap-2">
                {outboundBannerConfig.banners.some(b => b.id === bannerEditItem.id) ? 'Edit Destination Banner' : 'Create Destination Banner'}
              </h3>

              <div className="space-y-6">
                {/* Title, Button Text & Badge */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Country / Destination Title
                    </label>
                    <input
                      type="text"
                      value={bannerEditItem.title}
                      onChange={(e) => setBannerEditItem({ ...bannerEditItem, title: e.target.value })}
                      placeholder="e.g. Singapore"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Explore Button Text
                    </label>
                    <input
                      type="text"
                      value={bannerEditItem.buttonText}
                      onChange={(e) => setBannerEditItem({ ...bannerEditItem, buttonText: e.target.value })}
                      placeholder="e.g. Explore Singapore Packages"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                        Badge Value
                      </label>
                      <input
                        type="text"
                        value={bannerEditItem.badgeValue}
                        onChange={(e) => setBannerEditItem({ ...bannerEditItem, badgeValue: e.target.value })}
                        placeholder="e.g. 26 or Top"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold text-center text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                        Badge Label
                      </label>
                      <input
                        type="text"
                        value={bannerEditItem.badgeLabel}
                        onChange={(e) => setBannerEditItem({ ...bannerEditItem, badgeLabel: e.target.value })}
                        placeholder="e.g. Atolls to Explore"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={4}
                    value={bannerEditItem.description}
                    onChange={(e) => setBannerEditItem({ ...bannerEditItem, description: e.target.value })}
                    placeholder="Discover the Garden City where futuristic architecture meets..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm leading-relaxed"
                  />
                </div>

                {/* Features / Sub items builder */}
                <div className="border-t border-white/10 pt-6">
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Sub Items / Key Features
                  </label>
                  <div className="flex gap-3 mb-4">
                    <input
                      type="text"
                      value={newSubItem}
                      onChange={(e) => setNewSubItem(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (newSubItem.trim()) {
                            setBannerEditItem({
                              ...bannerEditItem,
                              features: [...bannerEditItem.features, newSubItem.trim()]
                            });
                            setNewSubItem('');
                          }
                        }
                      }}
                      placeholder="Enter a sub item (e.g. Crystal Waters) and press Enter or click Add"
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newSubItem.trim()) {
                          setBannerEditItem({
                            ...bannerEditItem,
                            features: [...bannerEditItem.features, newSubItem.trim()]
                          });
                          setNewSubItem('');
                        }
                      }}
                      className="bg-emerald/20 hover:bg-emerald/30 border border-emerald/30 text-emerald-light px-6 rounded-xl flex items-center justify-center font-bold text-xs uppercase tracking-wider transition-all"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {bannerEditItem.features.length === 0 ? (
                      <span className="text-white/30 text-xs italic">No sub items added yet. Add at least one.</span>
                    ) : (
                      bannerEditItem.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full pl-3 pr-1.5 py-1 text-xs animate-fadeIn">
                          <span className="text-white/80">{feat}</span>
                          <button
                            type="button"
                            onClick={() => {
                              const newFeatures = bannerEditItem.features.filter((_, fIdx) => fIdx !== idx);
                              setBannerEditItem({ ...bannerEditItem, features: newFeatures });
                            }}
                            className="w-5 h-5 rounded-full bg-white/10 hover:bg-red-500/80 hover:text-white flex items-center justify-center text-white/50 transition-all"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Media Uploaders */}
                <div className="border-t border-white/10 pt-6 space-y-6">
                  <h4 className="text-white/60 text-xs font-bold uppercase tracking-wider">Destination Images</h4>

                  <input
                    type="file"
                    ref={bannerFileInputRef}
                    onChange={handleBannerImageUpload}
                    className="hidden"
                    accept="image/*"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Main Background Image */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                        Main Background Image (Optional)
                      </label>
                      <div
                        onClick={() => {
                          if (!uploading) {
                            setBannerUploadTarget('main');
                            bannerFileInputRef.current?.click();
                          }
                        }}
                        className="relative aspect-video rounded-2xl border border-dashed border-white/20 hover:border-emerald/50 bg-white/[0.01] hover:bg-white/[0.03] transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center group"
                      >
                        {uploading && bannerUploadTarget === 'main' ? (
                          <div className="flex flex-col items-center justify-center p-4">
                            <Loader2 className="w-6 h-6 text-emerald animate-spin mb-2" />
                            <span className="text-[10px] text-white/50">Uploading...</span>
                          </div>
                        ) : bannerEditItem.mainbgImage ? (
                          <>
                            <Image src={bannerEditItem.mainbgImage} alt="Main bg" fill className="object-cover" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <Camera className="w-5 h-5 text-white" />
                              <span className="text-xs text-white font-semibold">Change Image</span>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4 text-center">
                            <Upload className="w-6 h-6 text-white/30 group-hover:text-emerald mb-2 transition-colors" />
                            <span className="text-xs font-semibold text-white/60 group-hover:text-white transition-colors">Upload Background</span>
                            <span className="text-[10px] text-white/40 mt-1">Fallback to standard gradient if empty</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Image Card 1 */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                        Card Image 1 (Top Blob) *
                      </label>
                      <div
                        onClick={() => {
                          if (!uploading) {
                            setBannerUploadTarget('card1');
                            bannerFileInputRef.current?.click();
                          }
                        }}
                        className="relative aspect-video rounded-2xl border border-dashed border-white/20 hover:border-emerald/50 bg-white/[0.01] hover:bg-white/[0.03] transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center group"
                      >
                        {uploading && bannerUploadTarget === 'card1' ? (
                          <div className="flex flex-col items-center justify-center p-4">
                            <Loader2 className="w-6 h-6 text-emerald animate-spin mb-2" />
                            <span className="text-[10px] text-white/50">Uploading...</span>
                          </div>
                        ) : bannerEditItem.images[0] ? (
                          <>
                            <Image src={bannerEditItem.images[0]} alt="Card 1" fill className="object-cover" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <Camera className="w-5 h-5 text-white" />
                              <span className="text-xs text-white font-semibold">Change Image</span>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4 text-center">
                            <Upload className="w-6 h-6 text-white/30 group-hover:text-emerald mb-2 transition-colors" />
                            <span className="text-xs font-semibold text-white/60 group-hover:text-white transition-colors">Upload Card 1</span>
                            <span className="text-[10px] text-red-400 mt-1">Required</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Image Card 2 */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                        Card Image 2 (Bottom Blob) *
                      </label>
                      <div
                        onClick={() => {
                          if (!uploading) {
                            setBannerUploadTarget('card2');
                            bannerFileInputRef.current?.click();
                          }
                        }}
                        className="relative aspect-video rounded-2xl border border-dashed border-white/20 hover:border-emerald/50 bg-white/[0.01] hover:bg-white/[0.03] transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center group"
                      >
                        {uploading && bannerUploadTarget === 'card2' ? (
                          <div className="flex flex-col items-center justify-center p-4">
                            <Loader2 className="w-6 h-6 text-emerald animate-spin mb-2" />
                            <span className="text-[10px] text-white/50">Uploading...</span>
                          </div>
                        ) : bannerEditItem.images[1] ? (
                          <>
                            <Image src={bannerEditItem.images[1]} alt="Card 2" fill className="object-cover" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <Camera className="w-5 h-5 text-white" />
                              <span className="text-xs text-white font-semibold">Change Image</span>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4 text-center">
                            <Upload className="w-6 h-6 text-white/30 group-hover:text-emerald mb-2 transition-colors" />
                            <span className="text-xs font-semibold text-white/60 group-hover:text-white transition-colors">Upload Card 2</span>
                            <span className="text-[10px] text-red-400 mt-1">Required</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modal Buttons */}
                <div className="flex justify-end gap-3 border-t border-white/10 pt-6 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsBannerModalOpen(false)}
                    className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white rounded-full font-bold text-sm transition-all border border-white/10"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      // Validations
                      if (!bannerEditItem.title.trim()) {
                        alert('Please enter a Country/Destination Title');
                        return;
                      }
                      if (!bannerEditItem.description.trim()) {
                        alert('Please enter a description');
                        return;
                      }
                      if (!bannerEditItem.images[0] || !bannerEditItem.images[1]) {
                        alert('Please upload both Card 1 and Card 2 images');
                        return;
                      }
                      if (bannerEditItem.features.length === 0) {
                        alert('Please add at least one sub item/feature');
                        return;
                      }

                      // Update the banners collection list
                      const existingIdx = outboundBannerConfig.banners.findIndex(b => b.id === bannerEditItem.id);
                      let newBanners = [...outboundBannerConfig.banners];
                      if (existingIdx !== -1) {
                        newBanners[existingIdx] = bannerEditItem;
                      } else {
                        newBanners.push(bannerEditItem);
                      }

                      setOutboundBannerConfig({
                        ...outboundBannerConfig,
                        banners: newBanners
                      });
                      setIsBannerModalOpen(false);
                      showFeedback('success', `Destination banner ${bannerEditItem.title} added (Save changes to apply).`);
                    }}
                    className="px-6 py-3 bg-[#4A9B7F] hover:bg-[#3A7A63] text-white rounded-full font-bold text-sm shadow-lg shadow-[#4A9B7F]/20 transition-all"
                  >
                    Confirm & Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Create/Edit Testimonial Popup Modal */}
        {isTestimonialModalOpen && testimonialEditItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/90 backdrop-blur-md p-4 overflow-y-auto">
            <div className="bg-[#0b1329] border border-white/10 rounded-[2.5rem] w-full max-w-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative my-8">
              <button
                type="button"
                onClick={() => setIsTestimonialModalOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-6">
                {testimonialsConfig.testimonials.some(t => t.id === testimonialEditItem.id) ? 'Edit Testimonial' : 'Create Testimonial'}
              </h3>

              <div className="space-y-6">
                {/* Profile Image */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Profile Image
                  </label>
                  <div className="flex items-center gap-6">
                    <div className="relative w-20 h-20 rounded-full overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      {testimonialEditItem.profileImage ? (
                        <Image
                          src={testimonialEditItem.profileImage}
                          alt="Testimonial profile"
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <User className="w-8 h-8 text-white/35" />
                      )}
                      {uploading && (
                        <div className="absolute inset-0 bg-[#020617]/75 flex items-center justify-center">
                          <Loader2 className="w-5 h-5 text-emerald animate-spin" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <input
                        type="file"
                        ref={testimonialFileInputRef}
                        onChange={handleTestimonialImageUpload}
                        className="hidden"
                        accept="image/*"
                      />
                      <button
                        type="button"
                        onClick={() => testimonialFileInputRef.current?.click()}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Upload Image
                      </button>
                      <p className="text-white/40 text-[10px]">
                        Recommended: Square image (PNG or JPG). Max size 5MB.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Name & Country */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Client Name
                    </label>
                    <input
                      type="text"
                      value={testimonialEditItem.name}
                      onChange={(e) => setTestimonialEditItem({ ...testimonialEditItem, name: e.target.value })}
                      placeholder="e.g. Santhosh Anand"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Country
                    </label>
                    <input
                      type="text"
                      value={testimonialEditItem.country}
                      onChange={(e) => setTestimonialEditItem({ ...testimonialEditItem, country: e.target.value })}
                      placeholder="e.g. India"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                </div>

                {/* Rating & Review */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Rating
                    </label>
                    <select
                      value={testimonialEditItem.rating}
                      onChange={(e) => setTestimonialEditItem({ ...testimonialEditItem, rating: parseInt(e.target.value) })}
                      className="w-full bg-[#0a1628] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald transition-colors font-semibold"
                    >
                      <option value={5}>5 Stars</option>
                      <option value={4}>4 Stars</option>
                      <option value={3}>3 Stars</option>
                      <option value={2}>2 Stars</option>
                      <option value={1}>1 Star</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Review
                    </label>
                    <textarea
                      value={testimonialEditItem.review}
                      onChange={(e) => setTestimonialEditItem({ ...testimonialEditItem, review: e.target.value })}
                      placeholder="Type the client review here..."
                      rows={4}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                    />
                  </div>
                </div>

                {/* Confirm Buttons */}
                <div className="flex justify-end gap-3 border-t border-white/5 pt-6 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsTestimonialModalOpen(false)}
                    className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold text-sm transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!testimonialEditItem.name || !testimonialEditItem.review) {
                        alert('Please enter a client name and review.');
                        return;
                      }

                      const existingIdx = testimonialsConfig.testimonials.findIndex(t => t.id === testimonialEditItem.id);
                      let newTestimonials = [...testimonialsConfig.testimonials];
                      if (existingIdx !== -1) {
                        newTestimonials[existingIdx] = testimonialEditItem;
                      } else {
                        newTestimonials.push(testimonialEditItem);
                      }

                      setTestimonialsConfig({
                        ...testimonialsConfig,
                        testimonials: newTestimonials
                      });
                      setIsTestimonialModalOpen(false);
                      showFeedback('success', `Testimonial by ${testimonialEditItem.name} added (Save changes to apply).`);
                    }}
                    className="px-6 py-3 bg-[#4A9B7F] hover:bg-[#3A7A63] text-white rounded-full font-bold text-sm shadow-lg shadow-[#4A9B7F]/20 transition-all"
                  >
                    Confirm & Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Create/Edit Gallery Popup Modal */}
        {isGalleryModalOpen && galleryEditItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/90 backdrop-blur-md p-4 overflow-y-auto">
            <div className="bg-[#0b1329] border border-white/10 rounded-[2.5rem] w-full max-w-2xl p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative my-8">
              <button
                type="button"
                onClick={() => setIsGalleryModalOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-6">
                {galleryConfig.images.some(img => img.id === galleryEditItem.id) ? 'Edit Gallery Item' : 'Create Gallery Item'}
              </h3>

              <div className="space-y-6">
                {/* Image Upload / Input */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Gallery Image
                  </label>
                  <div className="flex items-center gap-6">
                    <div className="relative w-32 aspect-video rounded-xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      {galleryEditItem.url ? (
                        <Image
                          src={galleryEditItem.url}
                          alt="Gallery item preview"
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <ImageIcon className="w-8 h-8 text-white/35" />
                      )}
                      {uploading && (
                        <div className="absolute inset-0 bg-[#020617]/75 flex items-center justify-center">
                          <Loader2 className="w-5 h-5 text-emerald animate-spin" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-2 flex-1">
                      <input
                        type="file"
                        ref={galleryFileInputRef}
                        onChange={handleGalleryImageUpload}
                        className="hidden"
                        accept="image/*"
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => galleryFileInputRef.current?.click()}
                          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          Upload Image
                        </button>
                      </div>
                      <p className="text-white/40 text-[10px]">
                        Recommended: High resolution landscape image (PNG or JPG). Max size 5MB.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Direct Image URL input */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Or Image URL
                  </label>
                  <input
                    type="text"
                    value={galleryEditItem.url}
                    onChange={(e) => setGalleryEditItem({ ...galleryEditItem, url: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                  />
                </div>

                {/* Title & Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      value={galleryEditItem.title}
                      onChange={(e) => setGalleryEditItem({ ...galleryEditItem, title: e.target.value })}
                      placeholder="e.g. Sri Lankan Leopard"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={galleryEditItem.location}
                      onChange={(e) => setGalleryEditItem({ ...galleryEditItem, location: e.target.value })}
                      placeholder="e.g. Yala National Park"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                </div>

                {/* Category Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Category
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                      value={(galleryConfig.categories || ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari']).includes(galleryEditItem.category) ? galleryEditItem.category : 'Custom'}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val !== 'Custom') {
                          setGalleryEditItem({ ...galleryEditItem, category: val });
                        }
                      }}
                      className="w-full bg-[#0a1628] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald transition-colors font-semibold"
                    >
                      {(galleryConfig.categories || ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari']).map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                      <option value="Custom">Custom / Other Category...</option>
                    </select>

                    {(!(galleryConfig.categories || ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari']).includes(galleryEditItem.category) || galleryEditItem.category === 'Custom') && (
                      <input
                        type="text"
                        value={galleryEditItem.category === 'Custom' ? '' : galleryEditItem.category}
                        onChange={(e) => setGalleryEditItem({ ...galleryEditItem, category: e.target.value })}
                        placeholder="Type custom category..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                      />
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Description
                  </label>
                  <textarea
                    value={galleryEditItem.description}
                    onChange={(e) => setGalleryEditItem({ ...galleryEditItem, description: e.target.value })}
                    placeholder="Type a brief description..."
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                  />
                </div>

                {/* Confirm Buttons */}
                <div className="flex justify-end gap-3 border-t border-white/5 pt-6 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsGalleryModalOpen(false)}
                    className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold text-sm transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!galleryEditItem.url || !galleryEditItem.title || !galleryEditItem.category) {
                        alert('Please enter an image, title, and category.');
                        return;
                      }

                      const existingIdx = galleryConfig.images.findIndex(img => img.id === galleryEditItem.id);
                      let newImages = [...galleryConfig.images];
                      if (existingIdx !== -1) {
                        newImages[existingIdx] = galleryEditItem;
                      } else {
                        newImages.push(galleryEditItem);
                      }

                      const currentCats = galleryConfig.categories || ['Wild Animals', 'Beaches', 'Waterfalls', 'Safari'];
                      const updatedCats = currentCats.includes(galleryEditItem.category)
                        ? currentCats
                        : [...currentCats, galleryEditItem.category];

                      setGalleryConfig({
                        ...galleryConfig,
                        images: newImages,
                        categories: updatedCats
                      });
                      setIsGalleryModalOpen(false);
                      showFeedback('success', `Gallery item "${galleryEditItem.title}" updated (Save changes to apply).`);
                    }}
                    className="px-6 py-3 bg-[#4A9B7F] hover:bg-[#3A7A63] text-white rounded-full font-bold text-sm shadow-lg shadow-[#4A9B7F]/20 transition-all"
                  >
                    Confirm & Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Create/Edit Blog Popup Modal */}
        {isBlogModalOpen && blogEditItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/90 backdrop-blur-md p-4 overflow-y-auto">
            <div className="bg-[#0b1329] border border-white/10 rounded-[2.5rem] w-full max-w-4xl p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative my-8">
              <button
                type="button"
                onClick={() => {
                  setIsBlogModalOpen(false);
                  setBlogEditItem(null);
                }}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-6">
                {blogArticles.some(art => art.id === blogEditItem.id) ? 'Edit Blog Article' : 'Create Blog Article'}
              </h3>

              <form onSubmit={handleSaveBlogArticle} className="space-y-6">
                {/* ID / Slug */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Article Slug / ID (URL part, lowercase & hyphens, e.g. 'tips-wildlife-sri-lanka')
                  </label>
                  <input
                    type="text"
                    required
                    disabled={blogArticles.some(art => art.id === blogEditItem.id)}
                    value={blogEditItem.id}
                    onChange={(e) => setBlogEditItem({ ...blogEditItem, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                    placeholder="tips-wildlife-sri-lanka"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold disabled:opacity-50"
                  />
                </div>

                {/* Title & Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      required
                      value={blogEditItem.title}
                      onChange={(e) => setBlogEditItem({ ...blogEditItem, title: e.target.value })}
                      placeholder="Article Title"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Category
                    </label>
                    <select
                      value={blogEditItem.category}
                      onChange={(e) => setBlogEditItem({ ...blogEditItem, category: e.target.value })}
                      className="w-full bg-[#0a1628] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald transition-colors font-semibold"
                    >
                      <option value="Wildlife">Wildlife</option>
                      <option value="Photography">Photography</option>
                      <option value="Travel Tips">Travel Tips</option>
                      <option value="Conservation">Conservation</option>
                    </select>
                  </div>
                </div>

                {/* Date & Read Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={blogEditItem.date}
                      onChange={(e) => setBlogEditItem({ ...blogEditItem, date: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                      Read Time (e.g. '8 min read')
                    </label>
                    <input
                      type="text"
                      required
                      value={blogEditItem.readTime}
                      onChange={(e) => setBlogEditItem({ ...blogEditItem, readTime: e.target.value })}
                      placeholder="e.g. 8 min read"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                    />
                  </div>
                </div>

                {/* Excerpt */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Short Excerpt (Summary for the listing page)
                  </label>
                  <textarea
                    required
                    value={blogEditItem.excerpt}
                    onChange={(e) => setBlogEditItem({ ...blogEditItem, excerpt: e.target.value })}
                    placeholder="Briefly describe what this blog post is about..."
                    rows={2}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm font-medium"
                  />
                </div>

                {/* Main Blog Cover Image */}
                <div className="border-t border-white/10 pt-6">
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-4">
                    Blog Cover Image
                  </label>
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="relative w-40 aspect-video rounded-xl overflow-hidden border border-white/10 shrink-0 bg-white/5 flex items-center justify-center">
                      {blogEditItem.image ? (
                        <Image
                          src={blogEditItem.image}
                          alt="Cover Preview"
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <ImageIcon className="w-8 h-8 text-white/20" />
                      )}
                      {uploading && (
                        <div className="absolute inset-0 bg-black/55 flex items-center justify-center">
                          <Loader2 className="w-6 h-6 text-emerald animate-spin" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 w-full space-y-4">
                      <input
                        type="file"
                        ref={blogFileInputRef}
                        onChange={handleBlogCoverUpload}
                        className="hidden"
                        accept="image/*"
                      />
                      <button
                        type="button"
                        onClick={() => blogFileInputRef.current?.click()}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Upload Cover Image
                      </button>

                      <input
                        type="text"
                        value={blogEditItem.image}
                        onChange={(e) => setBlogEditItem({ ...blogEditItem, image: e.target.value })}
                        placeholder="Or enter direct Image URL..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm font-semibold"
                      />
                    </div>
                  </div>
                </div>

                {/* Author Info */}
                <div className="border-t border-white/10 pt-6">
                  <h4 className="text-white font-bold text-sm mb-4">Author Details</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                        Author Name
                      </label>
                      <input
                        type="text"
                        required
                        value={blogEditItem.author.name}
                        onChange={(e) => setBlogEditItem({
                          ...blogEditItem,
                          author: { ...blogEditItem.author, name: e.target.value }
                        })}
                        placeholder="e.g. Kavinda Perera"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                        Author Role / Subtitle
                      </label>
                      <input
                        type="text"
                        required
                        value={blogEditItem.author.role}
                        onChange={(e) => setBlogEditItem({
                          ...blogEditItem,
                          author: { ...blogEditItem.author, role: e.target.value }
                        })}
                        placeholder="e.g. Head Naturalist"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors font-semibold"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/10 shrink-0 bg-white/5 flex items-center justify-center">
                      {blogEditItem.author.avatar ? (
                        <Image
                          src={blogEditItem.author.avatar}
                          alt="Avatar Preview"
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <User className="w-6 h-6 text-white/20" />
                      )}
                    </div>

                    <div className="flex-1 w-full space-y-3">
                      <input
                        type="file"
                        ref={authorAvatarFileInputRef}
                        onChange={handleBlogAuthorAvatarUpload}
                        className="hidden"
                        accept="image/*"
                      />
                      <button
                        type="button"
                        onClick={() => authorAvatarFileInputRef.current?.click()}
                        className="flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-wider text-white transition-all"
                      >
                        <Upload className="w-3 h-3" />
                        Upload Avatar
                      </button>

                      <input
                        type="text"
                        value={blogEditItem.author.avatar}
                        onChange={(e) => setBlogEditItem({
                          ...blogEditItem,
                          author: { ...blogEditItem.author, avatar: e.target.value }
                        })}
                        placeholder="Or enter direct avatar URL..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-xs font-semibold"
                      />
                    </div>
                  </div>
                </div>

                {/* Introduction Paragraph */}
                <div className="border-t border-white/10 pt-6">
                  <label className="block text-xs font-bold uppercase tracking-wider text-white/60 mb-2">
                    Introduction Paragraph (Displays larger at start of the post)
                  </label>
                  <textarea
                    required
                    value={blogEditItem.introduction}
                    onChange={(e) => setBlogEditItem({ ...blogEditItem, introduction: e.target.value })}
                    placeholder="Enter the opening paragraph that sets the stage..."
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm font-medium"
                  />
                </div>

                {/* Content Sections Editor */}
                <div className="border-t border-white/10 pt-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-white font-bold text-sm">Article Body Content Sections</h4>
                    <p className="text-white/45 text-xs">Reorder or add paragraph, heading, quote, or list blocks.</p>
                  </div>

                  <div className="space-y-6">
                    {blogEditItem.content.map((sec, idx) => (
                      <div key={idx} className="bg-white/[0.02] border border-white/10 rounded-2xl p-4 space-y-3 relative group">
                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-white/30 text-xs font-bold bg-white/5 px-2.5 py-1 rounded-md">
                              Section #{idx + 1}
                            </span>
                            <select
                              value={sec.type}
                              onChange={(e) => {
                                const newContent = [...blogEditItem.content];
                                newContent[idx] = {
                                  type: e.target.value as any,
                                  value: e.target.value === 'list' ? [''] : ''
                                };
                                setBlogEditItem({ ...blogEditItem, content: newContent });
                              }}
                              className="bg-[#0a1628] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-emerald font-semibold"
                            >
                              <option value="paragraph">Paragraph</option>
                              <option value="heading">Sub-Heading</option>
                              <option value="quote">Pull Quote</option>
                              <option value="list">Bullet List</option>
                            </select>
                          </div>

                          <div className="flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => {
                                const newContent = [...blogEditItem.content];
                                const temp = newContent[idx];
                                newContent[idx] = newContent[idx - 1];
                                newContent[idx - 1] = temp;
                                setBlogEditItem({ ...blogEditItem, content: newContent });
                              }}
                              className="w-7 h-7 bg-white/5 hover:bg-white/10 text-white rounded-lg flex items-center justify-center transition-all disabled:opacity-30"
                            >
                              <ChevronUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === blogEditItem.content.length - 1}
                              onClick={() => {
                                const newContent = [...blogEditItem.content];
                                const temp = newContent[idx];
                                newContent[idx] = newContent[idx + 1];
                                newContent[idx + 1] = temp;
                                setBlogEditItem({ ...blogEditItem, content: newContent });
                              }}
                              className="w-7 h-7 bg-white/5 hover:bg-white/10 text-white rounded-lg flex items-center justify-center transition-all disabled:opacity-30"
                            >
                              <ChevronDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={blogEditItem.content.length === 1}
                              onClick={() => {
                                const newContent = blogEditItem.content.filter((_, sIdx) => sIdx !== idx);
                                setBlogEditItem({ ...blogEditItem, content: newContent });
                              }}
                              className="w-7 h-7 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-lg flex items-center justify-center transition-all disabled:opacity-30"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {sec.type !== 'list' ? (
                          <textarea
                            required
                            value={sec.value as string}
                            onChange={(e) => {
                              const newContent = [...blogEditItem.content];
                              newContent[idx] = { ...newContent[idx], value: e.target.value };
                              setBlogEditItem({ ...blogEditItem, content: newContent });
                            }}
                            placeholder={
                              sec.type === 'heading'
                                ? 'Enter heading text...'
                                : sec.type === 'quote'
                                ? 'Enter inspiring blockquote...'
                                : 'Enter paragraph text...'
                            }
                            rows={sec.type === 'heading' ? 1 : 3}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                          />
                        ) : (
                          <div className="space-y-1.5">
                            <textarea
                              required
                              value={Array.isArray(sec.value) ? sec.value.join('\n') : ''}
                              onChange={(e) => {
                                const newContent = [...blogEditItem.content];
                                newContent[idx] = { ...newContent[idx], value: e.target.value.split('\n') };
                                setBlogEditItem({ ...blogEditItem, content: newContent });
                              }}
                              placeholder="Enter list item 1&#10;Enter list item 2&#10;Enter list item 3..."
                              rows={4}
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-emerald transition-colors text-sm"
                            />
                            <p className="text-white/30 text-[10px]">Type each bullet item on a new line (press Enter key to start new bullet).</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Add content section buttons */}
                  <div className="flex flex-wrap gap-2.5 pt-2 justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        setBlogEditItem({
                          ...blogEditItem,
                          content: [...blogEditItem.content, { type: 'paragraph', value: '' }]
                        });
                      }}
                      className="flex items-center gap-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-white/80 hover:text-white transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Paragraph
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBlogEditItem({
                          ...blogEditItem,
                          content: [...blogEditItem.content, { type: 'heading', value: '' }]
                        });
                      }}
                      className="flex items-center gap-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-white/80 hover:text-white transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Sub-heading
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBlogEditItem({
                          ...blogEditItem,
                          content: [...blogEditItem.content, { type: 'quote', value: '' }]
                        });
                      }}
                      className="flex items-center gap-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-white/80 hover:text-white transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Pull Quote
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBlogEditItem({
                          ...blogEditItem,
                          content: [...blogEditItem.content, { type: 'list', value: [''] }]
                        });
                      }}
                      className="flex items-center gap-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-white/80 hover:text-white transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Bullet List
                    </button>
                  </div>
                </div>

                {/* Confirm / Action Buttons */}
                <div className="flex justify-end gap-3 border-t border-white/5 pt-6 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setIsBlogModalOpen(false);
                      setBlogEditItem(null);
                    }}
                    className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold text-sm transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#4A9B7F] hover:bg-[#3A7A63] text-white rounded-full font-bold text-sm shadow-lg shadow-[#4A9B7F]/20 transition-all flex items-center gap-2"
                  >
                    {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    <span>Confirm & Save Article</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
