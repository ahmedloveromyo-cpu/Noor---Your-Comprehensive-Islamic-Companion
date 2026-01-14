
import React, { useState } from 'react';
import { getAyahTafsir } from '../services/geminiService';
import { LanternIcon, SearchIcon, TeacherIcon } from '../components/Icons';

const TafsirView: React.FC<{ theme: string }> = ({ theme }) => {
  const [surahName, setSurahName] = useState('');
  const [ayahNumber, setAyahNumber] = useState('');
  const [tafsir, setTafsir] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!surahName.trim() || !ayahNumber.trim()) return;
    
    setLoading(true);
    setTafsir('');
    try {
      // We pass generic text for TafsirView's manual search
      const result = await getAyahTafsir(`الآية رقم ${ayahNumber} من سورة ${surahName}`, surahName, parseInt(ayahNumber));
      setTafsir(result);
    } catch (err) {
      console.error(err);
      setTafsir('عذراً، تعذر العثور على التفسير. يرجى التأكد من اسم السورة ورقم الآية.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fadeIn pb-10">
      <div className="text-center space-y-4">
        <p className="font-amiri text-2xl opacity-40">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        <div className="w-24 h-24 secondary-glow secondary-text rounded-[40px] flex items-center justify-center mx-auto mb-6 shadow-inner border-2 secondary-border">
           <TeacherIcon className="w-12 h-12" />
        </div>
        <h2 className={`text-5xl font-bold font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>تَفْسِيرُ القُرْآنِ الكَرِيمِ</h2>
        <p className="text-xl text-slate-500 font-medium font-amiri">"تَدَبَّرْ آيَاتِ اللهِ بِعُمقٍ وَفَهْمٍ مُستَنِيرٍ"</p>
      </div>

      <div className={`rounded-[56px] border shadow-2xl p-8 md:p-12 relative overflow-hidden transition-all duration-500 ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}>
        <div className="absolute top-0 right-10 opacity-5 pointer-events-none">
           <LanternIcon className="w-32 h-44 secondary-text" />
        </div>

        <form onSubmit={handleSearch} className="relative z-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-lg font-bold font-amiri secondary-text">اسم السورة</label>
              <input 
                type="text" 
                value={surahName}
                onChange={(e) => setSurahName(e.target.value)}
                placeholder="مثال: البقرة، الكهف..."
                className={`w-full px-6 py-4 rounded-2xl border-2 outline-none focus:ring-4 transition-all text-xl font-amiri ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-[#b4975a]/20' : 'bg-slate-50 border-slate-100 focus:ring-[#b4975a]/10'}`}
              />
            </div>
            <div className="space-y-3">
              <label className="text-lg font-bold font-amiri secondary-text">رقم الآية</label>
              <input 
                type="number" 
                value={ayahNumber}
                onChange={(e) => setAyahNumber(e.target.value)}
                placeholder="رقم الآية..."
                className={`w-full px-6 py-4 rounded-2xl border-2 outline-none focus:ring-4 transition-all text-xl font-amiri ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-[#b4975a]/20' : 'bg-slate-50 border-slate-100 focus:ring-[#b4975a]/10'}`}
              />
            </div>
          </div>
          <button 
            type="submit"
            className="w-full secondary-bg text-white py-5 rounded-2xl text-2xl font-bold font-amiri shadow-xl hover:brightness-110 active:scale-95 transition-all"
            disabled={loading}
          >
            {loading ? 'جاري البحث في كنوز التفسير...' : 'اطلب التفسير'}
          </button>
        </form>

        {tafsir && (
          <div className="mt-12 p-10 rounded-[48px] border-r-[15px] secondary-border shadow-inner text-right animate-fadeIn islamic-pattern relative z-10">
             <h4 className="text-3xl font-bold mb-6 font-amiri secondary-text">البيان والتبيين:</h4>
             <div className={`text-2xl leading-[2.2] font-amiri whitespace-pre-wrap ${theme === 'black' ? 'text-slate-300' : 'text-slate-700'}`}>
                {tafsir}
             </div>
          </div>
        )}
      </div>

      <div className={`p-8 rounded-[40px] border flex items-start space-x-6 space-x-reverse ${theme === 'black' ? 'bg-amber-950/20 border-amber-900/40' : 'bg-amber-50 border-amber-100'}`}>
        <span className="text-4xl">📚</span>
        <div>
          <h4 className={`text-xl font-bold mb-2 font-amiri ${theme === 'black' ? 'text-amber-400' : 'text-amber-900'}`}>حول التفسير الذكي</h4>
          <p className={`text-lg leading-relaxed font-amiri ${theme === 'black' ? 'text-amber-300/80' : 'text-amber-700'}`}>
            يعتمد نور في تقديم التفسير على تحليل متقدم للنصوص الشرعية مستنداً إلى أمهات كتب التفسير الموثوقة، ليوفر لك فهماً عميقاً وميسراً لكلام الله عز وجل.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TafsirView;
