
import React, { useState } from 'react';
import { LanternIcon, CalendarIcon, SparklesIcon, BookOpenIcon } from '../components/Icons';

const hijriMonths = [
  { name: 'محرم', meaning: 'المحرّم، شهر الله المحرّم وهو أول شهور السنة الهجرية.', type: 'حرام' },
  { name: 'صفر', meaning: 'سمي صفراً لخلوّ ديار العرب من أهلها للحرب.', type: 'عادي' },
  { name: 'ربيع الأول', meaning: 'سمي بذلك لارتباع الناس فيه وخصوبة الأرض.', type: 'عادي' },
  { name: 'ربيع الآخر', meaning: 'تابع لربيع الأول في التسمية والاستمرارية.', type: 'عادي' },
  { name: 'جمادى الأولى', meaning: 'سمي بذلك لجمود الماء فيه من البرد.', type: 'عادي' },
  { name: 'جمادى الآخرة', meaning: 'تابع لجمادى الأولى في التسمية.', type: 'عادي' },
  { name: 'رجب', meaning: 'من الأشهر الحرم، وهو شهر التعظيم والترجيب.', type: 'حرام' },
  { name: 'شعبان', meaning: 'سمي بذلك لتشعب القبائل فيه طلباً للمال أو الماء.', type: 'عادي' },
  { name: 'رمضان', meaning: 'شهر الصيام، سمي بذلك من الرمضاء (شدة الحر).', type: 'مبارك' },
  { name: 'شوال', meaning: 'سمي بذلك لأن الإبل تشول بأذنابها فيه.', type: 'عادي' },
  { name: 'ذو القعدة', meaning: 'من الأشهر الحرم، سمي بذلك لقعود العرب فيه عن القتال.', type: 'حرام' },
  { name: 'ذو الحجة', meaning: 'من الأشهر الحرم، شهر الحج إلى بيت الله الحرام.', type: 'حرام' }
];

const islamicEvents = [
  { date: '١ محرم', title: 'رأس السنة الهجرية', month: 'محرم', desc: 'بداية العام الهجري الجديد ذكرى هجرة الرسول ﷺ.' },
  { date: '١٠ محرم', title: 'يوم عاشوراء', month: 'محرم', desc: 'اليوم الذي نجى الله فيه موسى عليه السلام من فرعون.' },
  { date: '١٢ ربيع الأول', title: 'المولد النبوي الشريف', month: 'ربيع الأول', desc: 'ذكرى ميلاد خير البرية نبينا محمد ﷺ.' },
  { date: '٢٧ رجب', title: 'الإسراء والمعراج', month: 'رجب', desc: 'ذكرى الرحلة المعجزة للنبي ﷺ من مكة للمقدس وللسماء.' },
  { date: '١٥ شعبان', title: 'ليلة النصف من شعبان', month: 'شعبان', desc: 'ليلة مباركة تم فيها تحويل القبلة من القدس إلى مكة.' },
  { date: '١ رمضان', title: 'بداية شهر رمضان', month: 'رمضان', desc: 'أول أيام شهر الصيام والقرآن والبركات.' },
  { date: '١٧ رمضان', title: 'غزوة بدر الكبرى', month: 'رمضان', desc: 'يوم الفرقان الذي أعز الله فيه جند الإسلام.' },
  { date: '٢٧ رمضان', title: 'ليلة القدر (راجح)', month: 'رمضان', desc: 'ليلة هي خير من ألف شهر نزل فيها القرآن.' },
  { date: '١ شوال', title: 'عيد الفطر المبارك', month: 'شوال', desc: 'فرحة المسلمين بإتمام صيام شهر رمضان.' },
  { date: '٨ ذي الحجة', title: 'يوم التروية', month: 'ذو الحجة', desc: 'بداية مناسك الحج حيث يتوجه الحجاج إلى منى.' },
  { date: '٩ ذي الحجة', title: 'يوم عرفة', month: 'ذو الحجة', desc: 'أعظم أيام السنة وخير يوم طلعت عليه الشمس.' },
  { date: '١٠ ذي الحجة', title: 'عيد الأضحى المبارك', month: 'ذو الحجة', desc: 'يوم النحر وذكرى فداء إسماعيل عليه السلام.' }
];

