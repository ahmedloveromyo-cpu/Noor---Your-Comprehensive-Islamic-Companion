
import React, { useState, useEffect } from 'react';
import { ClockIcon, BellIcon, LocationIcon, SparklesIcon, CalendarIcon } from '../components/Icons';
import { fetchPrayerTimes, getNextPrayer, formatCountdown, formatTo12h, PrayerData, PrayerTimings, getIslamicMilestones } from '../services/prayerService';

interface PrayerTimesViewProps {
  theme: string;
  userProfile: any;
  language: string;
  t: (k: string) => string;
}

const PrayerTimesView: React.FC<PrayerTimesViewProps> = ({ theme, userProfile, language, t }) => {
  const [prayerData, setPrayerData] = useState<PrayerData | null>(null);
  const [nextPrayerInfo, setNextPrayerInfo] = useState<any>(null);
  const [countdown, setCountdown] = useState('٠٠:٠٠:٠٠');
  const [locationLabel, setLocationLabel] = useState<string>('');
  const [milestone, setMilestone] = useState<any>(null);
  const isRTL = language === 'ar' || language === 'ur';

  useEffect(() => {
    const initData = async () => {
      setMilestone(getIslamicMilestones());
      
      let data: PrayerData | null = null;
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            setLocationLabel(`${lat.toFixed(2)}, ${lng.toFixed(2)}`);
            data = await fetchPrayerTimes({ lat, lng });
            setPrayerData(data);
          },
          async () => {
            const city = userProfile?.governorate || 'Cairo';
            setLocationLabel(`${userProfile?.governorate || 'القاهرة'}، مصر`);
            data = await fetchPrayerTimes({ city, country: 'Egypt' });
            setPrayerData(data);
          }
        );
      }
    };
    initData();
  }, [userProfile]);

  useEffect(() => {
    if (!prayerData?.timings) return;
    const updateTimer = () => {
      const next = getNextPrayer(prayerData.timings);
      setNextPrayerInfo(next);
      setCountdown(formatCountdown(next.date));
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [prayerData]);

  const toArabicDigits = (str: string) => isRTL ? str.replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[parseInt(d)]) : str;

  const prayerNames: (keyof PrayerTimings)[] = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const prayerLabels: Record<string, string> = {
    Fajr: isRTL ? 'الفجر' : 'Fajr',
    Sunrise: isRTL ? 'الشروق' : 'Sunrise',
    Dhuhr: isRTL ? 'الظهر' : 'Dhuhr',
    Asr: isRTL ? 'العصر' : 'Asr',
    Maghrib: isRTL ? 'المغرب' : 'Maghrib',
    Isha: isRTL ? 'العشاء' : 'Isha'
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fadeIn relative pb-20">
      {/* Location Header */}
      <div className={`p-8 rounded-[40px] border shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 islamic-pattern ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}>
        <div className="flex items-center space-x-6 space-x-reverse">
          <div className="w-16 h-16 secondary-bg text-white rounded-[24px] flex items-center justify-center shadow-lg"><LocationIcon className="w-8 h-8" /></div>
          <div>
            <h3 className="text-2xl font-bold font-amiri">{t('location')}</h3>
            <p className="text-slate-500 font-medium">{locationLabel}</p>
          </div>
        </div>
        <div className="text-center md:text-left">
           <p className="secondary-text font-black text-xs uppercase tracking-widest mb-1">{t('hijri_date')}</p>
           <p className="text-3xl font-black font-amiri">
             {toArabicDigits(prayerData?.hijri?.day || '')} {isRTL ? prayerData?.hijri?.month.ar : prayerData?.hijri?.month.en} {toArabicDigits(prayerData?.hijri?.year || '')}
           </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {prayerData?.timings ? prayerNames.map((key) => {
            const isNext = nextPrayerInfo?.name === key;
            return (
              <div key={key} className={`p-8 rounded-[40px] border shadow-sm transition-all group relative ${isNext ? 'secondary-border ring-4 ring-secondary-glow' : ''} ${theme === 'black' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                <div className="flex justify-between items-center mb-6">
                  <span className={`text-xl font-bold font-amiri ${isNext ? 'secondary-text' : 'text-slate-400'}`}>{prayerLabels[key]}</span>
                  <div className={`p-2 rounded-xl ${isNext ? 'secondary-bg text-white' : 'bg-slate-500/5 text-slate-300'}`}><BellIcon className="w-5 h-5" /></div>
                </div>
                <p className="text-6xl font-black font-amiri group-hover:secondary-text transition-colors">
                  {toArabicDigits(formatTo12h(prayerData.timings[key] as string).split(' ')[0])}
                  <span className="text-xl ms-2 opacity-40">{formatTo12h(prayerData.timings[key] as string).split(' ')[1]}</span>
                </p>
                {isNext && <p className="text-sm font-bold text-slate-400 mt-4 flex items-center"><ClockIcon className="w-4 h-4 me-2" /> {t('remaining')}: {countdown}</p>}
              </div>
            );
          }) : [...Array(6)].map((_, i) => <div key={i} className="h-44 rounded-[40px] animate-pulse bg-slate-500/5"></div>)}
        </div>

        {/* Hijri Quick Info Card */}
        <div className={`p-10 rounded-[56px] border shadow-2xl space-y-8 islamic-pattern ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}>
          <h4 className="text-3xl font-bold font-amiri flex items-center">
            <CalendarIcon className="w-8 h-8 me-4 secondary-text" />
            تاريخ اليوم
          </h4>
          <div className="space-y-6">
            <div className="text-center py-6 secondary-glow rounded-3xl border border-secondary-border/10">
               <p className="text-6xl font-black font-amiri secondary-text">{toArabicDigits(prayerData?.hijri?.day || '1')}</p>
               <p className="text-xl font-bold font-amiri opacity-60 mt-2">{isRTL ? prayerData?.hijri?.month.ar : prayerData?.hijri?.month.en}</p>
            </div>
            <div className="p-6 rounded-3xl bg-slate-500/5 border border-slate-500/10">
               <p className="text-sm font-bold text-slate-500 leading-relaxed text-center font-amiri">
                 "إن عدة الشهور عند الله اثنا عشر شهراً في كتاب الله يوم خلق السماوات والأرض منها أربعة حرم"
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrayerTimesView;
