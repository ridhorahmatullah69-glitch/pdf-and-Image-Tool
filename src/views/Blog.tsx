/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BlogPost } from '../types';
import { BLOG_POSTS } from '../data';
import { BookOpen, Calendar, User, ArrowLeft, Clock, MessageSquare, Heart, Bookmark } from 'lucide-react';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface BlogProps {
  onNavigate: (view: string) => void;
}

export default function Blog({ onNavigate }: BlogProps) {
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Likes and bookmarks simulated lists
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [bookmarkedPosts, setBookmarkedPosts] = useState<string[]>([]);

  const toggleLike = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPosts((prev) => 
      prev.includes(postId) ? prev.filter(id => id !== postId) : [...prev, postId]
    );
  };

  const toggleBookmark = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedPosts((prev) => 
      prev.includes(postId) ? prev.filter(id => id !== postId) : [...prev, postId]
    );
  };

  const categories = ['All', 'Technology', 'Security', 'Design & Code'];

  const filteredPosts = activeCategory === 'All' 
    ? posts 
    : posts.filter(p => p.category === activeCategory);

  return (
    <div id="platform-blog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Blog Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100/50">
          Articles & Insights
        </span>
        <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
          OmniPDF Tech Hub & Blog
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          Read deep-dives into modern document technologies, browser privacy sandboxes, and web graphic optimizations.
        </p>
      </div>

      {/* Categorical select filter anchors */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 pb-5 max-w-lg mx-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${activeCategory === cat ? 'bg-blue-600 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Grid Listing */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {filteredPosts.map((post) => {
          const isLiked = likedPosts.includes(post.id);
          const isBookmarked = bookmarkedPosts.includes(post.id);

          return (
            <article 
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group h-full shadow-xs"
            >
              <div>
                {/* Post visual image banner */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-slate-700 rounded-lg shadow-xs border border-slate-200/20">
                    {post.category}
                  </span>
                </div>

                {/* Content body */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono font-semibold">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                  </div>

                  <h3 className="font-sans font-bold text-slate-800 group-hover:text-blue-600 transition-colors text-base leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Interaction footer bar */}
              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span className="font-bold text-slate-700 flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  {post.author}
                </span>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={(e) => toggleLike(post.id, e)}
                    className={`p-1 hover:bg-slate-50 rounded-md transition-colors ${isLiked ? 'text-blue-600 bg-blue-50/50' : 'text-slate-300'}`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-blue-600 text-blue-600' : ''}`} />
                  </button>
                  <button 
                    onClick={(e) => toggleBookmark(post.id, e)}
                    className={`p-1 hover:bg-slate-50 rounded-md transition-colors ${isBookmarked ? 'text-blue-600 bg-blue-50/50' : 'text-slate-300'}`}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-blue-600 text-blue-600' : ''}`} />
                  </button>
                </div>
              </div>

            </article>
          );
        })}
      </div>

      {/* FULL READ ARTICLE INTERACTIVE MODAL OVERLAY */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl relative"
            >
              
              {/* Image banner */}
              <div className="relative h-64 bg-slate-100">
                <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
                <button
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs hover:bg-slate-100 text-slate-800 p-2 rounded-xl shadow-md transition-all flex items-center gap-1 text-xs font-bold cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Blog
                </button>
              </div>

              {/* Main modal reading pane */}
              <div className="p-8 space-y-6 max-h-[450px] overflow-y-auto">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                    <span className="bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-lg text-[9px] font-extrabold uppercase">{selectedPost.category}</span>
                    <span>• {selectedPost.date}</span>
                    <span>• {selectedPost.readTime}</span>
                  </div>
                  <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight leading-snug">
                    {selectedPost.title}
                  </h1>
                </div>

                <div className="flex items-center gap-3 border-y border-slate-100 py-3.5 text-xs">
                  <div className="w-9 h-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    {selectedPost.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{selectedPost.author}</p>
                    <p className="text-[10px] text-slate-400">Security Research Lead at OmniPDF</p>
                  </div>
                </div>

                {/* Article body content markdown style */}
                <div className="text-slate-600 text-sm leading-relaxed space-y-4 whitespace-pre-line">
                  {selectedPost.content}
                </div>
              </div>

              {/* Footer */}
              <div className="bg-slate-50 border-t border-slate-100 px-8 py-4 flex justify-between items-center text-xs text-slate-400">
                <span>Safe PDF Publishing Platform</span>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg cursor-pointer transition-colors"
                >
                  Finished Reading
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
