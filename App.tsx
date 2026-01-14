
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { 
  HomeIcon, BookOpenIcon, ClockIcon, SebhaIcon, TeacherIcon, 
  CogIcon, UserIcon, LibraryIcon, SparklesIcon, PuzzleIcon,
  ScrollIcon, CalculatorIcon, CompassIcon
} from './components/Icons';
import HomeView from './views/HomeView';
import QuranView from './views/QuranView';
import PrayerTimesView from './views/PrayerTimesView';
import SebhaView from './views/SebhaView';
import TeacherView from './views/TeacherView';
import SettingsView from './views/SettingsView';
import KnowledgeView from './views/KnowledgeView';
import AthkarView from './views/AthkarView';
import LoginView from './views/LoginView';
import SignupView from './views/SignupView';
import ProfileView from './views/ProfileView';
import KidsAdventureView from './views/KidsAdventureView';
import CharactersView from './views/CharactersView';
import ZakatView from './views/ZakatView';
import { translations, supportedLanguages } from './services/translations';

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ...');
  const [isExiting, setIsExiting] = useState(false);

  const loadingPhrases = [
    { threshold: 0, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ...' },
    { threshold: 20, text: 'يُهَيِّئُ لَكُم مِّنْ أَمْرِكُم مِّرْفَقًا...' },
    { threshold: 45, text: 'جَارٍ اِسْتِحْضَارُ أَنْوَارِ الوَحْيِ...' },
    { threshold: 70, text: 'تَهْيِئَةُ مَوَاقِيتِ الصَّلَاةِ وَالقِبْلَةِ...' },
    { threshold: 90, text: 'أَهْلًا بِكَ فِي رِحَابِ الهُدَى...' }
  ];

  useEffect(() => {
    const duration = 3000; 
    const intervalTime = 20;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 600); 
          }, 300);
          return 100;
        }
        const phrase = [...loadingPhrases].reverse().find(p => next >= p.threshold);
        if (phrase && phrase.text !== loadingText) {
          setLoadingText(phrase.text);
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`fixed inset-0 z-[9999] bg-[#020617] flex flex-col items-center justify-center transition-all duration-700 ${isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100'}`}>
      <div className="relative z-20 flex flex-col items-center">
        <div className="w-48 h-48 md:w-56 md:h-56 rounded-[60px] bg-gradient-to-br from-[#b4975a] to-[#8c7441] flex items-center justify-center border-4 border-white/10 shadow-[0_0_50px_rgba(180,151,90,0.3)] mb-10">
           <span className="text-[10rem] md:text-[12rem] text-white select-none font-amiri translate-y-[-8px] animate-pulse">ن</span>
        </div>
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-widest font-amiri">نور الهداية</h1>
          <p className="text-sm md:text-base text-[#b4975a]/60 font-medium uppercase tracking-[0.4em]">Islamic Companion</p>
        </div>
      </div>
      
      <div className="absolute bottom-24 w-64 md:w-80 flex flex-col items-center space-y-4">
        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-[#b4975a] transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="text-xs font-black text-[#b4975a] uppercase tracking-widest font-amiri animate-pulse">
          {loadingText}
        </span>
      </div>
    </div>
  );
};

