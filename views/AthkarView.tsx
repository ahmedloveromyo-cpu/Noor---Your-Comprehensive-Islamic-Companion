
import React, { useState } from 'react';
import { SparklesIcon, LanternIcon, CopyIcon } from '../components/Icons';

const categories = [
  { id: 'morning', name: 'أذكار الصباح', icon: '☀️', color: 'from-orange-400 to-amber-500' },
  { id: 'evening', name: 'أذكار المساء', icon: '🌙', color: 'from-indigo-600 to-purple-800' },
  { id: 'sleep', name: 'أذكار النوم', icon: '💤', color: 'from-slate-700 to-black' },
  { id: 'prayer', name: 'أذكار بعد الصلاة', icon: '📿', color: 'from-emerald-500 to-teal-700' },
  { id: 'mosque', name: 'أذكار المسجد', icon: '🕌', color: 'from-blue-500 to-cyan-700' },
  { id: 'daily', name: 'أدعية يومية', icon: '🤲', color: 'from-rose-400 to-red-600' }
];

const sampleAthkar: { [key: string]: { text: string, count: number, source: string }[] } = {
  morning: [
    { text: "أَصْبَحْنَا وَأَصْبَحَ المُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1, source: "رواه مسلم" },
    { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.", count: 1, source: "رواه الترمذي" },
    { text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 1, source: "رواه الحاكم" }
  ],
  evening: [
    { text: "أَمْسَيْنَا وَأَمْسَى المُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ...", count: 1, source: "رواه مسلم" }
  ],
  prayer: [
    { text: "أستغفر الله (ثلاثاً) ، اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام.", count: 3, source: "رواه مسلم" }
  ]
};

const AthkarView: React.FC<{ theme: string; language: string; t: (key: string) => string; isHorizontal?: boolean }> = ({ theme, language, t, isHorizontal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [counts, setCounts] = useState<{ [key: string]: number }>({});
  const [copyStatus, setCopyStatus] = useState<number | null>(null);

  const handleIncrement = (category: string, index: number, max: number) => {
    const key = `${category}-${index}`;
    const current = counts[key] || 0;
    if (current < max) {
      setCounts({ ...counts, [key]: current + 1 });
    }
  };

  const resetCount = (category: string, index: number) => {
    const key = `${category}-${index}`;
    setCounts({ ...counts, [key]: 0 });
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopyStatus(index);
      setTimeout(() => setCopyStatus(null), 2000);
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-fadeIn pb-10">
      <div className="text-center space-y-4">
        <p className="font-amiri text-2xl opacity-40">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        <div className="w-24 h-24 secondary-glow secondary-text rounded-[40px] flex items-center justify-center mx-auto mb-6 shadow-inner border-2 secondary-border">
           <SparklesIcon className="w-12 h-12" />
        </div>
        <h2 className={`text-5xl font-bold font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>{t('athkar')}</h2>
        <p className="text-xl text-slate-500 font-medium font-amiri">"ألا بذكر الله تطمئن القلوب"</p>
      </div>

      {!selectedCategory ? (
        <div className={`flex ${isHorizontal ? 'overflow-x-auto no-scrollbar pb-8 space-x-8 space-x-reverse snap-x flex-nowrap' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'}`}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`group p-1 relative overflow-hidden rounded-[48px] transition-all hover:scale-[1.05] active:scale-95 shadow-xl flex-shrink-0 snap-center ${isHorizontal ? 'w-80 h-[400px]' : 'w-full aspect-square md:aspect-auto md:h-80'}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-90`}></div>
              <div className="absolute inset-0 islamic-pattern opacity-10"></div>
              <div className="relative z-10 bg-white/5 backdrop-blur-sm p-12 flex flex-col items-center justify-center h-full border border-white/20 rounded-[44px]">
                 <span className="text-8xl mb-6 group-hover:scale-125 transition-transform drop-shadow-2xl">{cat.icon}</span>
                 <span className="text-3xl font-black font-amiri text-white">{cat.name}</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-10">
          <button 
            onClick={() => setSelectedCategory(null)}
            className={`px-8 py-3 rounded-2xl font-bold font-amiri text-xl flex items-center space-x-3 space-x-reverse transition-all ${theme === 'black' ? 'bg-slate-900 text-slate-400 hover:bg-slate-800' : 'bg-white text-slate-600 border border-slate-100 shadow-sm hover:secondary-glow'}`}
          >
            <span>← العودة للتصنيفات</span>
          </button>

          <div className="space-y-8">
            {(sampleAthkar[selectedCategory] || []).map((thikr, idx) => {
              const current = counts[`${selectedCategory}-${idx}`] || 0;
              const isFinished = current >= thikr.count;
              
              return (
                <div 
                  key={idx} 
                  className={`p-10 rounded-[56px] border shadow-xl relative overflow-hidden transition-all duration-500 ${isFinished ? 'opacity-40 grayscale' : ''} ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}
                >
                  <div className="absolute top-0 right-10 opacity-5 pointer-events-none">
                     <LanternIcon className="w-32 h-44 secondary-text" />
                  </div>

                  <div className="flex flex-col md:flex-row gap-10 items-center justify-between relative z-10">
                    <div className="flex-1 space-y-6">
                      <p className={`text-4xl leading-[1.8] font-amiri text-right ${theme === 'black' ? 'text-slate-100' : 'text-slate-800'}`}>{thikr.text}</p>
                      <div className="flex items-center space-x-4 space-x-reverse">
                         <span className="px-4 py-1.5 bg-slate-500/10 rounded-full text-sm font-bold text-slate-400 font-amiri">المصدر: {thikr.source}</span>
                         <button 
                          onClick={() => copyToClipboard(thikr.text, idx)}
                          className="text-slate-400 hover:secondary-text transition-colors flex items-center space-x-2 space-x-reverse"
                         >
                           <CopyIcon className="w-4 h-4" />
                           <span className="text-xs font-bold">{copyStatus === idx ? 'تم النسخ ✓' : 'نسخ'}</span>
                         </button>
                      </div>
                    </div>

                    <div className="shrink-0 flex flex-col items-center space-y-4">
                       <button 
                        onClick={() => handleIncrement(selectedCategory, idx, thikr.count)}
                        className={`w-32 h-32 rounded-full border-8 flex flex-col items-center justify-center transition-all active:scale-90 ${isFinished ? 'bg-emerald-500 border-emerald-600 text-white shadow-emerald-500/20 shadow-2xl' : 'secondary-bg border-[var(--secondary-glow)] text-white shadow-xl hover:brightness-110'}`}
                       >
                         {isFinished ? (
                           <span className="text-5xl">✓</span>
                         ) : (
                           <>
                             <span className="text-4xl font-black font-amiri">{thikr.count - current}</span>
                             <span className="text-xs font-bold uppercase tracking-widest opacity-80">تكرار</span>
                           </>
                         )}
                       </button>
                       <button 
                        onClick={() => resetCount(selectedCategory, idx)}
                        className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors"
                       >
                         إعادة البدء
                       </button>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="absolute bottom-0 right-0 h-1.5 bg-slate-500/10 w-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-700 ${isFinished ? 'bg-emerald-500' : 'secondary-bg'}`}
                      style={{ width: `${(current / thikr.count) * 100}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-emerald-500/5 p-10 rounded-[48px] border-2 border-emerald-500/10 border-dashed text-center">
             <p className="text-2xl font-amiri text-emerald-700 font-bold">"أكثر من ذكر الله، فإنه نور لك في الدنيا وذخر لك في الآخرة"</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AthkarView;
