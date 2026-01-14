
import React, { useState } from 'react';
import { getHadithKnowledge } from '../services/geminiService';
import { LibraryIcon, SearchIcon, CopyIcon, SparklesIcon } from '../components/Icons';

const KnowledgeView: React.FC<{ theme: string; language: string; t: (k: string) => string }> = ({ theme, language, t }) => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'none' | 'hadith' | 'explanation'>('none');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await getHadithKnowledge(query);
      setResponse(res);
    } catch (err) {
      console.error(err);
      alert("عذراً، حدث خطأ أثناء جلب المعلومات.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, type: 'hadith' | 'explanation') => {
    navigator.clipboard.writeText(text).then(() => {
      setCopyStatus(type);
      setTimeout(() => setCopyStatus('none'), 2000);
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20 animate-fadeIn">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 secondary-bg text-white rounded-[28px] flex items-center justify-center mx-auto mb-6 shadow-xl">
          <LibraryIcon className="w-10 h-10" />
        </div>
        <h2 className="text-5xl font-black font-amiri">{t('knowledge')}</h2>
        <p className="text-xl text-slate-500 font-amiri">{t('search_placeholder')}</p>
      </div>

      <form onSubmit={handleSearch} className="relative group">
        <input 
          type="text" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder={t('search_placeholder')}
          className={`w-full px-10 py-8 rounded-[40px] border-2 outline-none focus:ring-8 transition-all text-2xl font-amiri shadow-2xl ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-white border-slate-50 text-slate-800 focus:ring-secondary-glow'}`}
        />
        <button type="submit" className="absolute left-4 top-1/2 -translate-y-1/2 secondary-bg text-white px-10 py-5 rounded-3xl font-bold font-amiri text-2xl" disabled={loading}>
          {loading ? <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div> : t('next')}
        </button>
      </form>

      {response && (
        <div className="space-y-10 animate-fadeIn">
          <div className={`p-12 rounded-[56px] border shadow-inner relative group/card ${theme === 'black' ? 'bg-slate-900 border-slate-800' : 'bg-[#fcf9f2] border-slate-100'}`}>
            <div className="flex justify-between items-center mb-6">
              <span className="secondary-text font-black text-xs uppercase tracking-widest flex items-center">
                <SparklesIcon className="w-4 h-4 me-2" /> الحديث الشريف
              </span>
              <button 
                onClick={() => handleCopy(response.hadithText, 'hadith')}
                className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-xl transition-all ${copyStatus === 'hadith' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:secondary-text bg-slate-500/5'}`}
              >
                <CopyIcon className="w-5 h-5" />
                <span className="text-xs font-bold">{copyStatus === 'hadith' ? 'تم النسخ!' : 'نسخ الحديث'}</span>
              </button>
            </div>
            <p className="text-4xl md:text-5xl leading-[2] font-amiri font-bold text-center drop-shadow-sm">{response.hadithText}</p>
          </div>

          <div className={`p-12 rounded-[56px] border shadow-2xl relative group/card ${theme === 'black' ? 'bg-[#1a1a1a] border-slate-800' : 'bg-white border-slate-50'}`}>
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-2xl font-black secondary-text font-amiri">الشرح والبيان:</h4>
              <button 
                onClick={() => handleCopy(response.explanation, 'explanation')}
                className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-xl transition-all ${copyStatus === 'explanation' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:secondary-text bg-slate-500/5'}`}
              >
                <CopyIcon className="w-5 h-5" />
                <span className="text-xs font-bold">{copyStatus === 'explanation' ? 'تم النسخ!' : 'نسخ الشرح'}</span>
              </button>
            </div>
            <p className="text-2xl leading-[2.2] font-amiri text-justify opacity-80">{response.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default KnowledgeView;
