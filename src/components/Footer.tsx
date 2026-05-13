import { Layers, ArrowRight, ShieldCheck, Zap, Heart } from 'lucide-react';
import { BRAND_INFO } from '../data/mockData';

interface FooterProps {
  setTab: (tab: string) => void;
}

export default function Footer({ setTab }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Pre-footer trust matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 mb-12 border-b border-slate-800 text-slate-300">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-slate-800 text-indigo-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white">Bank-Grade Isolation</h4>
              <p className="text-sm text-slate-400 mt-1">Multi-tenant encrypted sandboxes guaranteed by automatic compliance reports.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-slate-800 text-emerald-400">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white">99.99% Edge SLA</h4>
              <p className="text-sm text-slate-400 mt-1">Instant continuous failover with optimized international load balancers.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-slate-800 text-violet-400">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white">UX Redesign Standard</h4>
              <p className="text-sm text-slate-400 mt-1">Designed adhering to strict WCAG guidelines with responsive screen mastery.</p>
            </div>
          </div>
        </div>

        {/* Core Footer Link columns */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Layers className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">{BRAND_INFO.name}</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm">
              {BRAND_INFO.mission}
            </p>
            <div className="pt-2">
              <p className="text-xs text-slate-500">Corporate HQ: {BRAND_INFO.address}</p>
              <p className="text-xs text-slate-500">Phone Support: {BRAND_INFO.phone}</p>
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4">Core Platform</h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setTab('products')} className="hover:text-white transition-colors text-left">
                  Orchestration Engine
                </button>
              </li>
              <li>
                <button onClick={() => setTab('products')} className="hover:text-white transition-colors text-left">
                  Aura Design Kit
                </button>
              </li>
              <li>
                <button onClick={() => setTab('products')} className="hover:text-white transition-colors text-left">
                  Pulse Edge Relay
                </button>
              </li>
              <li>
                <button onClick={() => setTab('product-detail')} className="hover:text-indigo-400 transition-colors text-left inline-flex items-center gap-1.5 text-indigo-400">
                  <span>Live Product Demo</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4">UX Resources</h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setTab('style-guide')} className="hover:text-white transition-colors text-left text-emerald-400">
                  Interactive Style Guide
                </button>
              </li>
              <li>
                <button onClick={() => setTab('blog')} className="hover:text-white transition-colors text-left">
                  Psychology of Space
                </button>
              </li>
              <li>
                <button onClick={() => setTab('blog')} className="hover:text-white transition-colors text-left">
                  Conversion Studies
                </button>
              </li>
              <li>
                <button onClick={() => setTab('404')} className="hover:text-white transition-colors text-left">
                  UX-Optimized 404 Concept
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4">Enterprise</h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setTab('about')} className="hover:text-white transition-colors text-left">
                  About the Studio
                </button>
              </li>
              <li>
                <button onClick={() => setTab('contact')} className="hover:text-white transition-colors text-left">
                  Request Custom Demo
                </button>
              </li>
              <li>
                <span className="text-slate-600 block">SLA Dashboard</span>
              </li>
              <li>
                <span className="text-slate-600 block">Security Audits</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom row */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name} Platform Inc. Masterfully redesigned for unparalleled conversion flow.</p>
          <div className="flex items-center gap-6 text-slate-500">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Protocol</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of System Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Telemetry Feed</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
