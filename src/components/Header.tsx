import { useState } from 'react';
import { Menu, X, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/mockData';

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string) => void;
  isLegacyMode: boolean;
  setIsLegacyMode: (val: boolean) => void;
}

export default function Header({ currentTab, setTab, isLegacyMode, setIsLegacyMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products & Services' },
    { id: 'product-detail', label: 'Live Demo Page' },
    { id: 'about', label: 'About' },
    { id: 'blog', label: 'Insights' },
    { id: 'contact', label: 'Contact' },
    { id: 'style-guide', label: 'Style Guide UI Kit' },
  ];

  const handleNavClick = (id: string) => {
    setTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 transition-all duration-300 glass-panel border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Switcher Trigger */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 group text-left focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {BRAND_INFO.name}
                </span>
                <span className="block text-[10px] font-semibold text-indigo-600 tracking-widest uppercase">
                  Modern System
                </span>
              </div>
            </button>

            {/* Before / After toggle chip */}
            <div className="hidden sm:flex items-center ml-4 pl-4 border-l border-slate-200">
              <button
                onClick={() => setIsLegacyMode(!isLegacyMode)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                  isLegacyMode 
                    ? 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse' 
                    : 'bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600'
                }`}
                title="Toggle visual mode to see the before vs. after comparison"
              >
                <Sparkles className="w-3 h-3 text-indigo-500" />
                <span>{isLegacyMode ? 'Showing Legacy Site' : 'Compare Redesign UX'}</span>
              </button>
            </div>
          </div>

          {/* Simplified Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 relative ${
                    isActive 
                      ? 'text-indigo-600 font-semibold' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-indigo-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right End CTA Area */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => handleNavClick('404')}
              className="text-xs text-slate-400 hover:text-slate-600 px-2 py-1 rounded"
              title="Test custom 404 flow"
            >
              Test 404
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm shadow-indigo-600/20 hover:shadow-md hover:shadow-indigo-600/30 transition-all duration-200 active:scale-95"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsLegacyMode(!isLegacyMode)}
              className="p-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs sm:hidden font-medium"
            >
              {isLegacyMode ? 'Legacy' : 'Compare UX'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl py-4 px-6 animate-fade-in">
          <div className="flex flex-col gap-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-1">
              Menu Navigation
            </p>
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-3 rounded-xl text-base font-medium transition-colors flex items-center justify-between ${
                    isActive 
                      ? 'bg-indigo-50 text-indigo-600 font-semibold' 
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />}
                </button>
              );
            })}

            <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => handleNavClick('contact')}
                className="w-full text-center bg-indigo-600 text-white font-semibold py-3 rounded-xl shadow-sm"
              >
                Get Started Now
              </button>
              <button
                onClick={() => handleNavClick('404')}
                className="w-full text-center text-slate-500 text-xs py-2 hover:bg-slate-50 rounded-lg"
              >
                View Modernized 404 Flow Concept
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
