'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/lib/blogData';

export default function BlogPage() {
  const posts = blogPosts;

  return (
    <div className="min-h-screen bg-obsidian pt-32 pb-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-emerald text-sm tracking-[0.3em] uppercase mb-4">WILD STORIES</p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6">
            BLOG & <span className="text-emerald">INSIGHTS</span>
          </h1>
          <p className="text-white/70 text-lg max-w-3xl mx-auto">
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
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-emerald/50 transition-all duration-300"
            >
              <div className="relative h-[300px] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-emerald text-white text-xs font-semibold px-3 py-1.5 rounded-full">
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

                <h2 className="text-white font-bold text-2xl mb-3 group-hover:text-emerald transition-colors">
                  {post.title}
                </h2>
                <p className="text-white/70 text-base mb-4 line-clamp-2">{post.excerpt}</p>

                <Link href={`/blog/${post.id}`}>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="text-emerald font-semibold text-sm flex items-center space-x-2 group"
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
