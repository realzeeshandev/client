import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, ChevronRight, Play } from 'lucide-react';
import { PRODUCTS, TESTIMONIALS } from '../data/mockData';

interface HomeProps {
  setTab: (tab: string) => void;
}

export default function Home({ setTab }: HomeProps) {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmailInput('');
      }, 4000);
    }
  };

  const interactiveModules = [
    {
      title: "Navigation Clarity",
      before: "Nested directories up to 4 levels deep with duplicate acronym labels.",
      after: "Intent-driven quick route hierarchy slashing search time by 68%.",
      metric: "68% Faster"
    },
    {
      title: "Conversion Spacing",
      before: "Overstuffed pixel matrices causing high cognitive drop-off before purchase.",
      after: "Strategic padding ratios aligned with human scanning heatmaps.",
      metric: "3.2x Higher CTR"
    },
    {
      title: "Interactive Components",
      before: "Static HTML links demanding mandatory full-page refresh loops.",
      after: "Stateful token previews updating on single client frame render triggers.",
      metric: "Zero Latency"
    }
  ];

  return (
    <div className="animate-fade-in pb-20">
      
      {/* 1. ULTRA PREMIUM HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        
        {/* Subtle Background Glow Elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-indigo-500/10 to-violet-500/10 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute top-12 right-10 w-72 h-72 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Pill Announcement */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/80 border border-slate-200/60 mb-8 mx-auto hover:bg-slate-100 transition-colors cursor-pointer" onClick={() => setTab('products')}>
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
            <span className="text-xs font-semibold text-slate-700">Introducing the Next-Gen Redesign Architecture</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </div>

          {/* Core Messaging with Generous Line-Height & Spacing */}
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
              Premium UX for the <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-800 bg-clip-text text-transparent">
                Modern Enterprise.
              </span>
            </h1>
            
            <p className="mt-6 text-lg sm:text-xl text-slate-600 font-normal max-w-2xl leading-relaxed">
              We replaced dense legacy barriers with absolute clarity. Engineered to guide workflows instantly, build brand prestige, and multiply conversion funnels seamlessly.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={() => setTab('products')}
                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-slate-900/10 hover:shadow-xl hover:shadow-slate-900/20 transition-all duration-200 text-base group"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setTab('product-detail')}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 font-semibold px-8 py-4 rounded-xl border border-slate-200 shadow-sm transition-all duration-200 text-base group"
              >
                <div className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-3 h-3 fill-current" />
                </div>
                <span>View Live Details Flow</span>
              </button>
            </div>

            {/* Micro proof indicators */}
            <div className="mt-12 pt-8 border-t border-slate-200/60 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-xl text-slate-500 text-xs">
              <div>
                <span className="block text-xl font-bold text-slate-900 tracking-tight">0.2s</span>
                <span>Average Render Speed</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-slate-900 tracking-tight">99.4%</span>
                <span>SaaS Usability Score</span>
              </div>
              <div className="hidden sm:block">
                <span className="block text-xl font-bold text-emerald-600 tracking-tight">AAA</span>
                <span>WCAG Accessible Contrast</span>
              </div>
            </div>

          </div>

          {/* Visual Showcase Float Layout */}
          <div className="mt-16 relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xl shadow-slate-900/10 bg-slate-900 p-2 sm:p-4">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-violet-500/10 mix-blend-overlay" />
            
            {/* Header simulation bar */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800 px-2">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 block" />
                <span className="text-[11px] font-mono text-slate-400 ml-2">nexus-cloud-production-sandbox</span>
              </div>
              <span className="text-[11px] text-emerald-400 font-mono bg-emerald-950/80 px-2 py-0.5 rounded">
                ● Live Optimized View
              </span>
            </div>

            {/* Simulated UI Content showing generous space */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
              <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Active Node</span>
                  <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono">v4.2</span>
                </div>
                <p className="text-lg font-bold">Orchestrator Kernel</p>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-3/4 rounded-full" />
                </div>
                <p className="text-[11px] text-slate-400">74k ops/sec synchronized securely</p>
              </div>

              <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700/50 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Design Sync</span>
                  <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">Auto</span>
                </div>
                <p className="text-lg font-bold">Token Broadcast</p>
                <div className="flex gap-1.5 pt-1">
                  <span className="w-4 h-4 rounded-full bg-indigo-500" />
                  <span className="w-4 h-4 rounded-full bg-slate-900 border border-slate-600" />
                  <span className="w-4 h-4 rounded-full bg-emerald-500" />
                  <span className="w-4 h-4 rounded-full bg-amber-500" />
                  <span className="text-xs text-slate-400 pl-1">+420 values</span>
                </div>
              </div>

              <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700/50 flex flex-col justify-between">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Conversion Uplift</span>
                  <p className="text-3xl font-extrabold text-indigo-400 mt-2">+124%</p>
                </div>
                <button 
                  onClick={() => setTab('products')}
                  className="w-full text-center bg-indigo-600 hover:bg-indigo-500 text-white text-xs py-2 rounded-lg font-semibold transition-colors mt-3"
                >
                  Configure Nodes
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. LOGO STRIP SECTION */}
      <section className="py-10 border-y border-slate-200/60 bg-white/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-slate-400 tracking-wider uppercase mb-6">
            Empowering modern teams who demand intuitive simplicity
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-extrabold text-slate-800 tracking-tight text-lg">HyperScale</span>
            <span className="font-extrabold text-slate-800 tracking-tight text-lg">OmniFlow</span>
            <span className="font-extrabold text-slate-800 tracking-tight text-lg">Vortex.AI</span>
            <span className="font-extrabold text-slate-800 tracking-tight text-lg">Kinetix Studio</span>
            <span className="font-extrabold text-slate-800 tracking-tight text-lg">Stellaris Labs</span>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS CONVERSION SHOWCASE SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
              Engineered Product Suite
            </h2>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Premium Solutions Designed for Scannability
            </p>
            <p className="mt-4 text-slate-600">
              Every detail optimized to instantly highlight core value propositions, replace visual chaos with breathing space, and reduce user decision fatigue.
            </p>
          </div>

          {/* Premium Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((prod) => (
              <div 
                key={prod.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative"
              >
                {prod.badge && (
                  <span className="absolute -top-3 right-4 bg-indigo-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {prod.badge}
                  </span>
                )}

                <div>
                  <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase block mb-1">
                    {prod.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs font-medium text-indigo-600 mt-0.5">
                    {prod.tagline}
                  </p>
                  
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {prod.description}
                  </p>

                  {/* Feature preview list */}
                  <ul className="mt-6 space-y-2.5">
                    {prod.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block">Performance</span>
                    <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                      {prod.metrics}
                    </span>
                  </div>

                  <button
                    onClick={() => setTab(prod.id === 'nexus-cloud' ? 'product-detail' : 'products')}
                    className="p-2.5 rounded-xl bg-slate-50 group-hover:bg-indigo-600 text-slate-700 group-hover:text-white transition-all duration-200"
                    title={`View specs for ${prod.name}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Prompt alignment to Product Detail Flow */}
          <div className="mt-12 text-center">
            <button
              onClick={() => setTab('products')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              <span>View full feature comparison matrix</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 4. UX INTERACTIVE TRANSFORMATION BREAKDOWN */}
      <section className="py-20 bg-slate-900 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 px-4 sm:px-12 relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full uppercase tracking-wider">
                UX Priorities in Action
              </span>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                How We Solved the Usability Friction
              </h2>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                By replacing outdated gradients and crammed navigational paths with high-contrast UI cards, we restore immediate trust. Click tabs to see our conversion logic parameters.
              </p>

              <div className="space-y-2">
                {interactiveModules.map((mod, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveFeatureTab(idx)}
                    className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between ${
                      activeFeatureTab === idx 
                        ? 'bg-slate-800 border-l-4 border-indigo-500 text-white' 
                        : 'text-slate-400 hover:bg-slate-800/50'
                    }`}
                  >
                    <span className="font-semibold text-sm">{mod.title}</span>
                    <span className="text-xs font-mono bg-slate-950 px-2 py-0.5 rounded text-indigo-400">
                      {mod.metric}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Visual breakdown panel */}
            <div className="lg:col-span-7 bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 relative">
              
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-amber-500 block">
                    Before Transformation (Legacy Anti-Pattern)
                  </span>
                  <div className="mt-2 p-3 bg-slate-900/90 rounded-lg border border-slate-800 text-slate-400 text-xs italic">
                    "{interactiveModules[activeFeatureTab].before}"
                  </div>
                </div>

                <div className="flex items-center justify-center my-1 text-slate-600">
                  <div className="h-6 w-0.5 bg-slate-800" />
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 block">
                    After Redesign Outcome (SaaS Standard)
                  </span>
                  <div className="mt-2 p-4 bg-indigo-950/40 rounded-xl border border-indigo-500/30 text-indigo-100 text-sm font-medium relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                    {interactiveModules[activeFeatureTab].after}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Impact validated across 12,000 corporate session tests.</span>
                  <button
                    onClick={() => setTab('style-guide')}
                    className="text-indigo-400 hover:underline font-semibold"
                  >
                    View System Tokens →
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. USER TRUST TESTIMONIALS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">
              Verified Executive Feedback
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Building Trust Through Clarity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm relative flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <span key={i} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>
                  
                  <p className="text-slate-700 text-sm italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-3">
                  <img 
                    src={t.avatar} 
                    alt={t.author} 
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    onError={(e) => {
                      // Fallback visual support
                      (e.currentTarget as HTMLElement).style.display = 'none';
                    }} 
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{t.author}</h4>
                    <p className="text-xs text-slate-500">{t.role}, <span className="text-indigo-600 font-medium">{t.company}</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => setTab('about')}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 tracking-wider uppercase"
            >
              <span>Learn about our digital architecture principles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* 6. CONVERSION-FOCUSED CTA BANNER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl shadow-indigo-900/10 relative overflow-hidden">
          
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Sparkles className="w-64 h-64" />
          </div>

          <div className="max-w-2xl mx-auto relative z-10 space-y-6">
            <span className="text-xs font-extrabold bg-white/10 px-3 py-1 rounded-full uppercase tracking-widest text-indigo-200">
              Instant Deployment Ready
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Upgrade Your Interface?
            </h2>

            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
              Experience the power of modern layouts, fast mobile performance, and optimized user journeys. Enter your workspace credentials to test custom design token bindings.
            </p>

            {/* Newsletter validation form simulation */}
            <form onSubmit={handleSubscribe} className="pt-2 max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter enterprise email"
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white flex-1"
                />
                <button
                  type="submit"
                  className="bg-white text-slate-900 hover:bg-slate-50 font-bold px-6 py-3 rounded-xl text-sm transition-all duration-200 shadow-sm active:scale-95 whitespace-nowrap"
                >
                  Start Simulation
                </button>
              </div>

              {subscribed && (
                <div className="mt-3 text-xs bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 p-2 rounded-lg animate-fade-in text-left flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Sandbox deployment generated! Check console settings or proceed to products.</span>
                </div>
              )}
            </form>

            <p className="text-[11px] text-indigo-200/80 pt-2">
              No full re-installation required. Integrates alongside current backends.
            </p>

          </div>

        </div>
      </section>

    </div>
  );
}
