import { Sparkles, Eye, Info, CheckCircle2 } from 'lucide-react';

interface BannerProps {
  isLegacyMode: boolean;
  setIsLegacyMode: (val: boolean) => void;
}

export default function BeforeAfterBanner({ isLegacyMode, setIsLegacyMode }: BannerProps) {
  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 z-50 max-w-md animate-fade-in">
      <div className={`p-4 rounded-2xl shadow-2xl transition-all duration-300 border backdrop-blur-md ${
        isLegacyMode 
          ? 'bg-amber-50/95 border-amber-300 text-amber-950 shadow-amber-950/10' 
          : 'bg-slate-900/95 border-slate-700 text-white shadow-slate-950/20'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-xl mt-0.5 ${isLegacyMode ? 'bg-amber-200 text-amber-800' : 'bg-indigo-600 text-white'}`}>
            {isLegacyMode ? <Info className="w-5 h-5 animate-pulse" /> : <Sparkles className="w-5 h-5 text-amber-300" />}
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                {isLegacyMode ? 'Legacy Interface Mode' : 'Redesign Transformation'}
              </span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                isLegacyMode ? 'bg-amber-200 text-amber-900' : 'bg-emerald-500/20 text-emerald-400'
              }`}>
                {isLegacyMode ? 'Outdated UX' : 'Optimized SaaS UX'}
              </span>
            </div>

            <h4 className="text-sm font-bold mt-1">
              {isLegacyMode ? 'Cluttered & Difficult to Scan' : 'Generous Whitespace & Clear Hierarchy'}
            </h4>

            <p className={`text-xs mt-1.5 leading-relaxed ${isLegacyMode ? 'text-amber-900/80' : 'text-slate-300'}`}>
              {isLegacyMode 
                ? 'Notice dense text blocks, missing CTAs, clunky primary colored link lists, and poor hierarchy.' 
                : 'Experience crisp typography, soft micro-interactions, responsive sizing rules, and built-in trust visual indicators.'
              }
            </p>

            {/* Checklist of enhancements shown in premium mode */}
            {!isLegacyMode && (
              <div className="mt-2.5 pt-2.5 border-t border-slate-700/60 grid grid-cols-2 gap-1.5 text-[10px] text-slate-300">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Crisp Typography</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>SaaS Card Layouts</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Clear conversion CTA</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Responsive System</span>
                </div>
              </div>
            )}

            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={() => setIsLegacyMode(!isLegacyMode)}
                className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  isLegacyMode 
                    ? 'bg-slate-900 hover:bg-slate-800 text-white' 
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white active:scale-98'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{isLegacyMode ? 'Switch to Modernized UX' : 'Preview Old Legacy Site'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
