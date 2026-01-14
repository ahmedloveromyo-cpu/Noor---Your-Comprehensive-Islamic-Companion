import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getDailyInspiration } from '../services/geminiService';
import { fetchPrayerTimes, getNextPrayer, formatCountdown, formatTo12h, PrayerData, getIslamicMilestones } from '../services/prayerService';
import { ClockIcon, LocationIcon, BellIcon, LanternIcon, SparklesIcon, PuzzleIcon, CompassIcon, BookOpenIcon, CalendarIcon } from '../components/Icons';

interface HomeViewProps { 
  theme: string; 
  userProfile: any; 
  language: string; 
  t: (key: string) => string; 
  isHorizontal: boolean;
}

const HomeView: React.FC<HomeViewProps> = ({ theme, userProfile, language, t, isHorizontal }) => {
  const [inspiration, setInspiration] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [prayerData, setPrayerData] = useState<PrayerData | null>(null);
  const [nextPrayerInfo, setNextPrayerInfo] = useState<any>(null);
  const [countdown, setCountdown] = useState('٠٠:٠٠:٠٠');
  const [milestone, setMilestone] = useState<any>(null);
  const [locationLabel, setLocationLabel] = useState<string>('');
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const isRTL = language === 'ar' || language === 'ur';
  const userAge = userProfile?.age ? parseInt(userProfile.age) : 25;

  useEffect(() => {
    const loadData = async () => {
      const inspo = await getDailyInspiration();
      setInspiration(inspo);
      setLoading(false);
    };
    loadData();
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const initPrayerTimes = async () => {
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
            setLocationLabel(`${userProfile?.governorate || (isRTL ? 'القاهرة' : 'Cairo')}، ${isRTL ? 'مصر' : 'Egypt'}`);
            data = await fetchPrayerTimes({ city, country: 'Egypt' });
            setPrayerData(data);
          }
        );
      }
    };
    initPrayerTimes();
  }, [userProfile, isRTL]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMilestone(getIslamicMilestones());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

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

  const toDigits = (str: string) => isRTL ? str.replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[parseInt(d)]) : str;

  const prayerList = prayerData?.timings ? [
    { name: isRTL ? 'الفجر' : 'Fajr', time: formatTo12h(prayerData.timings.Fajr), active: nextPrayerInfo?.name === 'Fajr' },
    { name: isRTL ? 'الظهر' : 'Dhuhr', time: formatTo12h(prayerData.timings.Dhuhr), active: nextPrayerInfo?.name === 'Dhuhr' },
    { name: isRTL ? 'العصر' : 'Asr', time: formatTo12h(prayerData.timings.Asr), active: nextPrayerInfo?.name === 'Asr' },
    { name: isRTL ? 'المغرب' : 'Maghrib', time: formatTo12h(prayerData.timings.Maghrib), active: nextPrayerInfo?.name === 'Maghrib' },
    { name: isRTL ? 'العشاء' : 'Isha', time: formatTo12h(prayerData.timings.Isha), active: nextPrayerInfo?.name === 'Isha' },
  ] : [];

  const getAdventureConfig = () => {
    if (userAge < 16) return {
      title: 'مغامرة البراعم 🧸',
      desc: 'استكشاف سور القرآن بألعاب ممتعة وقصص شيقة.',
      btn: 'ابدأ اللعب والتعلم الآن 🎈',
      color: 'from-amber-400 to-orange-500',
      icon: PuzzleIcon
    };
    if (userAge < 20) return {
      title: 'مغامرة الشباب 🚀',
      desc: 'ابنِ هويتك وواجه التحديات بنور الوحي الرباني.',
      btn: 'انطلق في التحدي الآن 🧭',
      color: 'from-indigo-600 to-blue-700',
      icon: CompassIcon
    };
    return {
      title: 'رحلة الهداية 🌿',
      desc: 'تأملات روحانية عميقة في رحاب ١١٤ سورة قرآنية.',
      btn: 'ابدأ رحلة التدبر 📖',
      color: 'from-emerald-700 to-teal-900',
      icon: SparklesIcon
    };
  };
  const adv = getAdventureConfig();

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fadeIn relative px-2">
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end gap-8">
        <div className={`text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'} space-y-3`}>
          <div className={`flex items-center justify-center ${isRTL ? 'lg:justify-start space-x-reverse' : 'lg:justify-start'} gap-4`}>
             <div className="w-14 h-14 secondary-bg rounded-2xl flex items-center justify-center shadow-md">
                <SparklesIcon className="w-7 h-7 text-white" />
             </div>
             <div className="flex flex-col">
              <h2 className={`text-3xl md:text-5xl font-black font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>
                {t('welcome')}، {userProfile?.name?.split(' ')[0]}
              </h2>
              <span className="text-[10px] font-bold secondary-text uppercase tracking-widest">
                {toDigits(userAge.toString())} {isRTL ? 'عاماً من النور' : 'years of light'}
              </span>
             </div>
          </div>
          <p className="text-xl font-medium font-amiri opacity-60">
            {currentTime.toLocaleDateString(isRTL ? 'ar-EG' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <div className="flex items-center justify-center lg:justify-start gap-2 text-slate-400 font-bold font-amiri text-sm">
            <LocationIcon className="w-4 h-4 secondary-text" />
            {locationLabel || (isRTL ? "جاري التحديد..." : "Locating...")}
          </div>
        </div>

        {milestone && (
          <div className="p-6 rounded-[32px] border shadow-md flex flex-col items-center justify-center transition-all bg-gradient-to-br from-[#b4975a] to-[#d4bc8d] border-white/20 text-white min-w-[280px]">
             <div className="flex items-center gap-2 mb-3">
                <CalendarIcon className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">المناسبة القادمة</span>
             </div>
             <h4 className="text-xl md:text-2xl font-black mb-4 font-amiri">{milestone.name}</h4>
             <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-black leading-none">{toDigits(milestone.days.toString())}</span>
                  <span className="text-[9px] uppercase font-bold mt-1 opacity-70">يوم</span>
                </div>
                <div className="w-px h-6 bg-white/20"></div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-black leading-none">{toDigits(milestone.hours.toString().padStart(2, '0'))}</span>
                  <span className="text-[9px] uppercase font-bold mt-1 opacity-70">ساعة</span>
                </div>
                <div className="w-px h-6 bg-white/20"></div>
                <div className="flex flex-col items-center">
                  <span className="text-2xl font-black leading-none">{toDigits(milestone.minutes.toString().padStart(2, '0'))}</span>
                  <span className="text-[9px] uppercase font-bold mt-1 opacity-70">دقيقة</span>
                </div>
             </div>
          </div>
        )}
      </div>

      <Link to="/kids" className={`block p-8 md:p-10 rounded-[40px] bg-gradient-to-r ${adv.color} text-white shadow-lg relative overflow-hidden transition-all hover:scale-[1.01] active:scale-95 group`}>
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-right space-y-2">
              <h3 className="text-3xl md:text-5xl font-black font-amiri">{adv.title}</h3>
              <p className="text-base md:text-xl font-medium opacity-80 max-w-xl font-amiri">{adv.desc}</p>
            </div>
            <div className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-lg shadow-md transition-all group-hover:scale-105">
              {adv.btn}
            </div>
         </div>
      </Link>

      <div className={`grid gap-8 ${isHorizontal ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'}`}>
        <div className={`${isHorizontal ? '' : 'lg:col-span-2'} rounded-[40px] p-8 md:p-12 relative overflow-hidden shadow-sm border transition-all ${theme === 'black' ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'}`}>
          <div className="relative z-10 space-y-6">
            <div className={`flex items-center ${isRTL ? 'space-x-reverse' : ''} gap-3`}>
              <span className="w-2 h-2 secondary-bg rounded-full animate-pulse"></span>
              <span className="text-sm font-black secondary-text uppercase tracking-widest font-amiri">{t('next_call')}</span>
            </div>
            <h3 className={`font-black font-amiri leading-none text-6xl md:text-[10rem] ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>
              {isRTL ? nextPrayerInfo?.label : nextPrayerInfo?.name || '...'}
            </h3>
            <div className={`flex items-center gap-4 w-fit px-6 py-3 rounded-2xl border transition-all ${theme === 'black' ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <ClockIcon className="w-6 h-6 secondary-text" />
              <p className="secondary-text text-xl md:text-3xl font-black font-amiri">
                {t('remaining')}: {toDigits(countdown)}
              </p>
            </div>
          </div>
        </div>

        <div className={`rounded-[40px] p-8 shadow-sm border flex flex-col ${theme === 'black' ? 'bg-[#0f172a] border-slate-800' : 'bg-white border-slate-100'}`}>
          <h4 className="font-black mb-6 flex items-center font-amiri text-2xl">🕌 {t('prayer')}</h4>
          <div className={`flex ${isHorizontal ? 'overflow-x-auto no-scrollbar pb-2 gap-4 snap-x' : 'flex-col gap-3'}`}>
            {prayerList.map((p) => (
              <div key={p.name} className={`flex items-center justify-between p-4 rounded-2xl transition-all flex-shrink-0 snap-center ${isHorizontal ? 'min-w-[120px] flex-col gap-2' : ''} ${p.active ? 'secondary-bg text-white shadow-md' : 'bg-slate-500/5'}`}>
                <span className="text-lg font-amiri font-black">{p.name}</span>
                <span className="text-base font-bold">{toDigits(p.time)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeView;