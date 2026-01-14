
export type Language = string;

export interface LanguageInfo {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  dir?: 'rtl' | 'ltr';
}

export const supportedLanguages: LanguageInfo[] = [
  { id: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { id: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', dir: 'ltr' },
  { id: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { id: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷', dir: 'ltr' },
  { id: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰', dir: 'rtl' },
  { id: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr' },
];

export const translations: Record<string, any> = {
  ar: {
    home: "الرئيسية",
    quran: "القرآن الكريم",
    prayer: "المواقيت",
    athkar: "الأذكار",
    knowledge: "المعرفة",
    qibla: "القبلة",
    teacher: "المعلم",
    settings: "الإعدادات",
    welcome: "أهلاً بك",
    profile: "الملف الشخصي",
    zakat: "الزكاة",
    sebha: "المسبحة",
    characters: "سير الصحابة",
    hijri_date: "التاريخ الهجري",
    remaining: "بقي",
    location: "الموقع",
    next_call: "النداء القادم",
    save_changes: "حفظ البيانات",
    app_language: "لغة التطبيق",
    search_placeholder: "ابحث عما تريد معرفته...",
    kids_braem: "مغامرة البراعم 🎈",
    kids_youth: "مغامرة الشباب 🚀",
    kids_journey: "رحلة الهداية 🌿"
  },
  en: {
    home: "Home",
    quran: "Quran",
    prayer: "Prayers",
    athkar: "Athkar",
    knowledge: "Knowledge",
    qibla: "Qibla",
    teacher: "AI Scholar",
    settings: "Settings",
    welcome: "Welcome",
    profile: "Profile",
    zakat: "Zakat",
    sebha: "Sebha",
    characters: "Sahaba",
    hijri_date: "Hijri Date",
    remaining: "Remaining",
    location: "Location",
    next_call: "Next Prayer",
    save_changes: "Save Changes",
    app_language: "App Language",
    search_placeholder: "What would you like to know?",
    kids_braem: "Kids Adventure 🎈",
    kids_youth: "Youth Adventure 🚀",
    kids_journey: "Guidance Journey 🌿"
  }
};
