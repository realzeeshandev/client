import { BRAND_INFO } from '../data/mockData';
import { ArrowRight, ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

interface AboutProps {
  setTab: (tab: string) => void;
}

export default function About({ setTab }: AboutProps) {
  const leadership = [
    {
      name: "Dr. Alistair Vance",
      role: "Principal UX Architect",
      bio: "Former Director of System Conversion at OmniFlow. Dedicated to optimizing high-probability scanning layouts.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80"
    },
    {
      name: "Elena Rostova",
      role: "Chief Product Director",
      bio: "Specializes in deep telemetry algorithms that prevent microservice routing bottlenecks across enterprise hubs.",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80"
    },
    {
      name: "Marcus Thorne",
      role: "Head of Infrastructure",
      bio: "Engineered international low-latency relay networks supporting continuous SLA clusters globally.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="animate-fade-in pb-20">
      
      {/* 1. Generous whitespace hero header */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 text-center">
        <span className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-4">
          Corporate Identity & Philosophy
        </span>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Designing Digital Platforms <br />
          <span className="text-indigo-600">That Build Instant Trust.</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          {BRAND_INFO.mission} We believe that clear layouts, responsive mobile performance, and optimized code architecture transform passive audiences into deeply engaged customers.
        </p>
      </section>

      {/* 2. Crisp Trust Metrics Grid */}
      <section className="bg-white py-12 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            
            <div className="p-4">
              <span className="block text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">12,000+</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block mt-1">
                Optimized Layout Nodes
              </span>
              <p className="text-[11px] text-slate-500 mt-2">
                Processed with fluid responsive layouts natively.
              </p>
            </div>

            <div className="p-4 border-l border-slate-100">
              <span className="block text-4xl sm:text-5xl font-extrabold text-indigo-600 tracking-tight">99.99%</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block mt-1">
                Edge Uptime SLA
              </span>
              <p className="text-[11px] text-slate-500 mt-2">
                Continuous load balancing failover models.
              </p>
            </div>

            <div className="p-4 border-t md:border-t-0 md:border-l border-slate-100">
              <span className="block text-4xl sm:text-5xl font-extrabold text-emerald-500 tracking-tight">4.2x</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block mt-1">
                Avg Conversion Lift
              </span>
              <p className="text-[11px] text-slate-500 mt-2">
                Proven via automated customer behavioral drop-offs.
              </p>
            </div>

            <div className="p-4 border-t md:border-t-0 border-l border-slate-100">
              <span className="block text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">0%</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block mt-1">
                Cognitive Bloat
              </span>
              <p className="text-[11px] text-slate-500 mt-2">
                Replacing dense paragraphs with premium micro-content.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Deep Dive Storyline section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest block">
              The Architecture Transformation
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              From Heavy Gradients to Unmatched Clarity
            </h2>

            <p className="text-slate-600 text-sm leading-relaxed">
              When software workflows grow naturally over decades, navigational paths often become a dense web of custom tables and deep multi-level menus. Users are forced to guess which module holds basic data points.
            </p>

            <p className="text-slate-600 text-sm leading-relaxed">
              Our engineering philosophy flips this formula. By building custom stateful web UI token synchronizers alongside high fidelity micro-interactions, we ensure internal systems behave with the polished responsiveness of premium SaaS engines.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 font-medium">Bank-level isolated runtime security</span>
              </div>
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 font-medium">Strict contrast compliance</span>
              </div>
              <div className="flex items-start gap-2">
                <Heart className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 font-medium">Delightful subtle click animation</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-700 font-medium">Zero-downtime micro updates</span>
              </div>
            </div>

          </div>

          {/* Visual proof box */}
          <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl" />
            
            <h3 className="text-lg font-bold text-indigo-400">Our Workspace Guidelines</h3>
            <p className="text-xs text-slate-400 mt-1">Internal rules applied to all UI generation pipelines:</p>

            <div className="mt-6 space-y-4">
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
                <span className="text-xs font-mono text-emerald-400 font-bold block">01. Eliminate the Noise</span>
                <p className="text-xs text-slate-300 mt-1">If a piece of information doesn't guide a direct conversion, relegate it to expandable drop-downs or helper drawers.</p>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
                <span className="text-xs font-mono text-indigo-400 font-bold block">02. Spacing is Sacred</span>
                <p className="text-xs text-slate-300 mt-1">Padding ratios build visual prestige. We avoid compact 4px stacking intervals in favor of clean modular scales.</p>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
                <span className="text-xs font-mono text-amber-400 font-bold block">03. Fast Rendering First</span>
                <p className="text-xs text-slate-300 mt-1">Semantic layout wrappers and pre-computed design buffers prevent layout shifts for unparalleled web vitals.</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-center">
              <button
                onClick={() => setTab('style-guide')}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold inline-flex items-center gap-1.5"
              >
                <span>Inspect full Token Style Guide</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Executive Leadership Showcase */}
      <section className="bg-slate-50 py-20 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Engineered by Digital Specialists
            </h2>
            <p className="text-xs text-slate-500 mt-2">
              Our core advisory network leverages deep human interface insights to craft resilient online platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((member, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm p-6 text-center group">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 bg-slate-100 border-2 border-indigo-50 relative">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = 'none';
                    }} 
                  />
                </div>

                <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                <span className="text-xs font-semibold text-indigo-600 block mt-0.5">{member.role}</span>
                
                <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                  {member.bio}
                </p>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-center gap-4 text-xs text-slate-400">
                  <span className="hover:text-slate-600 cursor-pointer">Protocol Profile</span>
                  <span>•</span>
                  <span className="hover:text-slate-600 cursor-pointer">Published Research</span>
                </div>
              </div>
            ))}
          </div>

          {/* Prompt footer link */}
          <div className="mt-16 text-center">
            <button
              onClick={() => setTab('contact')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-sm transition-all"
            >
              Start Consulting Arrangement
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
