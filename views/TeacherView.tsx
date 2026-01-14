
import React, { useState } from 'react';
import { getIslamicGuidance } from '../services/geminiService';
import { TeacherIcon, LanternIcon } from '../components/Icons';

// Fix: Added language and t props to TeacherView component
const TeacherView: React.FC<{ theme: string; language: string; t: (key: string) => string }> = ({ theme, language, t }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await getIslamicGuidance(query);
      setResponse(res);
    } catch (err) { console.error(err); } 
    finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col space-y-12 animate-fadeIn pb-10">
      {/* Sacred Greeting */}
      <div className="text-center space-y-4 shrink-0">
        <p className="font-amiri text-2xl opacity-40">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        <div className="w-24 h-24 bg-emerald-500/10 text-emerald-500 rounded-[40px] flex items-center justify-center mx-auto mb-6 shadow-inner border-2 border-emerald-500/20 animate-bounce-slow">
           <TeacherIcon className="w-12 h-12" />
        </div>
        <h2 className={`text-5xl font-bold font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>{t('teacher')}</h2>
        <p className="text-xl text-slate-500 font-medium italic font-amiri">"اسأل عما يشغل قلبك في أمور الدين، وسنرشدك بنورِ المعرفة بإذن الله"</p>
      </div>

      <div className={`flex-1 overflow-hidden flex flex-col rounded-[56px] border shadow-2xl relative transition-all duration-500 ${theme === 'black' ? 'bg-[#0a0a0a] border-slate-800' : 'bg-white border-slate-50'}`}>
        <div className="absolute top-0 right-10 opacity-5 pointer-events-none">
           <LanternIcon className="w-48 h-64 secondary-text" />
        </div>

        <div className="flex-1 p-10 overflow-y-auto space-y-10 islamic-pattern">
          {response ? (
            <div className="animate-fadeIn space-y-8 relative z-10">
              <div className="flex items-start space-x-6 space-x-reverse">
                <div className="w-14 h-14 secondary-bg text-white rounded-[20px] flex items-center justify-center text-2xl shrink-0 shadow-lg shadow-black/10 rotate-3">🎓</div>
                <div className={`p-10 rounded-[48px] rounded-tr-none flex-1 text-3xl font-amiri leading-[2.2] border-r-8 secondary-border shadow-inner ${theme === 'black' ? 'bg-slate-900 text-slate-100' : 'bg-[#fcf9f2] text-slate-700'}`}>
                   {/* Adding a sacred glow to the text */}
                   <span className="drop-shadow-[0_0_10px_rgba(180,151,90,0.2)]">
                    {response.text}
                   </span>
                   
                   {/* Fix: Display search grounding sources as required by Gemini API guidelines */}
                   {response.sources && response.sources.length > 0 && (
                     <div className="mt-8 pt-6 border-t border-secondary-color/20">
                       <p className="text-sm font-black secondary-text mb-4 uppercase tracking-widest">المصادر المرجعية:</p>
                       <div className="flex flex-wrap gap-3">
                         {response.sources.map((source: any, idx: number) => (
                           source.web?.uri && (
                             <a 
                               key={idx} 
                               href={source.web.uri} 
                               target="_blank" 
                               rel="noopener noreferrer"
                               className="px-4 py-2 bg-secondary-color/10 hover:bg-secondary-color/20 rounded-xl text-xs font-bold secondary-text transition-all border border-secondary-color/5 shadow-sm"
                             >
                               {source.web.title || 'مصدر خارجي'}
                             </a>
                           )
                         ))}
                       </div>
                     </div>
                   )}
                </div>
              </div>
              
              <div className={`flex flex-wrap gap-4 justify-end`}>
                 {["بارك الله فيك", "سؤال آخر", "شارك الفائدة"].map(btn => (
                   <button key={btn} className={`px-6 py-2 rounded-full text-sm font-bold border transition-all ${theme === 'black' ? 'border-slate-800 hover:bg-slate-800 text-slate-400' : 'border-slate-100 hover:bg-slate-50 text-slate-500'}`}>{btn}</button>
                 ))}
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center opacity-20 flex-col space-y-8">
              <div className="relative">
                <TeacherIcon className="w-40 h-40" />
                <div className="absolute inset-0 bg-emerald-500 blur-3xl opacity-20 animate-pulse"></div>
              </div>
              <p className="text-3xl font-amiri font-bold text-center">بانتظار تساؤلاتك لتشرق شمس المعرفة..</p>
            </div>
          )}
        </div>

        <form onSubmit={handleSearch} className={`p-10 border-t backdrop-blur-xl ${theme === 'black' ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-100'}`}>
          <div className="relative group">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اكتب تساؤلك هنا بكل صدق.."
              className={`w-full pr-10 pl-32 py-6 rounded-[32px] border-2 focus:ring-8 focus:ring-emerald-500/5 outline-none transition-all text-2xl font-amiri shadow-2xl ${theme === 'black' ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500' : 'bg-white border-white text-slate-800 placeholder:text-slate-300'}`}
            />
            <button 
              type="submit"
              className="absolute left-4 top-1/2 -translate-y-1/2 secondary-bg text-white px-12 py-4 rounded-2xl hover:brightness-110 transition-all shadow-xl font-bold text-xl font-amiri group-hover:scale-105 active:scale-95"
              disabled={loading}
            >
              {loading ? <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div> : "إرسال"}
            </button>
          </div>
          <p className="mt-4 text-center text-xs text-slate-400 font-medium">نور يستخدم تقنيات الذكاء الاصطناعي للإرشاد، استفتِ قلبك وراجع المتخصصين في الأحكام القطعية.</p>
        </form>
      </div>
    </div>
  );
};

export default TeacherView;