const AppContent = () => {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(localStorage.getItem('noor-theme') || 'white');
  const [fontClass, setFontClass] = useState(localStorage.getItem('noor-font') || 'font-amiri');
  const [color1, setColor1] = useState(localStorage.getItem('noor-color-1') || '#b4975a');
  const [color2, setColor2] = useState(localStorage.getItem('noor-color-2') || '#d4bc8d');
  const [language, setLanguage] = useState(localStorage.getItem('noor-lang') || 'ar');
  const [isMixColor, setIsMixColor] = useState(localStorage.getItem('noor-mix-color') === 'true');
  const [dynamicTrans] = useState<any>(JSON.parse(localStorage.getItem(`noor-cache-${language}`) || '{}'));
  const [userProfile, setUserProfile] = useState<any>(JSON.parse(localStorage.getItem('noor-user') || 'null'));
  
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  const currentLangInfo = supportedLanguages.find(l => l.id === language) || supportedLanguages[0];
  const isRTL = currentLangInfo.dir === 'rtl';

  const t = useCallback((key: string) => {
    if (dynamicTrans[key]) return dynamicTrans[key];
    const langDict = translations[language] || translations['en'];
    return langDict[key] || translations['en'][key] || key;
  }, [language, dynamicTrans]);

  useEffect(() => {
    document.body.className = `theme-${theme} ${fontClass} overflow-x-hidden ${isMixColor ? 'mix-color-enabled' : ''}`;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.style.setProperty('--secondary-color', color1);
    document.documentElement.style.setProperty('--secondary-color-alt', color2);
    
    localStorage.setItem('noor-theme', theme);
    localStorage.setItem('noor-font', fontClass);
    localStorage.setItem('noor-color-1', color1);
    localStorage.setItem('noor-color-2', color2);
    localStorage.setItem('noor-lang', language);
    localStorage.setItem('noor-mix-color', isMixColor.toString());
  }, [theme, fontClass, color1, color2, language, isRTL, isMixColor]);

  const handleLogout = () => {
    setUserProfile(null);
    localStorage.removeItem('noor-user');
  };

  const handleProfileUpdate = (updates: any) => {
    const newProfile = { ...userProfile, ...updates };
    setUserProfile(newProfile);
    localStorage.setItem('noor-user', JSON.stringify(newProfile));
  };

  if (loading) return <SplashScreen onComplete={() => setLoading(false)} />;

  if (isAuthPage) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <Routes>
          <Route path="/login" element={<LoginView onLogin={setUserProfile} theme={theme} isHorizontal={true} />} />
          <Route path="/signup" element={<SignupView onSignup={setUserProfile} theme={theme} isHorizontal={true} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    );
  }

  if (!userProfile) return <Navigate to="/login" />;

  const userAge = userProfile?.age ? parseInt(userProfile.age) : 25;
  
  const getAdventureLabel = () => {
    if (userAge < 16) return t('kids_braem');
    if (userAge < 20) return t('kids_youth');
    return t('kids_journey');
  };

  const getAdventureIcon = () => {
    if (userAge < 16) return PuzzleIcon;
    if (userAge < 20) return CompassIcon;
    return SparklesIcon;
  };

  const mainNavItems = [
    { to: '/', icon: HomeIcon, label: t('home') },
    { to: '/prayer', icon: ClockIcon, label: t('prayer') },
    { to: '/quran', icon: BookOpenIcon, label: t('quran') },
    { to: '/athkar', icon: SparklesIcon, label: t('athkar') },
    { to: '/zakat', icon: CalculatorIcon, label: t('zakat') },
    { to: '/sebha', icon: SebhaIcon, label: t('sebha') },
    { to: '/teacher', icon: TeacherIcon, label: t('teacher') },
    { to: '/knowledge', icon: LibraryIcon, label: t('knowledge') },
    { to: '/kids', icon: getAdventureIcon(), label: getAdventureLabel() },
    { to: '/characters', icon: ScrollIcon, label: t('characters') },
  ];

  return (
    <div className="min-h-screen flex flex-col relative">
      <nav className={`z-[100] lg:sticky lg:top-0 lg:w-full lg:h-20 fixed bottom-0 w-full h-20 border-t lg:border-t-0 lg:border-b ${theme === 'black' ? 'bg-[#020617]/80' : 'bg-white/80'} backdrop-blur-xl border-[#b4975a]/10 shadow-lg`}>
        <div className="relative flex items-center h-full px-4 md:px-8 overflow-x-auto no-scrollbar">
          <div className="flex items-center w-full min-w-max lg:justify-center h-full gap-2 lg:gap-4">
            {mainNavItems.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link 
                  key={item.to} 
                  to={item.to} 
                  className={`relative px-3 lg:px-5 py-2 rounded-xl transition-all flex flex-col items-center group ${isActive ? 'secondary-text' : 'text-slate-400'}`}
                >
                  <item.icon className={`w-6 h-6 lg:w-7 lg:h-7 mb-1 transition-transform ${isActive ? 'scale-110' : 'group-hover:secondary-text'}`} />
                  <span className={`text-[9px] lg:text-[11px] font-bold font-amiri ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
            <div className="w-px h-8 bg-slate-500/10 mx-2 hidden lg:block" />
            <Link to="/profile" className={`relative px-4 py-2 rounded-xl transition-all flex flex-col items-center ${location.pathname === '/profile' ? 'secondary-text' : 'text-slate-400'}`}>
              <UserIcon className="w-6 h-6 lg:w-7 lg:h-7 mb-1" />
              <span className="text-[9px] lg:text-[11px] font-bold font-amiri">{t('profile')}</span>
            </Link>
            <Link to="/settings" className={`relative px-4 py-2 rounded-xl transition-all flex flex-col items-center ${location.pathname === '/settings' ? 'secondary-text' : 'text-slate-400'}`}>
              <CogIcon className="w-6 h-6 lg:w-7 lg:h-7 mb-1" />
              <span className="text-[9px] lg:text-[11px] font-bold font-amiri">{t('settings')}</span>
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 p-4 lg:p-10 pb-24 lg:pb-10 mx-auto w-full max-w-7xl animate-fadeIn">
        <Routes>
          <Route path="/" element={<HomeView theme={theme} userProfile={userProfile} language={language} t={t} isHorizontal={true} />} />
          <Route path="/quran" element={<QuranView theme={theme} fontClass={fontClass} language={language} t={t} />} />
          <Route path="/prayer" element={<PrayerTimesView theme={theme} userProfile={userProfile} language={language} t={t} />} />
          <Route path="/sebha" element={<SebhaView theme={theme} />} />
          <Route path="/teacher" element={<TeacherView theme={theme} language={language} t={t} />} />
          <Route path="/knowledge" element={<KnowledgeView theme={theme} language={language} t={t} />} />
          <Route path="/athkar" element={<AthkarView theme={theme} language={language} t={t} isHorizontal={true} />} />
          <Route path="/zakat" element={<ZakatView theme={theme} />} />
          <Route path="/kids" element={<KidsAdventureView theme={theme} fontClass={fontClass} userAge={userAge} />} />
          <Route path="/characters" element={<CharactersView theme={theme} isHorizontal={true} />} />
          <Route path="/profile" element={<ProfileView theme={theme} userProfile={userProfile} onProfileUpdate={handleProfileUpdate} language={language} t={t} />} />
          <Route path="/settings" element={<SettingsView 
            currentFont={fontClass} onFontChange={setFontClass}
            theme={theme} onThemeChange={setTheme}
            color1={color1} onColor1Change={setColor1}
            color2={color2} onColor2Change={setColor2}
            language={language} onLanguageChange={setLanguage} 
            isMixColor={isMixColor} onMixColorToggle={setIsMixColor}
            onLogout={handleLogout}
            t={t}
          />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;
