import { useState } from 'react';
import { CheckCircle2, Shield, Zap, Sparkles, ChevronDown, ChevronUp, Layers, HelpCircle, Star, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';

interface ProductDetailProps {
  setTab: (tab: string) => void;
}

export default function ProductDetail({ setTab }: ProductDetailProps) {
  const product = PRODUCTS.find(p => p.id === 'nexus-cloud') || PRODUCTS[0];
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [demoRequested, setDemoRequested] = useState(false);

  const basePrice = 299;
  const annualDiscountRate = 0.8; // 20% off
  const calculatedPrice = billingCycle === 'annual' ? Math.round(basePrice * annualDiscountRate) : basePrice;

  const faqs = [
    {
      q: "How does the autonomous visual logic router replace legacy scripting?",
      a: "Instead of writing fragile middleware that easily breaks during database column updates, Nexus Cloud maps structural API bindings into reusable canvas blocks. Changes propagate automatically with guaranteed parameter isolation."
    },
    {
      q: "Is there support for strict multi-tenant zero trust networks?",
      a: "Yes. Every client runtime execution unit operates inside dedicated hardware isolated microVMs running on custom bare-metal frameworks. Cryptographic telemetry keys are rotated continuously."
    },
    {
      q: "Can we sync design system tokens back into Figma instantly?",
      a: "Absolutely. Our live webhook listener captures design token JSON definitions and updates linked components across client projects without manual file copying."
    },
    {
      q: "What kind of responsiveness guarantees are integrated for mobile users?",
      a: "Every generated preview output natively adopts fluid modular sizing grids. Touch targets are auto-expanded to 48px standard spacing to eliminate thumb errors."
    }
  ];

  return (
    <div className="animate-fade-in pb-20">
      
      {/* Product top ambient breadcrumb */}
      <div className="bg-slate-900 text-slate-400 py-4 border-b border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <button onClick={() => setTab('home')} className="hover:text-white transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => setTab('products')} className="hover:text-white transition-colors">Products Suite</button>
          <span>/</span>
          <span className="text-white font-medium">{product.name} Details</span>
        </div>
      </div>

      {/* Hero Product Configuration Panel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Visual Specs */}
          <div className="lg:col-span-7 space-y-8">
            
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs bg-indigo-50 text-indigo-700 font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {product.category} Layer
                </span>
                <span className="text-xs bg-emerald-50 text-emerald-700 font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Available Instantly</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {product.name}
              </h1>
              
              <p className="mt-2 text-lg font-medium text-indigo-600">
                {product.tagline}
              </p>

              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                {product.description} Packed with advanced state management algorithms that automatically translate clunky backend calls into premium client experiences.
              </p>
            </div>

            {/* Visual simulation screenshot layout */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-50">
              <div className="bg-slate-900 p-3 text-white flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  <span className="font-mono text-slate-300">Nexus Pipeline Matrix Visualizer</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">192.168.1.1</span>
              </div>
              
              <img 
                src={product.imageUrl} 
                alt="Product overview" 
                className="w-full h-80 object-cover"
              />

              <div className="p-4 bg-white border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 bg-slate-50 rounded-lg">
                  <span className="block font-bold text-slate-900">Throughput</span>
                  <span className="text-indigo-600 font-mono">{product.metrics}</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-lg">
                  <span className="block font-bold text-slate-900">Telemetry Isolation</span>
                  <span className="text-emerald-600 font-mono">100% Encrypted</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-lg">
                  <span className="block font-bold text-slate-900">SLA Replicas</span>
                  <span className="text-slate-600 font-mono">Geo-Multi</span>
                </div>
              </div>
            </div>

            {/* In-depth Features list */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Core Module Specifications
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.features.map((feat, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white border border-slate-200/80 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 font-medium">{feat}</span>
                  </div>
                ))}
                <div className="p-3 rounded-xl bg-white border border-slate-200/80 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700 font-medium">Automatic WCAG token sync logic</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200/80 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700 font-medium">Zero-downtime hot reloading deployment</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right sticky conversion order module */}
          <div className="lg:col-span-5 bg-white rounded-3xl border-2 border-indigo-100 p-6 sm:p-8 shadow-xl shadow-slate-900/5 sticky top-28">
            
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <div>
                <span className="text-xs text-slate-400 uppercase tracking-widest block font-bold">
                  Conversion Ticket
                </span>
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs text-slate-600 ml-1 font-semibold">(4.9/5 from 412 Reviews)</span>
                </div>
              </div>

              <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>

            {/* Interactive Pricing Config Switcher */}
            <div className="mt-6 space-y-4">
              <label className="text-xs font-bold text-slate-700 block">
                Select Service Frequency:
              </label>

              <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                    billingCycle === 'monthly' 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Monthly ($299)
                </button>

                <button
                  type="button"
                  onClick={() => setBillingCycle('annual')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-all relative ${
                    billingCycle === 'annual' 
                      ? 'bg-indigo-600 text-white shadow-sm' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Annual Pack
                  <span className="absolute -top-2.5 -right-2 bg-emerald-500 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-tighter">
                    Save 20%
                  </span>
                </button>
              </div>

              {/* Price Output display */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/60 text-center mt-4">
                <div className="flex items-baseline justify-center gap-1.5">
                  <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    ${calculatedPrice}
                  </span>
                  <span className="text-xs text-slate-500">/ month</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  {billingCycle === 'annual' 
                    ? 'Billed annually ($3,588/yr). Cancel anytime.' 
                    : 'Billed monthly. Standard cluster usage terms apply.'}
                </p>
              </div>

              {/* Action triggers */}
              <div className="pt-2 space-y-2.5">
                <button
                  onClick={() => setDemoRequested(true)}
                  disabled={demoRequested}
                  className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    demoRequested 
                      ? 'bg-emerald-500 text-white cursor-default' 
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/10 active:scale-98'
                  }`}
                >
                  {demoRequested ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Sandbox Session Allocated!</span>
                    </>
                  ) : (
                    <>
                      <span>Deploy Trial Sandbox</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <button
                  onClick={() => setTab('contact')}
                  className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors text-center block"
                >
                  Request Customized SLA Terms
                </button>
              </div>

              {/* Trust markers */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Shield className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>30-Day unconditional compliance evaluation</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Zap className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>Instant sandbox allocation via single-click provisioner</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Deep-dive Expandable FAQ Micro-interactions Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-12 border-t border-slate-200">
        
        <div className="text-center mb-8">
          <HelpCircle className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
          <h2 className="text-xl font-bold text-slate-900">
            Frequently Asked System Questions
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Reviewing clear technical documentation lowers visual complexity and support queries.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((f, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div 
                key={idx} 
                className="bg-white rounded-xl border border-slate-200/80 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 text-left font-bold text-xs sm:text-sm text-slate-800 flex items-center justify-between hover:bg-slate-50/50 transition-colors focus:outline-none"
                >
                  <span>{f.q}</span>
                  <span className="p-1 rounded-lg bg-slate-100 text-slate-500 ml-2 shrink-0">
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="p-4 pt-0 text-xs text-slate-600 bg-slate-50/50 border-t border-slate-100 leading-relaxed animate-fade-in">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 p-6 bg-indigo-50 rounded-2xl border border-indigo-100 text-center text-xs">
          <p className="font-semibold text-indigo-950">Have bespoke architectural questions?</p>
          <p className="text-indigo-800 mt-0.5">Our Senior Engineering tier handles direct consultation calls.</p>
          <button
            onClick={() => setTab('contact')}
            className="mt-3 inline-block bg-indigo-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Schedule Briefing Call
          </button>
        </div>

      </div>

    </div>
  );
}
