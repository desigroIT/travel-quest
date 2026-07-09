'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, Loader2 } from 'lucide-react';
import { blogPosts, BlogPost } from '@/lib/blogData';

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBlogs() {
      try {
        // 1. Fetch Blog Config
        const configRef = doc(db, 'blog_settings', 'config');
        const configSnap = await getDoc(configRef);
        const useDefault = configSnap.exists() ? (configSnap.data().useDefault ?? true) : true;

        // 2. Fetch custom blogs from Firestore
        const blogsRef = collection(db, 'blogs');
        const snapshot = await getDocs(blogsRef);
        const customPosts: BlogPost[] = [];
        snapshot.forEach((doc) => {
          customPosts.push({ id: doc.id, ...doc.data() } as unknown as BlogPost);
        });

        // Sort custom posts by date descending
        customPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        // 3. Merge based on config
        if (useDefault) {
          // Merge hardcoded default blogs with custom blogs
          setPosts([...blogPosts, ...customPosts]);
        } else {
          // Only show custom blogs from database
          setPosts(customPosts);
        }
      } catch (err) {
        console.error('Error loading blog posts:', err);
      } finally {
        setLoading(false);
      }
    }
    loadBlogs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        {/* Navbar Background to maintain styling consistency */}
        <div className="absolute top-0 left-0 right-0 h-[100px] bg-[#003580] z-0" />
        <Loader2 className="w-8 h-8 text-[#003580] animate-spin relative z-10" />
        <span className="text-[#003580]/60 text-sm font-semibold relative z-10">Loading stories...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Navbar Background */}
      <div className="absolute top-0 left-0 right-0 h-[100px] bg-[#003580] z-0" />
      <div className="container mx-auto px-6 relative z-10 pt-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-[#003580] text-sm tracking-[0.3em] uppercase mb-4 font-bold">WILD STORIES</p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#FF3B30] mb-6">
            BLOG & <span className="text-[#003580]">INSIGHTS</span>
          </h1>
          <p className="text-[#003580]/80 text-lg max-w-3xl mx-auto font-medium">
            Wildlife stories, photography tips, and conservation insights from the field
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-[#003580] backdrop-blur-sm border border-transparent rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative h-[300px] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#FF3B30] text-white text-[10px] tracking-wider uppercase font-bold px-3 py-1.5 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-4 text-white/50 text-sm mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h2 className="text-white font-bold text-2xl mb-3 group-hover:text-[#FF3B30] transition-colors">
                  {post.title}
                </h2>
                <p className="text-white/70 text-base mb-4 line-clamp-2">{post.excerpt}</p>

                <Link href={`/blog/${post.id}`}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#FF3B30] hover:bg-[#e6352b] text-white px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 group w-fit mt-2 shadow-lg shadow-[#FF3B30]/30"
                  >
                    <span>READ MORE</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
