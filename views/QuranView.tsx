
import React, { useState, useEffect } from 'react';
import { SearchIcon, BookOpenIcon } from '../components/Icons';
import { getAyahTafsir } from '../services/geminiService';

interface QuranViewProps {
  fontClass: string;
  theme: string;
  language: string;
  t: (key: string) => string;
}

const QuranView: React.FC<QuranViewProps> = ({ fontClass, theme, language, t }) => {
  const [surahs, setSurahs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSurah, setSelectedSurah] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAyah, setSelectedAyah] = useState<number | null>(null);
  const [tafsir, setTafsir] = useState<string | null>(null);
  const [tafsirLoading, setTafsirLoading] = useState(false);
  const [currentAyahs, setCurrentAyahs] = useState<any[]>([]);
  const [ayahsLoading, setAyahsLoading] = useState(false);

  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const response = await fetch('https://api.alquran.cloud/v1/surah');
        const data = await response.json();
        setSurahs(data.data);
      } catch (err) {
        console.error("Failed to fetch surahs");
      } finally {
        setLoading(false);
      }
    };
    fetchSurahs();
  }, []);

  useEffect(() => {
    if (selectedSurah) {
      setAyahsLoading(true);
      setCurrentAyahs([]);
      fetch(`https://api.alquran.cloud/v1/surah/${selectedSurah.number}`)
        .then(res => res.json())
        .then(data => {
          setCurrentAyahs(data.data.ayahs);
        })
        .catch(err => console.error("Failed to fetch ayahs"))
        .finally(() => setAyahsLoading(false));
    }
  }, [selectedSurah]);

  const handleAyahClick = async (ayahText: string, surahName: string, ayahNumber: number) => {
    if (selectedAyah === ayahNumber) {
      setSelectedAyah(null);
      setTafsir(null);
      return;
    }

    setSelectedAyah(ayahNumber);
    setTafsirLoading(true);
    setTafsir(null);
    try {
      const result = await getAyahTafsir(ayahText, surahName, ayahNumber);
      setTafsir(result);
    } catch (err) {
      setTafsir("تعذر تحميل التفسير حالياً.");
    } finally {
      setTafsirLoading(false);
    }
  };

  const filteredSurahs = surahs.filter(s => 
    s.name.includes(searchQuery) ||
    s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.number.toString() === searchQuery
  );

  if (selectedSurah) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-24">
        <div className="flex justify-between items-center px-2">
          <button 
            onClick={() => { setSelectedSurah(null); setSelectedAyah(null); setTafsir(null); }}
            className={`font-bold px-5 py-2 rounded-xl transition-all font-amiri text-lg border ${theme === 'black' ? 'text-white border-slate-700 bg-slate-800/50' : 'text-[#8c7441] border-[#b4975a]/30 bg-white'}`}
          >
            ← الفهرس
          </button>
        </div>

        <div className={`relative p-6 md:p-12 rounded-[40px] shadow-xl transition-all duration-700 border-2 ${theme === 'black' ? 'bg-[#0d0d0d] border-slate-800' : 'bg-[#fffef7] border-[#b4975a]/10'}`}>
          <div className="text-center relative z-10 flex flex-col items-center">
            <div className="border-y-2 border-[#b4975a]/40 py-4 px-10 mb-8 w-full max-w-sm">
               <h2 className={`text-2xl md:text-4xl font-amiri font-black ${theme === 'black' ? 'text-white' : 'text-[#8c7441]'}`}>
                 سورة {selectedSurah.name}
               </h2>
            </div>

            {ayahsLoading ? (
              <div className="py-20 animate-pulse text-2xl font-amiri secondary-text">جاري استحضار الآيات...</div>
            ) : (
              <>
                {selectedSurah.number !== 1 && selectedSurah.number !== 9 && (
                  <div className="mb-8 text-2xl md:text-4xl font-amiri font-bold secondary-text">
                    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                  </div>
                )}

                <div className={`text-right ${fontClass} text-[1.4rem] md:text-[2.2rem] leading-[2.6] text-justify font-medium w-full max-w-3xl`}>
                  {currentAyahs.map((ayah) => (
                    <span 
                      key={ayah.number} 
                      onClick={() => handleAyahClick(ayah.text, selectedSurah.name, ayah.numberInSurah)}
                      className={`inline cursor-pointer rounded-lg px-1 transition-all duration-300 ${selectedAyah === ayah.numberInSurah ? 'bg-[#b4975a]/20' : 'hover:bg-[#b4975a]/5'}`}
                    >
                      {ayah.text}
                      <span className="inline-flex items-center justify-center mx-2 md:mx-4 relative">
                        <svg className={`w-10 h-10 md:w-12 md:h-12 ${theme === 'black' ? 'text-slate-600' : 'text-[#b4975a]/40'}`} viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" fill="none" />
                          <text x="50" y="60" fontSize="24" fontWeight="bold" textAnchor="middle" fill="currentColor" className="font-amiri">{ayah.numberInSurah}</text>
                        </svg>
                      </span>
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {selectedAyah && (
          <div className="animate-fadeIn">
            <div className={`p-8 rounded-[40px] border-l-8 secondary-border shadow-lg ${theme === 'black' ? 'bg-[#1e293b] text-slate-200' : 'bg-white text-slate-800'}`}>
               <div className="flex justify-between items-center mb-6">
                  <h4 className="text-xl font-black secondary-text font-amiri">تفسير الآية {selectedAyah}</h4>
                  <button onClick={() => { setSelectedAyah(null); setTafsir(null); }} className="text-slate-400 text-2xl">×</button>
               </div>
               {tafsirLoading ? (
                 <div className="py-6 text-center animate-pulse font-amiri text-lg">جاري تحميل البيان...</div>
               ) : (
                 <p className="text-lg md:text-xl leading-relaxed font-amiri opacity-90">{tafsir}</p>
               )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 rounded-[40px] border shadow-sm ${theme === 'black' ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-50'}`}>
        <h2 className={`text-3xl md:text-4xl font-black flex items-center font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>
          <BookOpenIcon className="w-8 h-8 md:w-10 md:h-10 secondary-text ml-4" />
          فهرس السور
        </h2>
        <div className="relative w-full md:w-80">
          <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
          <input 
            type="text" 
            placeholder="بحث عن سورة..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pr-12 pl-4 py-3 rounded-2xl border outline-none font-amiri text-xl transition-all ${theme === 'black' ? 'bg-slate-800 border-slate-700 text-white focus:border-secondary-color' : 'bg-slate-50 border-slate-100 text-slate-800 focus:border-secondary-color'}`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSurahs.map((surah) => (
          <button 
            key={surah.number}
            onClick={() => setSelectedSurah(surah)}
            className={`p-6 rounded-[32px] border shadow-sm hover:secondary-border hover:shadow-md transition-all text-right flex items-center group active:scale-95 ${theme === 'black' ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-50'}`}
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ml-4 border transition-all ${theme === 'black' ? 'bg-slate-800 text-slate-400 border-slate-700 group-hover:secondary-bg group-hover:text-white' : 'bg-slate-50 text-[#8c7441] border-[#b4975a]/10 group-hover:secondary-bg group-hover:text-white'}`}>
              {surah.number}
            </div>
            <div className="flex-1">
              <h4 className={`text-xl font-black font-amiri group-hover:secondary-text transition-colors ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>{surah.name}</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{surah.englishName}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuranView;
