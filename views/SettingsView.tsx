
import React from 'react';
import { CogIcon, SparklesIcon, BookOpenIcon, LanternIcon, PuzzleIcon, CompassIcon, UserIcon } from '../components/Icons';
import { Language } from '../services/translations';

interface SettingsViewProps {
  currentFont: string; onFontChange: (f: string) => void;
  theme: string; onThemeChange: (t: string) => void;
  color1: string; onColor1Change: (c: string) => void;
  color2: string; onColor2Change: (c: string) => void;
  language: Language; onLanguageChange: (l: Language) => void;
  isMixColor: boolean; onMixColorToggle: (m: boolean) => void;
  onLogout: () => void;
  t: (k: string) => string;
}

const SettingsView: React.FC<SettingsViewProps> = ({ 
  currentFont, onFontChange, theme, onThemeChange, 
  color1, onColor1Change, color2, onColor2Change, 
  isMixColor, onMixColorToggle, onLogout, t 
}) => {
  const fonts = [
    { id: 'font-amiri', name: 'خط أميري (Amiri)', class: 'font-amiri', sample: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
    { id: 'font-lateef', name: 'خط لطيف (Lateef)', class: 'font-lateef', sample: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
    { id: 'font-scheherazade', name: 'خط شهرزاد (Scheherazade)', class: 'font-scheherazade', sample: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fadeIn pb-20">
      <div className="flex items-center gap-6">
        <div className="w-16 h-16 secondary-bg text-white rounded-3xl flex items-center justify-center shadow-lg">
          <CogIcon className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-3xl md:text-5xl font-black font-amiri">{t('settings')}</h2>
          <p className="text-slate-500 font-amiri text-lg opacity-60">تخصيص التجربة لتناسب تفضيلاتك</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Gradient Mode Toggle */}
        <section className={`p-8 rounded-[40px] border shadow-sm md:col-span-2 ${theme === 'black' ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'}`}>
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold font-amiri flex items-center gap-4">
              <SparklesIcon className="w-6 h-6 secondary-text" /> وضع التدرج (Gradients)
            </h3>
            <button 
              onClick={() => onMixColorToggle(!isMixColor)}
              className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${isMixColor ? 'secondary-bg' : 'bg-slate-300'}`}
            >
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all duration-300 ${isMixColor ? 'right-9' : 'right-1'}`}></div>
            </button>
          </div>
        </section>

        {/* Color Designer */}
        <section className={`p-8 rounded-[40px] border shadow-sm md:col-span-2 ${theme === 'black' ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'}`}>
           <h3 className="text-2xl font-bold font-amiri border-b border-slate-500/10 pb-6 mb-8">مصمم الألوان</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex items-center gap-6">
                 <input 
                   type="color" value={color1} onChange={(e) => onColor1Change(e.target.value)}
                   className="w-16 h-16 rounded-2xl overflow-hidden cursor-pointer border-2 border-white shadow-md"
                 />
                 <div>
                    <p className="text-sm font-bold secondary-text font-amiri">اللون الأساسي</p>
                    <p className="text-xs opacity-40 uppercase">{color1}</p>
                 </div>
              </div>
              <div className="flex items-center gap-6">
                 <input 
                   type="color" value={color2} onChange={(e) => onColor2Change(e.target.value)}
                   className="w-16 h-16 rounded-2xl overflow-hidden cursor-pointer border-2 border-white shadow-md"
                 />
                 <div>
                    <p className="text-sm font-bold secondary-text font-amiri">اللون الثانوي</p>
                    <p className="text-xs opacity-40 uppercase">{color2}</p>
                 </div>
              </div>
           </div>
        </section>

        {/* Typography */}
        <section className={`p-8 rounded-[40px] border shadow-sm space-y-6 ${theme === 'black' ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'}`}>
          <h3 className="text-2xl font-bold font-amiri border-b border-slate-500/10 pb-6 flex items-center gap-4">
            <BookOpenIcon className="w-6 h-6 secondary-text" /> الخط العربي
          </h3>
          <div className="space-y-3">
            {fonts.map((f) => (
              <label 
                key={f.id}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${currentFont === f.class ? 'secondary-border bg-secondary-glow/10' : 'border-transparent bg-slate-500/5'}`}
              >
                <input type="radio" name="typography" className="hidden" checked={currentFont === f.class} onChange={() => onFontChange(f.class)} />
                <div className="text-right">
                  <span className={`text-xl block ${f.class} ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>{f.sample}</span>
                  <span className="text-[10px] opacity-40 font-bold">{f.name}</span>
                </div>
                {currentFont === f.class && <span className="text-secondary-color text-xl">✓</span>}
              </label>
            ))}
          </div>
        </section>

        {/* Theme Mode */}
        <section className={`p-8 rounded-[40px] border shadow-sm space-y-6 ${theme === 'black' ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'}`}>
          <h3 className="text-2xl font-bold font-amiri border-b border-slate-500/10 pb-6 flex items-center gap-4">
             <SparklesIcon className="w-6 h-6 secondary-text" /> المظهر
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => onThemeChange('white')} 
              className={`p-6 rounded-2xl border-2 transition-all ${theme === 'white' ? 'secondary-border bg-white shadow-md' : 'bg-slate-50 border-transparent opacity-60'}`}
            >
              <span className="text-3xl block mb-2">☀️</span>
              <span className="font-bold font-amiri text-sm">نهاري</span>
            </button>
            <button 
              onClick={() => onThemeChange('black')} 
              className={`p-6 rounded-2xl border-2 transition-all ${theme === 'black' ? 'secondary-border bg-slate-900 shadow-md' : 'bg-slate-900/40 border-transparent opacity-60'}`}
            >
              <span className="text-3xl block mb-2">🌙</span>
              <span className="font-bold font-amiri text-sm text-white">ليلي</span>
            </button>
          </div>
        </section>

        <section className={`md:col-span-2 p-8 rounded-[40px] border-2 border-dashed ${theme === 'black' ? 'bg-red-950/10 border-red-900/20' : 'bg-red-50 border-red-100'}`}>
           <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-right">
                 <h3 className={`text-2xl font-black font-amiri ${theme === 'black' ? 'text-red-400' : 'text-red-900'}`}>الحساب</h3>
                 <p className={`text-sm font-amiri opacity-60 ${theme === 'black' ? 'text-red-300' : 'text-red-700'}`}>تسجيل الخروج من الجلسة الحالية</p>
              </div>
              <button 
                onClick={onLogout}
                className="px-10 py-4 rounded-2xl bg-red-600 text-white font-black font-amiri text-xl shadow-lg hover:bg-red-700 active:scale-95 transition-all"
              >
                تسجيل الخروج
              </button>
           </div>
        </section>
      </div>

      {/* Developer Credit Section */}
      <footer className="pt-16 pb-8 text-center space-y-4 animate-fadeIn">
        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="flex items-center gap-2 text-slate-400 font-medium">
            <div className="w-8 h-px bg-slate-200"></div>
            <span className="text-xs uppercase tracking-widest font-amiri">صُنع بحب ونور</span>
            <div className="w-8 h-px bg-slate-200"></div>
          </div>
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 secondary-bg rounded-full flex items-center justify-center shadow-md">
                <UserIcon className="w-5 h-5 text-white" />
             </div>
             <p className={`text-2xl font-black font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>
               أحمد رامي <span className="secondary-text">Ahmed Ramy</span>
             </p>
          </div>
          <p className="text-xs text-slate-400 font-bold opacity-50 font-amiri">
            جميع الحقوق محفوظة © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default SettingsView;
