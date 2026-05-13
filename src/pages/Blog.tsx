import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/mockData';
import { ArrowRight, BookOpen, Clock, CheckCircle2 } from 'lucide-react';

interface BlogProps {
  setTab: (tab: string) => void;
}

export default function Blog({ setTab }: BlogProps) {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmailInput('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in pb-20">
      
      {/* Editorial Title banner */}
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest block mb-2">
          Design Architecture Feed
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          UX Intelligence & Case Studies
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Learn how high-performing SaaS providers utilize strategic spacing, state micro-interactions, and accessible visual components to capture absolute purchase loyalty.
        </p>
      </div>

      {/* Featured Insight piece */}
      {BLOG_POSTS.length > 0 && (
        <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm mb-12 grid grid-cols-1 lg:grid-cols-12 group hover:shadow-xl transition-all duration-300">
          
          <div className="lg:col-span-7 h-64 lg:h-auto bg-slate-100 relative overflow-hidden">
            <img 
              src={BLOG_POSTS[0].image} 
              alt={BLOG_POSTS[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
            <span className="absolute bottom-4 left-4 text-xs font-bold bg-slate-900 text-white px-3 py-1 rounded-md">
              ✨ Featured Report
            </span>
          </div>

          <div className="lg:col-span-5 p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                <span className="text-indigo-600 font-bold uppercase tracking-wider">{BLOG_POSTS[0].category}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {BLOG_POSTS[0].readTime}
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">
                {BLOG_POSTS[0].title}
              </h2>

              <p className="mt-4 text-xs text-slate-600 leading-relaxed">
                {BLOG_POSTS[0].excerpt} Every line of analysis is curated directly from real user session metrics monitored across complex global integration engines.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img 
                  src={BLOG_POSTS[0].author.avatar} 
                  alt={BLOG_POSTS[0].author.name}
                  className="w-8 h-8 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{BLOG_POSTS[0].author.name}</h4>
                  <p className="text-[10px] text-slate-400">{BLOG_POSTS[0].author.role}</p>
                </div>
              </div>

              <button
                onClick={() => setTab('product-detail')}
                className="text-xs text-indigo-600 font-bold inline-flex items-center gap-1 group-hover:underline"
              >
                <span>Read Analysis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      )}

      {/* Grid of secondary articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {BLOG_POSTS.slice(1).map((post) => (
          <div 
            key={post.id}
            className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="h-48 w-full bg-slate-100 relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <span className="absolute top-3 left-3 text-[10px] font-bold bg-white/90 backdrop-blur-sm text-slate-900 px-2.5 py-0.5 rounded">
                  {post.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {post.readTime}
                  </span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors tracking-tight">
                  {post.title}
                </h3>

                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 mt-auto border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2 pt-3">
                <img src={post.author.avatar} alt={post.author.name} className="w-6 h-6 rounded-full object-cover" />
                <span className="text-xs font-medium text-slate-700">{post.author.name}</span>
              </div>

              <button
                onClick={() => setTab('products')}
                className="text-[11px] text-indigo-600 font-bold hover:underline"
              >
                Inspect Relays →
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Newsletter module widget */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 text-center max-w-4xl mx-auto relative overflow-hidden">
        
        <div className="max-w-lg mx-auto space-y-4 relative z-10">
          <BookOpen className="w-8 h-8 text-indigo-400 mx-auto" />
          
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
            Subscribe to the Weekly Architectural Telemetry
          </h3>
          
          <p className="text-xs text-slate-400">
            Receive uncompressed component performance breakdowns and accessible UI token blueprints straight to your inbox. No promotional spam ever.
          </p>

          <form onSubmit={handleSub} className="pt-2">
            <div className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="developer@enterprise.io"
                className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 flex-1"
              />
              <button 
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs whitespace-nowrap transition-colors"
              >
                Join Core Hub
              </button>
            </div>

            {subscribed && (
              <div className="mt-3 text-[11px] bg-emerald-500/20 text-emerald-300 p-2 rounded text-center flex items-center justify-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Subscription key saved! Telemetry scheduled for Tuesday AM.</span>
              </div>
            )}
          </form>

          <div className="pt-2 flex items-center justify-center gap-4 text-[10px] text-slate-500">
            <span>✓ Auto-cleansing bounces</span>
            <span>✓ Unsubscribe instantly</span>
            <span>✓ Strict token safety</span>
          </div>

        </div>

      </div>

    </div>
  );
}
