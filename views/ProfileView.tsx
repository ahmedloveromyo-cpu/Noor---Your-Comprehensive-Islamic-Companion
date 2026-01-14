
import React, { useState } from 'react';
import { UserIcon, LocationIcon, ClockIcon, SparklesIcon } from '../components/Icons';

interface ProfileViewProps {
  theme: string;
  userProfile: any;
  onProfileUpdate: (updates: any) => void;
  language: string;
  t: (k: string) => string;
}

const ProfileView: React.FC<ProfileViewProps> = ({ theme, userProfile, onProfileUpdate, language, t }) => {
  const [formData, setFormData] = useState({
    name: userProfile?.name || '',
    age: userProfile?.age || '',
    country: userProfile?.country || '',
    governorate: userProfile?.governorate || '',
    timeFormat: userProfile?.timeFormat || '12h'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    const updates = { ...formData };
    
    const allUsers = JSON.parse(localStorage.getItem('noor-all-users') || '[]');
    const updatedUsers = allUsers.map((u: any) => 
      u.email === userProfile.email ? { ...u, ...updates } : u
    );
    localStorage.setItem('noor-all-users', JSON.stringify(updatedUsers));
    
    onProfileUpdate(updates);
    alert(language === 'ar' ? 'تم تحديث بياناتك بنجاح!' : 'Profile updated successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-16 pb-24 animate-fadeIn">
      <div className="flex flex-col items-center space-y-8">
        <div className="w-40 h-40 secondary-bg text-white rounded-[56px] flex items-center justify-center shadow-2xl relative overflow-hidden group border-8 border-white">
          <UserIcon className="w-20 h-20 relative z-10" />
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div className="text-center">
          <h2 className={`text-6xl font-black font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>
            {formData.name || 'ضيف نور'}
          </h2>
          <p className="text-slate-500 font-amiri text-2xl mt-2 italic opacity-60">رِفقَةٌ طَيِّبَةٌ فِي رِحَابِ الإِيمَان</p>
        </div>
      </div>

      <div className={`p-12 rounded-[64px] border shadow-2xl space-y-12 ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          <div className="space-y-4">
            <label className="text-lg font-black secondary-text uppercase tracking-widest flex items-center font-amiri">
              <SparklesIcon className="w-5 h-5 ml-3" /> اسمك الكريم
            </label>
            <input 
              name="name" value={formData.name} onChange={handleChange}
              className={`w-full px-8 py-5 rounded-3xl border-2 outline-none focus:ring-8 transition-all text-2xl font-amiri ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
          </div>

          <div className="space-y-4">
            <label className="text-lg font-black secondary-text uppercase tracking-widest flex items-center font-amiri">
              📅 عمرك المبارك
            </label>
            <input 
              name="age" type="number" value={formData.age} onChange={handleChange}
              className={`w-full px-8 py-5 rounded-3xl border-2 outline-none focus:ring-8 transition-all text-2xl font-amiri ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
          </div>

          <div className="space-y-4">
            <label className="text-lg font-black secondary-text uppercase tracking-widest flex items-center font-amiri">
              <LocationIcon className="w-5 h-5 ml-3" /> بلد الإقامة
            </label>
            <input 
              name="country" value={formData.country} onChange={handleChange}
              className={`w-full px-8 py-5 rounded-3xl border-2 outline-none focus:ring-8 transition-all text-2xl font-amiri ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
          </div>

          <div className="space-y-4">
            <label className="text-lg font-black secondary-text uppercase tracking-widest flex items-center font-amiri">
              🏙️ المدينة / المحافظة
            </label>
            <input 
              name="governorate" value={formData.governorate} onChange={handleChange}
              className={`w-full px-8 py-5 rounded-3xl border-2 outline-none focus:ring-8 transition-all text-2xl font-amiri ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
          </div>

          <div className="space-y-4 md:col-span-2">
            <label className="text-lg font-black secondary-text uppercase tracking-widest flex items-center font-amiri">
              <ClockIcon className="w-5 h-5 ml-3" /> نظام عرض الوقت
            </label>
            <div className="grid grid-cols-2 gap-6">
              <button 
                onClick={() => setFormData({...formData, timeFormat: '12h'})}
                className={`py-5 rounded-3xl border-2 font-black text-xl font-amiri transition-all ${formData.timeFormat === '12h' ? 'secondary-bg text-white border-transparent shadow-xl' : 'bg-slate-500/5 text-slate-400'}`}
              >
                نظام ١٢ ساعة (ص/م)
              </button>
              <button 
                onClick={() => setFormData({...formData, timeFormat: '24h'})}
                className={`py-5 rounded-3xl border-2 font-black text-xl font-amiri transition-all ${formData.timeFormat === '24h' ? 'secondary-bg text-white border-transparent shadow-xl' : 'bg-slate-500/5 text-slate-400'}`}
              >
                نظام ٢٤ ساعة
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12">
          <button 
            onClick={handleSave}
            className="w-full secondary-bg text-white py-6 rounded-[32px] text-3xl font-black font-amiri shadow-2xl hover:brightness-110 active:scale-95 transition-all shadow-secondary-glow/40"
          >
            تحديث البيانات الشخصية
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
