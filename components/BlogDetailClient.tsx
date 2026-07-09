'use client';

import { useState, useEffect } from 'react';
import { doc, getDoc, collection, getDocs, limit, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Clock, ArrowLeft, Share2, Copy, Check, ArrowRight, Loader2 } from 'lucide-react';
import { blogPosts, BlogPost } from '@/lib/blogData';

interface BlogDetailClientProps {
  id: string;
}

export default function BlogDetailClient({ id }: BlogDetailClientProps) {
  const [copied, setCopied] = useState(false);
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    async function loadPost() {
      try {
        // 1. Fetch Blog Config
        const configRef = doc(db, 'blog_settings', 'config');
        const configSnap = await getDoc(configRef);
        const useDefault = configSnap.exists() ? (configSnap.data().useDefault ?? true) : true;

        // 2. Find post
        let foundPost: BlogPost | null = null;
        
        // Check hardcoded default posts first
        if (useDefault) {
          const defaultPost = blogPosts.find((p) => p.id.toString() === id);
          if (defaultPost) {
            foundPost = defaultPost;
          }
        }

        // If not found in default, check Firestore
        if (!foundPost) {
          const docRef = doc(db, 'blogs', id);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            foundPost = { id: docSnap.id, ...docSnap.data() } as unknown as BlogPost;
          }
        }

        setPost(foundPost);

        // 3. Load related posts
        if (foundPost) {
          let allPosts: BlogPost[] = [];
          if (useDefault) {
            allPosts = [...blogPosts];
          }

          // Fetch recent custom posts from Firestore
          const customSnap = await getDocs(query(collection(db, 'blogs'), limit(5)));
          const customPosts: BlogPost[] = [];
          customSnap.forEach((doc) => {
            if (doc.id !== id) {
              customPosts.push({ id: doc.id, ...doc.data() } as unknown as BlogPost);
            }
          });

          const combinedRelated = [...allPosts.filter(p => p.id.toString() !== id), ...customPosts].slice(0, 2);
          setRelatedPosts(combinedRelated);
        }
      } catch (err) {
        console.error('Error loading blog post:', err);
      } finally {
        setLoading(false);
      }
    }
    loadPost();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-8 h-8 text-emerald animate-spin" />
        <span className="text-white/60 text-sm">Loading article...</span>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-obsidian flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-5xl text-white mb-4">Article Not Found</h1>
          <Link href="/blog" className="text-emerald hover:text-emerald-light transition-colors">
            &larr; Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareText = encodeURIComponent(`Check out this article: ${post.title}`);
  const shareUrl = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : '';

  return (
    <div className="min-h-screen bg-obsidian pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/blog"
            className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:border-emerald/50 text-white/80 hover:text-white px-5 py-2.5 rounded-full transition-all duration-300 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-semibold tracking-[0.15em] uppercase">Back to Blog</span>
          </Link>
        </motion.div>

        {/* Article Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="inline-block bg-emerald/20 text-emerald text-xs font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-md border border-emerald/30 mb-6">
            {post.category}
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
            {post.title}
          </h1>

          {/* Author & Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-6 border-y border-white/10 py-6">
            <div className="flex items-center space-x-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/20">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-white font-semibold text-base">{post.author.name}</p>
                <p className="text-white/60 text-xs">{post.author.role}</p>
              </div>
            </div>

            <div className="flex items-center space-x-6 text-white/50 text-sm">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-emerald" />
                <span>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-emerald" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative h-[300px] md:h-[500px] rounded-2xl overflow-hidden mb-12 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
        >
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Article Body */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="prose prose-invert max-w-none text-white/85 text-lg leading-relaxed mb-16"
        >
          {/* Introduction */}
          <p className="text-white/95 font-medium text-xl leading-relaxed mb-8 border-l-2 border-emerald pl-6 py-1">
            {post.introduction}
          </p>

          {/* Render content sections dynamically */}
          {post.content.map((section, index) => {
            switch (section.type) {
              case 'heading':
                return (
                  <h2
                    key={index}
                    className="font-serif text-2xl md:text-3xl font-bold text-white mt-12 mb-6 tracking-wide"
                  >
                    {section.value as string}
                  </h2>
                );
              case 'paragraph':
                return (
                  <p key={index} className="mb-6 text-white/80">
                    {section.value as string}
                  </p>
                );
              case 'quote':
                return (
                  <div
                    key={index}
                    className="border-l-4 border-emerald bg-white/[0.03] pl-6 py-6 pr-4 rounded-r-2xl italic text-xl my-10 text-white/90 shadow-sm"
                  >
                    {section.value as string}
                  </div>
                );
              case 'list':
                return (
                  <ul key={index} className="space-y-3 my-6 pl-6 list-none">
                    {(section.value as string[]).map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start space-x-3 text-white/80">
                        <span className="text-emerald font-bold mt-1 flex-shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              default:
                return null;
            }
          })}
        </motion.div>

        {/* Social Sharing & Footer Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8 pb-16 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-white/60 text-sm">
            Enjoyed the read? Share it with other nature enthusiasts!
          </div>

          <div className="flex items-center space-x-3">
            {/* Copy Link */}
            <button
              onClick={handleCopyLink}
              className="bg-white/5 hover:bg-white/10 text-white hover:text-emerald border border-white/10 px-4 py-2.5 rounded-full flex items-center space-x-2 text-xs font-semibold tracking-wider transition-all duration-300"
              title="Copy link to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald animate-scale-in" />
                  <span className="text-emerald">COPIED!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>COPY LINK</span>
                </>
              )}
            </button>

            {/* Twitter */}
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 hover:bg-white/10 text-white hover:text-[#1DA1F2] border border-white/10 p-2.5 rounded-full transition-all duration-300 flex items-center justify-center"
              title="Share on Twitter"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 hover:bg-white/10 text-white hover:text-[#1877F2] border border-white/10 p-2.5 rounded-full transition-all duration-300 flex items-center justify-center"
              title="Share on Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* Related Articles Section */}
        {relatedPosts.length > 0 && (
          <div className="border-t border-white/10 pt-16">
            <h3 className="font-serif text-3xl font-bold text-white mb-10 text-center md:text-left">
              RECOMMENDED <span className="text-emerald">READS</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map((rPost, index) => (
                <motion.article
                  key={rPost.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-emerald/50 transition-all duration-300 flex flex-col h-full"
                >
                  <div className="relative h-[200px] overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transform group-hover:scale-115 transition-transform duration-700"
                      style={{ backgroundImage: `url(${rPost.image})` }}
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-emerald text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {rPost.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      <div className="flex items-center space-x-3 text-white/50 text-xs mb-3">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>
                            {new Date(rPost.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{rPost.readTime}</span>
                        </div>
                      </div>

                      <h4 className="text-white font-bold text-xl mb-3 group-hover:text-emerald transition-colors line-clamp-2">
                        {rPost.title}
                      </h4>
                    </div>

                    <Link href={`/blog/${rPost.id}`} className="mt-4 inline-block">
                      <span className="text-emerald font-semibold text-xs flex items-center space-x-2 group/btn cursor-pointer">
                        <span>READ ARTICLE</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
