import React, { useState } from 'react';
import { BRAND_INFO } from '../data/mockData';
import { Send, CheckCircle2, MessageSquare, PhoneCall, MapPin, Sparkles } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    serviceType: 'Redesign UI/UX Architecture',
    urgency: 'Medium',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormState({
      name: '',
      email: '',
      company: '',
      serviceType: 'Redesign UI/UX Architecture',
      urgency: 'Medium',
      message: ''
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in pb-20">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Information column */}
        <div className="lg:col-span-5 space-y-8">
          
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest block mb-2">
              Secure Direct Line
            </span>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Let's Rebuild Your Workspace Flow.
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Have clunky legacy infrastructure holding back your digital products? Our specialized teams can implement seamless token mappings and WCAG-compliant design buffers within weeks.
            </p>
          </div>

          <div className="space-y-6 pt-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 mt-1">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Direct Architectural Email</h4>
                <p className="text-xs text-slate-500 mt-0.5">{BRAND_INFO.email}</p>
                <span className="text-[10px] text-emerald-600 font-medium block mt-1">● Avg response within 2 business hours</span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 mt-1">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Priority Dispatch Console</h4>
                <p className="text-xs text-slate-500 mt-0.5">{BRAND_INFO.phone}</p>
                <span className="text-[10px] text-slate-400 block mt-1">Toll-free across active service networks</span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 mt-1">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Innovation Labs HQ</h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{BRAND_INFO.address}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden shadow-sm">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-xl" />
            <Sparkles className="w-6 h-6 text-indigo-400 mb-3" />
            <h5 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Zero Setup Friction</h5>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              We never pitch pre-packaged templates. Every review starts with an automated code baseline audit to measure exactly where your users fall off.
            </p>
          </div>

        </div>

        {/* Right Interactive Form Container */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xl shadow-slate-900/5">
          
          {submitted ? (
            <div className="py-12 text-center space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-4 border-emerald-100">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="text-xl font-bold text-slate-900">Inquiry Authenticated Successfully</h3>
              
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-slate-900">{formState.name}</strong>. Your routing parameter priority has been assigned to the <span className="text-indigo-600 font-semibold">{formState.serviceType}</span> pod. A sandbox preview config key will be delivered shortly.
              </p>

              <div className="pt-6">
                <button
                  onClick={handleReset}
                  className="text-xs text-indigo-600 font-bold hover:underline"
                >
                  ← Submit Another Workflow Parameter
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-base font-bold text-slate-900">Project Scoping Ticket</h3>
                <p className="text-xs text-slate-500 mt-0.5">Please fill out field tokens to guarantee instant routing accuracy.</p>
              </div>

              {/* Grid fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Your Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Corporate Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    placeholder="jane@enterprise.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={formState.company}
                    onChange={(e) => setFormState({...formState, company: e.target.value})}
                    placeholder="Acme Microservices"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Desired Implementation Layer
                  </label>
                  <select
                    value={formState.serviceType}
                    onChange={(e) => setFormState({...formState, serviceType: e.target.value})}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
                  >
                    <option>Redesign UI/UX Architecture</option>
                    <option>Nexus Cloud Engine Setup</option>
                    <option>Aura Tokens Figma Sync</option>
                    <option>Custom Relay Subnets</option>
                  </select>
                </div>

              </div>

              {/* Urgency radio selections with clean button styling */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Estimated Timeline Matrix
                </label>
                
                <div className="grid grid-cols-3 gap-2">
                  {['Immediate (< 2w)', 'Standard (1m)', 'Exploration Tier'].map((urg) => {
                    const isSelected = formState.urgency === urg;
                    return (
                      <button
                        type="button"
                        key={urg}
                        onClick={() => setFormState({...formState, urgency: urg})}
                        className={`py-2 px-2 text-center rounded-xl text-xs font-semibold transition-all border ${
                          isSelected 
                            ? 'bg-indigo-50 border-indigo-600 text-indigo-600' 
                            : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        {urg}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message block */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    Architectural Summary <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {formState.message.length} chars
                  </span>
                </div>
                
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  placeholder="Describe your active drop-offs or targeted screen rendering metrics..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50 resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all duration-200 active:scale-98"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Initialize Conversion Routing Request</span>
              </button>

              <p className="text-[10px] text-slate-400 text-center">
                🔒 Transmission isolated via TLSv1.3 protocols. Compliant with strict telemetry auditing filters.
              </p>

            </form>
          )}

        </div>

      </div>

    </div>
  );
}
