
import React, { useState } from 'react';
import { CalculatorIcon } from '../components/Icons';

// Added theme prop to ZakatView component
const ZakatView: React.FC<{ theme: string }> = ({ theme }) => {
  const [cash, setCash] = useState(0);
  const [gold, setGold] = useState(0);
  const [investments, setInvestments] = useState(0);
  const [debts, setDebts] = useState(0);

  const nisabThreshold = 5000; 
  const totalWealth = cash + gold + investments - debts;
  const isEligible = totalWealth >= nisabThreshold;
  const zakatAmount = isEligible ? totalWealth * 0.025 : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-10 animate-fadeIn pb-10">
      <div className="text-center space-y-4">
        <div className={`w-20 h-20 rounded-[32px] flex items-center justify-center mx-auto mb-6 shadow-inner rotate-12 ${theme === 'black' ? 'bg-slate-800 text-emerald-400' : 'bg-emerald-100 text-emerald-600'}`}>
           <CalculatorIcon className="w-10 h-10 -rotate-12" />
        </div>
        <h2 className={`text-4xl font-bold font-quran ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>حاسبة الزكاة</h2>
        <p className="text-lg text-slate-500 font-medium">احسب فريضة الزكاة بكل سهولة ويسر</p>
      </div>

      <div className={`rounded-[40px] p-10 border shadow-xl islamic-pattern space-y-10 ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-100'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label className={`text-lg font-bold font-quran ${theme === 'black' ? 'text-slate-300' : 'text-slate-700'}`}>النقد والأرصدة البنكية</label>
            <div className="relative">
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">ج.م</span>
              <input 
                type="number" 
                value={cash}
                onChange={(e) => setCash(Number(e.target.value))}
                className={`w-full pr-14 pl-4 py-4 rounded-2xl border outline-none focus:ring-4 transition-all text-xl font-bold ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-emerald-500/20 focus:border-emerald-500' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500/10 focus:border-emerald-500'}`}
              />
            </div>
          </div>
          <div className="space-y-3">
            <label className={`text-lg font-bold font-quran ${theme === 'black' ? 'text-slate-300' : 'text-slate-700'}`}>قيمة الذهب والفضة</label>
            <div className="relative">
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">ج.م</span>
              <input 
                type="number" 
                value={gold}
                onChange={(e) => setGold(Number(e.target.value))}
                className={`w-full pr-14 pl-4 py-4 rounded-2xl border outline-none focus:ring-4 transition-all text-xl font-bold ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-emerald-500/20 focus:border-emerald-500' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500/10 focus:border-emerald-500'}`}
              />
            </div>
          </div>
          <div className="space-y-3">
            <label className={`text-lg font-bold font-quran ${theme === 'black' ? 'text-slate-300' : 'text-slate-700'}`}>الاستثمارات والأسهم</label>
            <div className="relative">
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">ج.م</span>
              <input 
                type="number" 
                value={investments}
                onChange={(e) => setInvestments(Number(e.target.value))}
                className={`w-full pr-14 pl-4 py-4 rounded-2xl border outline-none focus:ring-4 transition-all text-xl font-bold ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-emerald-500/20 focus:border-emerald-500' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500/10 focus:border-emerald-500'}`}
              />
            </div>
          </div>
          <div className="space-y-3">
            <label className={`text-lg font-bold font-quran ${theme === 'black' ? 'text-slate-300' : 'text-slate-700'}`}>الديون المستحقة (للخصم)</label>
            <div className="relative">
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">ج.م</span>
              <input 
                type="number" 
                value={debts}
                onChange={(e) => setDebts(Number(e.target.value))}
                className={`w-full pr-14 pl-4 py-4 rounded-2xl border outline-none focus:ring-4 transition-all text-xl font-bold ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-emerald-500/20 focus:border-emerald-500' : 'bg-slate-50 border-slate-200 focus:ring-emerald-500/10 focus:border-emerald-500'}`}
              />
            </div>
          </div>
        </div>

        <div className={`pt-10 border-t flex flex-col md:flex-row items-center justify-between gap-10 ${theme === 'black' ? 'border-slate-800' : 'border-slate-100'}`}>
          <div className="text-center md:text-right">
            <p className="text-lg text-slate-500 font-medium mb-1 font-quran">صافي الثروة الزكوية</p>
            <p className={`text-5xl font-black font-quran ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>{totalWealth.toLocaleString()} ج.م</p>
          </div>
          <div className={`p-10 rounded-[32px] flex-1 text-center transition-all ${isEligible ? 'bg-emerald-600 text-white shadow-2xl shadow-emerald-200' : theme === 'black' ? 'bg-slate-800 text-slate-500' : 'bg-slate-100 text-slate-500'}`}>
            {isEligible ? (
              <>
                <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-3 font-quran">إجمالي الزكاة المستحقة</p>
                <p className="text-6xl font-black font-quran">{zakatAmount.toLocaleString()} ج.م</p>
              </>
            ) : (
              <p className="text-xl font-bold font-quran">الثروة لم تبلغ النصاب بعد</p>
            )}
          </div>
        </div>
      </div>

      <div className={`p-8 rounded-[32px] border flex items-start space-x-6 space-x-reverse ${theme === 'black' ? 'bg-emerald-950/20 border-emerald-900/40' : 'bg-emerald-50 border-emerald-100'}`}>
        <span className="text-4xl">💡</span>
        <div>
          <h4 className={`text-xl font-bold mb-2 font-quran ${theme === 'black' ? 'text-emerald-400' : 'text-emerald-900'}`}>هل تعلم؟</h4>
          <p className={`text-lg leading-relaxed font-quran ${theme === 'black' ? 'text-emerald-300/80' : 'text-emerald-700'}`}>
            الزكاة هي الركن الثالث من أركان الإسلام، وهي فريضة مالية تُدفع للمستحقين بنسبة ٢.٥٪ من الأموال التي حال عليها الحول وبلغت النصاب.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ZakatView;
