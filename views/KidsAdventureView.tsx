
import React, { useState, useEffect, useCallback } from 'react';
import { BookOpenIcon, SparklesIcon, TeacherIcon, CompassIcon, PuzzleIcon } from '../components/Icons';
import { getAdventureContent } from '../services/geminiService';

interface SurahInfo {
  number: number;
  name: string;
  englishName: string;
  numberOfAyahs: number;
}

interface AdventureLevel {
  surahNumber: number;
  surahName: string;
  title: string;
  lesson: string;
  ayah: string;
  task: string;
  reflection: string;
}

interface AyahData {
  number: number;
  text: string;
}

const KidsAdventureView: React.FC<{ theme: string; fontClass: string; userAge: number }> = ({ theme, fontClass, userAge }) => {
  const [surahs, setSurahs] = useState<SurahInfo[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<AdventureLevel | null>(null);
  const [fullSurahAyahs, setFullSurahAyahs] = useState<AyahData[]>([]);
  const [loading, setLoading] = useState(true);
  const [levelLoading, setLevelLoading] = useState(false);
  const [stars, setStars] = useState(() => parseInt(localStorage.getItem('noor-adv-stars') || '0'));
  const [completed, setCompleted] = useState<number[]>(() => JSON.parse(localStorage.getItem('noor-adv-levels') || '[]'));
  const [viewMode, setViewMode] = useState<'lesson' | 'mushaf'>('lesson');

  useEffect(() => {
    fetch('https://api.alquran.cloud/v1/surah')
      .then(res => res.json())
      .then(data => {
        // Sort surahs by ayahs count (Shortest first: Juz Amma will be prioritized at start)
        const sorted = data.data.sort((a: any, b: any) => a.numberOfAyahs - b.numberOfAyahs);
        setSurahs(sorted);
        setLoading(false);
      });
  }, []);

  const generateLevelContent = async (surah: SurahInfo) => {
    setLevelLoading(true);
    setViewMode('lesson');
    try {
      const mushafRes = await fetch(`https://api.alquran.cloud/v1/surah/${surah.number}`);
      const mushafData = await mushafRes.json();
      setFullSurahAyahs(mushafData.data.ayahs);

      const ageGroup = userAge < 16 ? "طفل صغير" : "شاب";
      const style = userAge < 16 ? "قصصي ومبسط ومرح" : "تحفيزي وتحدي هوياتي";
      const content = await getAdventureContent(surah.name, ageGroup, style);
      setSelectedLevel({ ...content, surahNumber: surah.number, surahName: surah.name });
    } catch (err) {
      alert("عذراً، حدث خطأ أثناء تحميل محتوى المغامرة.");
    } finally {
      setLevelLoading(false);
    }
  };

  const markAsCompleted = () => {
    if (!selectedLevel) return;
    
    if(!completed.includes(selectedLevel.surahNumber)) {
      const newCompleted = [...completed, selectedLevel.surahNumber];
      setCompleted(newCompleted);
      localStorage.setItem('noor-adv-levels', JSON.stringify(newCompleted));
      
      const newStars = stars + 500;
      setStars(newStars);
      localStorage.setItem('noor-adv-stars', newStars.toString());
      
      alert("ما شاء الله! أحسنت القراءة والتعلم. حصلت على ٥٠٠ نجمة! ⭐⭐⭐");
    }
    
    setSelectedLevel(null);
  };

  const getAgeTheme = () => {
    if (userAge < 16) return { title: "مغامرة البراعم 🎈", cardColor: "from-yellow-400 to-orange-500" };
    return { title: "مغامرة الشباب 🚀", cardColor: "from-indigo-600 to-purple-800" };
  };
  const themeConfig = getAgeTheme();

  if (selectedLevel) {
    return (
      <div className="max-w-4xl mx-auto py-6 md:py-10 animate-fadeIn space-y-6 md:space-y-10 font-amiri px-4">
        <div className="flex justify-between items-center bg-white/5 p-3 md:p-4 rounded-2xl md:rounded-3xl backdrop-blur-md border border-white/10">
          <button onClick={() => setSelectedLevel(null)} className="text-base md:text-xl font-black secondary-text">← خريطة النور</button>
          <div className={`p-1 flex gap-1 border rounded-xl md:rounded-2xl ${theme === 'black' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
            <button onClick={() => setViewMode('lesson')} className={`px-6 py-2 rounded-lg md:rounded-xl text-sm md:text-base font-bold transition-all ${viewMode === 'lesson' ? 'secondary-bg text-white' : 'text-slate-400'}`}>الدرس</button>
            <button onClick={() => setViewMode('mushaf')} className={`px-6 py-2 rounded-lg md:rounded-xl text-sm md:text-base font-bold transition-all ${viewMode === 'mushaf' ? 'secondary-bg text-white' : 'text-slate-400'}`}>المصحف</button>
          </div>
        </div>

        {viewMode === 'lesson' && (
          <div className={`p-8 md:p-20 rounded-[48px] md:rounded-[80px] border-4 md:border-8 border-white shadow-3xl relative overflow-hidden bg-gradient-to-br ${themeConfig.cardColor} text-white animate-scaleIn`}>
            <div className="relative z-10 text-center space-y-8 md:space-y-12">
              <h2 className="text-4xl md:text-7xl font-black">سورة {selectedLevel.surahName}</h2>
              <div className="bg-white/15 p-6 md:p-10 rounded-[32px] md:rounded-[50px] backdrop-blur-xl border border-white/20">
                <h4 className="text-xl md:text-3xl font-bold mb-4">💡 رحلتنا اليوم</h4>
                <p className="text-lg md:text-3xl leading-relaxed">{selectedLevel.lesson}</p>
              </div>
              <button onClick={() => setViewMode('mushaf')} className="bg-white text-slate-900 px-12 md:px-20 py-4 md:py-8 rounded-[32px] md:rounded-[40px] text-xl md:text-4xl font-black shadow-3xl">افتح المصحف للقراءة 📖</button>
            </div>
          </div>
        )}

        {viewMode === 'mushaf' && (
          <div className={`MushafPage p-6 md:p-20 rounded-[32px] md:rounded-[64px] shadow-3xl border-4 md:border-8 border-slate-200 transition-all ${theme === 'black' ? 'bg-[#0d0d0d]' : 'bg-[#fffef7]'} animate-fadeIn`}>
             <div className="relative z-10 flex flex-col items-center">
                <div className="border-y-[2px] md:border-y-[3px] border-[#b4975a] py-4 md:py-6 px-10 md:px-16 mb-8 md:mb-12 text-center">
                   <h3 className="text-2xl md:text-5xl font-black secondary-text">سورة {selectedLevel.surahName}</h3>
                </div>
                {selectedLevel.surahNumber !== 1 && <p className="text-xl md:text-4xl font-bold secondary-text mb-8 md:mb-12">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>}
                <div className={`text-right ${fontClass} text-[1.4rem] md:text-[2.6rem] leading-[2.6] text-justify font-medium w-full max-w-4xl`}>
                   {fullSurahAyahs.map((a) => (
                     <span key={a.number} className={`inline transition-all px-1 md:px-2 rounded-lg ${a.text === selectedLevel.ayah ? 'bg-secondary-glow ring-2 ring-secondary-color/20' : ''}`}>
                       {a.text}
                       <span className="inline-flex items-center justify-center mx-2 md:mx-4 relative w-8 h-8 md:w-14 md:h-14 border-2 border-[#b4975a]/30 rounded-full text-xs md:text-xl font-bold secondary-text">{a.number % 1000}</span>
                     </span>
                   ))}
                </div>
                <button 
                  onClick={markAsCompleted} 
                  className="mt-12 md:mt-20 secondary-bg text-white px-10 md:px-24 py-4 md:py-8 rounded-full text-xl md:text-4xl font-black shadow-2xl hover:scale-105 transition-transform"
                >
                  أتممت قراءة السورة ✅
                </button>
             </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 md:space-y-12 pb-24 animate-fadeIn font-amiri px-4">
      <div className={`p-8 md:p-24 rounded-[40px] md:rounded-[80px] shadow-3xl relative overflow-hidden ${theme === 'black' ? 'bg-[#121212]' : 'bg-white'} border-4 border-[#b4975a]/20`}>
        <div className="absolute inset-0 islamic-pattern opacity-5"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 text-center md:text-right">
           <div className="space-y-4 md:space-y-6">
              <h2 className="text-4xl md:text-7xl font-black secondary-text">{themeConfig.title}</h2>
              <p className="text-xl md:text-3xl font-bold text-slate-500 opacity-80">أتممت {completed.length} سورة من ١١٤</p>
           </div>
           <div className="bg-gradient-to-r from-[#b4975a] to-[#d4bc8d] p-8 md:p-12 rounded-[32px] md:rounded-[56px] text-white shadow-3xl text-center border-4 md:border-8 border-white/20 min-w-[200px] md:min-w-[280px]">
              <span className="text-4xl md:text-7xl font-black">{stars} ⭐</span>
              <p className="text-xs md:text-sm font-black uppercase tracking-widest mt-2">Faith Points</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-8">
        {surahs.map((surah) => {
          const isDone = completed.includes(surah.number);
          const isUnlocked = (surahs.length > 0 && surah.number === surahs[0].number) || completed.includes(surah.number - 1) || isDone;

          return (
            <button 
              key={surah.number} 
              disabled={levelLoading} 
              onClick={() => generateLevelContent(surah)}
              className={`p-4 md:p-6 rounded-[32px] md:rounded-[56px] border-4 transition-all relative overflow-hidden h-44 md:h-64 flex flex-col items-center justify-center text-center active:scale-95 group ${
                isDone ? 'bg-emerald-500 border-emerald-600 text-white shadow-2xl' : 
                `${theme === 'black' ? 'bg-[#1a1a1a] border-slate-800' : 'bg-white border-slate-100 shadow-xl'} hover:secondary-border`
              }`}
            >
              {isDone && <span className="absolute top-2 right-2 md:top-4 md:right-4 text-xl">✅</span>}
              <span className={`text-[10px] md:text-xs font-black mb-2 ${isDone ? 'text-white/70' : 'secondary-text'} tracking-widest uppercase`}>سورة {surah.number}</span>
              <h4 className="text-2xl md:text-4xl font-black mb-1 group-hover:scale-110 transition-transform">{surah.name}</h4>
              <span className={`text-[9px] md:text-[11px] font-bold opacity-60 tracking-tighter ${isDone ? 'text-white' : ''}`}>
                {surah.numberOfAyahs} {userAge < 16 ? 'آية' : 'Ayat'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default KidsAdventureView;
