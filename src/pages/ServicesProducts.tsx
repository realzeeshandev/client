import { useState } from 'react';
import { PRODUCTS } from '../data/mockData';
import { CheckCircle2, ArrowRight, Layers, Filter } from 'lucide-react';

interface ServicesProductsProps {
  setTab: (tab: string) => void;
}

export default function ServicesProducts({ setTab }: ServicesProductsProps) {
  const [filter, setFilter] = useState<string>('All');
  const [search, setSearch] = useState<string>('');

  const categories = ['All', 'Platform', 'Design System', 'API Solutions', 'Analytics'];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCat = filter === 'All' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      
      {/* Header text with generous whitespace */}
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest block mb-2">
          Modular Capabilities
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Explore Products & Services
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Our unified product portfolio simplifies complicated infrastructures. Filter by layer to discover how intuitive navigation and micro-interactions elevate end-user productivity.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200">
        
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0">
          <Filter className="w-4 h-4 text-slate-400 mr-1 hidden sm:block shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filter === cat 
                  ? 'bg-slate-900 text-white shadow-sm' 
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Real-time search query input */}
        <div className="w-full sm:w-72">
          <input 
            type="text" 
            placeholder="Search core systems..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          />
        </div>

      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200/60 p-8">
          <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No matching capabilities found</h3>
          <p className="text-xs text-slate-500 mt-1">Try relaxing your search terms or selecting the 'All' pill.</p>
          <button 
            onClick={() => { setFilter('All'); setSearch(''); }}
            className="mt-4 text-xs font-semibold text-indigo-600 hover:underline"
          >
            Reset filter criteria
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((prod) => (
            <div 
              key={prod.id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Decorative thumbnail setup */}
                <div className="h-44 w-full bg-slate-100 relative overflow-hidden">
                  <img 
                    src={prod.imageUrl} 
                    alt={prod.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-mono text-white bg-slate-900/80 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/10">
                        {prod.category}
                      </span>
                      <span className="text-xs font-bold text-white bg-indigo-600 px-2.5 py-1 rounded-md">
                        {prod.price}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">
                    {prod.tagline}
                  </p>

                  <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                    {prod.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block mb-2">
                      Included Architecture
                    </span>
                    <ul className="space-y-1.5">
                      {prod.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

              {/* Action trigger area */}
              <div className="p-6 pt-0 mt-auto">
                <button
                  onClick={() => setTab(prod.id === 'nexus-cloud' ? 'product-detail' : 'contact')}
                  className="w-full py-2.5 px-4 bg-slate-50 hover:bg-indigo-600 text-slate-800 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 group-hover:border-transparent"
                >
                  <span>{prod.id === 'nexus-cloud' ? 'Simulate Product Detail Flow' : 'Request Token Access'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <p className="text-[10px] text-center text-slate-400 mt-2">
                  Verified metric performance: <strong className="text-slate-700">{prod.metrics}</strong>
                </p>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Feature comparison breakdown bottom banner */}
      <div className="mt-16 bg-slate-50 rounded-2xl p-8 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="text-base font-bold text-slate-900">Looking for customized Service Level Agreements?</h4>
          <p className="text-xs text-slate-600 mt-1 max-w-xl">
            We provide custom cluster relay integration and local server deployments for mission-critical client systems.
          </p>
        </div>
        <button
          onClick={() => setTab('contact')}
          className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl shrink-0 whitespace-nowrap"
        >
          Contact Systems Architect
        </button>
      </div>

    </div>
  );
}
