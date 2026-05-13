import { useState } from 'react';
import { STYLE_GUIDE_TOKENS } from '../data/mockData';
import { Layers, CheckCircle2, AlertTriangle, ArrowRight, MousePointer, Info } from 'lucide-react';

export default function StyleGuide() {
  const [btnState, setBtnState] = useState<'default' | 'hover' | 'active'>('default');
  const [formInputVal, setFormInputVal] = useState('Dynamic token val');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in pb-24">
      
      {/* Title block */}
      <div className="max-w-3xl mb-12 border-b border-slate-200 pb-8">
        <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest block mb-2">
          Deliverable Blueprint
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
          Aura Design System & UI Kit
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          This document validates the design tokens, visual guidelines, and interactive anatomy applied to modernize the clunky legacy workspace. Fully compliant with premium SaaS UI patterns.
        </p>
      </div>

      <div className="space-y-16">
        
        {/* SECTION 1: Brand Colors */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-md bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">01</span>
            <h3 className="text-lg font-bold text-slate-900">Refined Color Palette</h3>
          </div>
          <p className="text-xs text-slate-500 mb-6 max-w-2xl">
            Replaced harsh multi-level blues and primary reds with deep corporate slates, high contrast white space backdrops, and active intentional accents.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {STYLE_GUIDE_TOKENS.colors.map((c, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200/80 p-3 shadow-sm flex flex-col justify-between">
                <div>
                  <div className={`w-full h-16 rounded-lg ${c.tailwind} border border-slate-200/40`} />
                  <span className="block font-bold text-xs text-slate-900 mt-2">{c.name}</span>
                  <span className="block font-mono text-[11px] text-indigo-600">{c.hex}</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 border-t border-slate-100 pt-2 leading-tight">
                  {c.usage}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: Typography System */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-md bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">02</span>
            <h3 className="text-lg font-bold text-slate-900">Typography Hierarchy</h3>
          </div>
          <p className="text-xs text-slate-500 mb-6 max-w-2xl">
            Rendered with <strong>Plus Jakarta Sans</strong> and <strong>Inter</strong>. Engineered for premium cross-device scannability.
          </p>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden text-xs">
            <div className="grid grid-cols-12 bg-slate-50 p-3 font-bold text-slate-400 border-b border-slate-200 uppercase tracking-wider text-[10px]">
              <div className="col-span-3">Role Tier</div>
              <div className="col-span-3">Size Classes</div>
              <div className="col-span-3">Weight Definition</div>
              <div className="col-span-3">Output Result Preview</div>
            </div>

            {STYLE_GUIDE_TOKENS.typography.map((type, idx) => (
              <div key={idx} className="grid grid-cols-12 p-4 items-center border-b border-slate-100 last:border-0">
                <div className="col-span-3 font-bold text-slate-900">{type.level}</div>
                <div className="col-span-3 font-mono text-indigo-600 text-[11px]">{type.size}</div>
                <div className="col-span-3 text-slate-600">{type.weight}</div>
                <div className="col-span-3">
                  <span className={`truncate block text-slate-900 ${
                    idx === 0 ? 'text-2xl font-extrabold tracking-tight' :
                    idx === 1 ? 'text-lg font-bold' :
                    idx === 2 ? 'text-xs text-slate-600 font-medium' :
                    'text-[10px] uppercase font-bold tracking-widest text-indigo-600'
                  }`}>
                    Sample System Data
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: UI Components & Buttons */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-md bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">03</span>
            <h3 className="text-lg font-bold text-slate-900">Button & Micro-Interaction Tokens</h3>
          </div>
          <p className="text-xs text-slate-500 mb-6 max-w-2xl">
            Modern SaaS buttons replace hard bevels with optimized border padding, scale reactions, and informative sub-text states. Click indicators to review simulated states.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Primary button simulation container */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-3">
                01. Solid Conversion Core
              </span>
              
              <div className="flex items-center gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setBtnState(btnState === 'default' ? 'hover' : 'default')}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    btnState === 'hover' 
                      ? 'bg-indigo-700 text-white scale-102 shadow-md shadow-indigo-600/30' 
                      : 'bg-indigo-600 text-white shadow-sm'
                  }`}
                >
                  <span>Primary Trigger CTA</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-[11px] text-slate-500 space-y-1 bg-slate-50 p-2.5 rounded-lg font-mono">
                <p>State Trigger: <strong className="text-indigo-600">{btnState}</strong></p>
                <p>Padding: <span className="text-slate-700">px-4 py-2.5</span></p>
                <p>Radius: <span className="text-slate-700">rounded-xl (12px)</span></p>
              </div>
            </div>

            {/* Outline / Secondary button container */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-3">
                02. Ghost / Backdrop Buffer
              </span>
              
              <div className="flex items-center gap-2 mb-4">
                <button
                  type="button"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-sm transition-all text-center block"
                >
                  Secondary Action Buffer
                </button>
              </div>

              <div className="text-[11px] text-slate-500 space-y-1 bg-slate-50 p-2.5 rounded-lg font-mono">
                <p>Background: <span className="text-slate-700">bg-white</span></p>
                <p>Border: <span className="text-slate-700">border-slate-200</span></p>
                <p>Hover Shift: <span className="text-slate-700">bg-slate-50</span></p>
              </div>
            </div>

            {/* Icon status container */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-3">
                03. Inline Utility Status
              </span>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                  <Layers className="w-4 h-4" />
                </span>
                <span className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <span className="p-2 rounded-xl bg-amber-50 text-amber-600">
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <span className="p-2 rounded-xl bg-slate-100 text-slate-600">
                  <MousePointer className="w-4 h-4" />
                </span>
              </div>

              <div className="text-[11px] text-slate-500 space-y-1 bg-slate-50 p-2.5 rounded-lg font-mono">
                <p>Sizing helper: <span className="text-slate-700">w-8 h-8 total</span></p>
                <p>Alpha Base: <span className="text-slate-700">opacity-10 presets</span></p>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 4: Form styling guidelines */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-md bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">04</span>
            <h3 className="text-lg font-bold text-slate-900">Form Fields & Spacing Rules</h3>
          </div>
          <p className="text-xs text-slate-500 mb-6 max-w-2xl">
            Input containers provide generous padding intervals, accessible label visibility, focused shadow rings, and real-time interaction feedback loops.
          </p>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 max-w-xl">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Standard Input Element
                </label>
                <input
                  type="text"
                  value={formInputVal}
                  onChange={(e) => setFormInputVal(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50"
                />
                <span className="text-[10px] text-slate-400 block mt-1">Helper tip: focus changes bounding shadow ring parameters instantly.</span>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-600 font-medium">Spacing rule layout:</span>
                <span className="text-xs font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                  margin-bottom: 1rem (16px)
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Spacing system rules */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-5 h-5 rounded-md bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">05</span>
            <h3 className="text-lg font-bold text-slate-900">Generous Spacing System & Layout Containers</h3>
          </div>
          <p className="text-xs text-slate-500 mb-6 max-w-2xl">
            To prevent visual clutter, we strictly allocate breathing intervals mapped to human cognition processing times.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-4 bg-white rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 block">Section Margin</span>
              <span className="font-mono text-indigo-600 block mt-1">py-20 / py-32</span>
              <p className="text-[10px] text-slate-500 mt-2">Provides absolute psychological separation between diverse product modules.</p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 block">Inner Card Padding</span>
              <span className="font-mono text-indigo-600 block mt-1">p-6 / p-8</span>
              <p className="text-[10px] text-slate-500 mt-2">Prevents content borders from overlapping key readable parameters.</p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 block">Grid Gap intervals</span>
              <span className="font-mono text-indigo-600 block mt-1">gap-8 / gap-12</span>
              <p className="text-[10px] text-slate-500 mt-2">Replaces tightly packed legacy layouts for premium scanning metrics.</p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 block">Mobile Adapters</span>
              <span className="font-mono text-emerald-600 block mt-1">sm:px-6 lg:px-8</span>
              <p className="text-[10px] text-slate-500 mt-2">Guarantees generous side gutters across variable pocket sizes.</p>
            </div>
          </div>
        </section>

      </div>

      {/* Info indicator summary */}
      <div className="mt-16 bg-slate-900 rounded-2xl p-6 text-white flex items-start gap-4">
        <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <h5 className="text-xs font-bold tracking-wider uppercase text-slate-300">Development Deliverables Ready</h5>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            All variables mapped natively inside <code className="text-indigo-300 font-mono">src/data/mockData.ts</code> and active Tailwind CSS layer definitions. Built to support live automated Continuous Integration checks seamlessly.
          </p>
        </div>
      </div>

    </div>
  );
}