const HijriCalendarView: React.FC<{ theme: string; isHorizontal?: boolean }> = ({ theme, isHorizontal }) => {
  const [activeTab, setActiveTab] = useState<'months' | 'events'>('months');

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-fadeIn pb-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <p className="font-amiri text-2xl opacity-40">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        <div className="w-24 h-24 secondary-glow secondary-text rounded-[40px] flex items-center justify-center mx-auto mb-6 shadow-inner border-2 secondary-border">
           <CalendarIcon className="w-12 h-12" />
        </div>
        <h2 className={`text-5xl font-bold font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>التقويم الهجري</h2>
        <p className="text-xl text-slate-500 font-medium font-amiri max-w-2xl mx-auto">
          استكشف الشهور العربية وتعرف على المناسبات الإسلامية الكبرى التي تضيء عامنا الإيماني.
        </p>
      </div>

      {/* Navigation Tabs - Respects isHorizontal */}
      <div className={`flex ${isHorizontal ? 'overflow-x-auto no-scrollbar justify-start' : 'justify-center'}`}>
        <div className={`p-2 rounded-[32px] flex space-x-2 space-x-reverse border flex-nowrap ${theme === 'black' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
          <button 
            onClick={() => setActiveTab('months')}
            className={`px-10 py-4 rounded-[24px] font-amiri text-2xl font-bold transition-all whitespace-nowrap ${activeTab === 'months' ? 'secondary-bg text-white shadow-lg scale-105' : 'text-slate-400 hover:text-slate-600'}`}
          >
            الأشهر الهجرية
          </button>
          <button 
            onClick={() => setActiveTab('events')}
            className={`px-10 py-4 rounded-[24px] font-amiri text-2xl font-bold transition-all whitespace-nowrap ${activeTab === 'events' ? 'secondary-bg text-white shadow-lg scale-105' : 'text-slate-400 hover:text-slate-600'}`}
          >
            المناسبات الإسلامية
          </button>
        </div>
      </div>

      {activeTab === 'months' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fadeIn">
          {hijriMonths.map((month, idx) => (
            <div 
              key={month.name}
              className={`p-8 rounded-[40px] border shadow-xl relative overflow-hidden group transition-all hover:-translate-y-2 hover:secondary-border ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}
            >
              <div className="absolute top-0 right-6 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                 <LanternIcon className="w-20 h-28 secondary-text" />
              </div>
              
              <div className="flex items-center justify-between mb-4">
                 <div className={`text-sm font-black px-4 py-1 rounded-full ${
                   month.type === 'حرام' ? 'bg-red-500/10 text-red-500' : 
                   month.type === 'مبارك' ? 'bg-emerald-500/10 text-emerald-500' : 
                   'bg-slate-500/10 text-slate-400'
                 }`}>
                   {month.type === 'حرام' ? 'شهر حرام' : month.type === 'مبارك' ? 'شهر مبارك' : 'شهر عادي'}
                 </div>
                 <div className="w-12 h-12 secondary-bg/10 secondary-text rounded-2xl flex items-center justify-center font-black text-xl shadow-inner border border-secondary-border/20">
                   {idx + 1}
                 </div>
              </div>

              <h3 className={`text-4xl font-bold font-amiri mb-4 ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>{month.name}</h3>
              <p className={`text-xl font-amiri leading-relaxed h-28 overflow-hidden ${theme === 'black' ? 'text-slate-400' : 'text-slate-600'}`}>
                {month.meaning}
              </p>
              
              <div className="absolute -bottom-6 -left-6 text-9xl font-black text-slate-500 opacity-5 group-hover:opacity-10 transition-opacity rotate-12">
                {idx + 1}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
          {islamicEvents.map((event, idx) => (
            <div 
              key={event.title}
              className={`p-8 rounded-[40px] border shadow-lg flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group hover:secondary-border transition-all ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-100'}`}
            >
              <div className={`w-32 h-32 rounded-[32px] flex flex-col items-center justify-center shrink-0 border-2 shadow-inner transition-all group-hover:secondary-bg group-hover:text-white ${theme === 'black' ? 'bg-slate-900 border-slate-800 secondary-text' : 'bg-slate-50 border-slate-100 secondary-text'}`}>
                 <span className="text-3xl font-black font-amiri leading-none">{event.date.split(' ')[0]}</span>
                 <span className="text-sm font-bold uppercase tracking-widest mt-2">{event.month}</span>
              </div>
              
              <div className="flex-1 text-center md:text-right space-y-2">
                 <h3 className={`text-3xl font-bold font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>{event.title}</h3>
                 <p className={`text-xl font-amiri leading-relaxed opacity-70 ${theme === 'black' ? 'text-slate-300' : 'text-slate-600'}`}>{event.desc}</p>
              </div>

              <div className="hidden md:flex flex-col items-center space-y-2 opacity-20 group-hover:opacity-100 transition-opacity">
                 <SparklesIcon className="w-8 h-8 secondary-text" />
                 <span className="text-[10px] font-black secondary-text uppercase">مقدس</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer / Tip */}
      <div className={`p-10 rounded-[56px] border-2 border-dashed flex flex-col lg:flex-row items-center justify-between text-center lg:text-right gap-8 ${theme === 'black' ? 'bg-emerald-950/10 border-emerald-900/20 shadow-black' : 'bg-emerald-50 border-emerald-100 shadow-emerald-100'}`}>
        <div className="space-y-4">
          <h4 className={`text-3xl font-bold font-amiri ${theme === 'black' ? 'text-emerald-400' : 'text-emerald-800'}`}>تذكير بالأيام البيض</h4>
          <p className={`text-xl font-amiri max-w-2xl ${theme === 'black' ? 'text-emerald-200/70' : 'text-emerald-700'}`}>
            يُندب للمسلم صيام الأيام البيض من كل شهر هجري: ١٣، ١٤، ١٥. صيامها كصيام الدهر كما ورد في السنة النبوية المطهرة.
          </p>
        </div>
        <div className="shrink-0 flex space-x-4 space-x-reverse">
           <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
              <SparklesIcon className="w-8 h-8 text-white" />
           </div>
        </div>
      </div>
    </div>
  );
};

export default HijriCalendarView;
