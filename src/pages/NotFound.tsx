import { Layers, Home, Compass, Search } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';

interface NotFoundProps {
  setTab: (tab: string) => void;
}

export default function NotFound({ setTab }: NotFoundProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in text-center pb-24">
      
      {/* Visual illustration container */}
      <div className="w-24 h-24 rounded-3xl bg-indigo-50 flex items-center justify-center mx-auto mb-6 text-indigo-600 relative">
        <Layers className="w-12 h-12 animate-pulse-soft" />
        <span className="absolute -top-2 -right-2 bg-slate-900 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded-md">
          404
        </span>
      </div>

      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">
        Missing Telemetry Endpoint
      </span>

      <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
        Page Module Diverted
      </h1>

      <p className="mt-4 text-slate-600 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
        The system path you initialized isn't resolving correctly. To maintain maximum conversion funnel integrity, we provide immediate backup subnets below.
      </p>

      {/* Helpful Search trigger container simulating easy recovery */}
      <div className="mt-8 max-w-md mx-auto p-1.5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center">
        <Search className="w-4 h-4 text-slate-400 ml-2.5 shrink-0" />
        <input
          type="text"
          placeholder="Search products, parameters, or blog articles..."
          disabled
          className="w-full px-2.5 py-1.5 text-xs bg-transparent focus:outline-none placeholder:text-slate-400"
        />
        <button
          onClick={() => setTab('products')}
          className="bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shrink-0"
        >
          Locate
        </button>
      </div>

      {/* Quick recovery cards */}
      <div className="mt-12 pt-8 border-t border-slate-200 text-left">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 text-center">
          Recommended Live Destinations
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <div 
            onClick={() => setTab('home')}
            className="p-4 rounded-xl bg-white border border-slate-200/80 hover:border-indigo-500 transition-all cursor-pointer group"
          >
            <Home className="w-4 h-4 text-indigo-600 mb-2" />
            <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors block">
              Platform Homepage
            </span>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">
              Return to the absolute baseline core engine messaging.
            </p>
          </div>

          <div 
            onClick={() => setTab('products')}
            className="p-4 rounded-xl bg-white border border-slate-200/80 hover:border-indigo-500 transition-all cursor-pointer group"
          >
            <Compass className="w-4 h-4 text-indigo-600 mb-2" />
            <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors block">
              Products Suite
            </span>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">
              Browse scalable orchestration nodes and API relays.
            </p>
          </div>

          <div 
            onClick={() => setTab('product-detail')}
            className="p-4 rounded-xl bg-white border border-slate-200/80 hover:border-indigo-500 transition-all cursor-pointer group"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 mb-3 animate-pulse" />
            <span className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors block">
              {PRODUCTS[0].name}
            </span>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">
              View the custom pricing and deployment checkout flow.
            </p>
          </div>

        </div>
      </div>

      {/* Back button option */}
      <div className="mt-12">
        <button
          onClick={() => setTab('home')}
          className="inline-flex items-center gap-2 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-2.5 rounded-xl transition-colors"
        >
          <span>← Revert back to safety baseline</span>
        </button>
      </div>

    </div>
  );
}
