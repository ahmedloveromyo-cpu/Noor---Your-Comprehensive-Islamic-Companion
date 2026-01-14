
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleIcon, UserIcon } from '../components/Icons';

const SignupView: React.FC<{ onSignup: (data: any) => void; theme: string; isHorizontal?: boolean }> = ({ onSignup, theme, isHorizontal }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    day: new Date().getDate().toString(),
    month: (new Date().getMonth() + 1).toString(),
    year: (new Date().getFullYear() - 25).toString(),
    country: 'مصر',
    governorate: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAccountChooser, setShowAccountChooser] = useState(false);
  const [savedUsers, setSavedUsers] = useState<any[]>([]);
  
  const navigate = useNavigate();

  useEffect(() => {
    const allUsers = JSON.parse(localStorage.getItem('noor-all-users') || '[]');
    setSavedUsers(allUsers);
  }, []);

  const handleSignupCompletion = (user: any) => {
      const existingUsers = JSON.parse(localStorage.getItem('noor-all-users') || '[]');
      if (existingUsers.some((u: any) => u.email === user.email)) {
        localStorage.setItem('noor-user', JSON.stringify(user));
        onSignup(user);
        navigate('/');
        return;
      }
      
      localStorage.setItem('noor-all-users', JSON.stringify([...existingUsers, user]));
      localStorage.setItem('noor-user', JSON.stringify(user));
      onSignup(user);
      navigate('/');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    setTimeout(() => {
      if (savedUsers.some((u: any) => u.email === formData.email)) {
        setError("هذا البريد الإلكتروني مسجل بالفعل. حاول تسجيل الدخول.");
        setIsLoading(false);
        return;
      }

      const currentYear = new Date().getFullYear();
      const birthYear = parseInt(formData.year);
      const calculatedAge = currentYear - birthYear;
      
      const newUser = { 
        ...formData, 
        id: Date.now(),
        age: calculatedAge.toString(),
        joinedAt: new Date().toISOString(),
        stars: 0,
        completedLevels: []
      };
      
      handleSignupCompletion(newUser);
      setIsLoading(false);
    }, 1000);
  };

  const handleAccountSelect = (user: any) => {
    localStorage.setItem('noor-user', JSON.stringify(user));
    onSignup(user);
    navigate('/');
  };

  const AccountChooser = () => (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white max-w-[400px] w-full rounded-[28px] overflow-hidden shadow-2xl flex flex-col items-center py-10 px-8 text-center animate-scaleIn">
        <div className="w-16 h-16 rounded-full border border-slate-100 flex items-center justify-center mb-6 bg-slate-50">
           <div className="w-12 h-12 secondary-bg rounded-full flex items-center justify-center text-white font-black text-2xl font-amiri">ن</div>
        </div>

        <h3 className="text-[24px] font-medium text-slate-800 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Choose an account</h3>
        <p className="text-[16px] text-slate-600 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>to continue to Noor</p>

        <div className="w-full space-y-0 text-left border-y border-slate-100">
           {savedUsers.slice(0, 3).map((user, idx) => (
             <button 
              key={idx}
              onClick={() => handleAccountSelect(user)}
              className="w-full py-4 flex items-center space-x-4 space-x-reverse hover:bg-slate-50 transition-colors px-2 border-b last:border-b-0 border-slate-50"
             >
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                   <UserIcon className="w-6 h-6 text-slate-400" />
                </div>
                <div className="flex flex-col text-right">
                   <span className="text-[14px] font-medium text-slate-900">{user.name}</span>
                   <span className="text-[12px] text-slate-500">{user.email}</span>
                </div>
             </button>
           ))}

           <button 
            onClick={() => setShowAccountChooser(false)}
            className="w-full py-4 flex items-center space-x-4 space-x-reverse hover:bg-slate-50 transition-colors px-2"
           >
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-slate-500">
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
              </div>
              <span className="text-[14px] font-medium text-slate-800" style={{ fontFamily: 'Inter, sans-serif' }}>Create a new account instead</span>
           </button>
        </div>

        <div className="mt-8 text-[12px] text-slate-500 text-right px-2" style={{ fontFamily: 'Inter, sans-serif' }}>
          By choosing an account, you agree to our Terms of Service and Privacy Policy.
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen flex items-center justify-center p-6 islamic-pattern overflow-y-auto py-20 ${theme === 'black' ? 'bg-[#0a0a0a]' : 'bg-[#fcfdfb]'}`}>
      
      {showAccountChooser && <AccountChooser />}

      <div className={`max-w-2xl w-full p-10 rounded-[48px] border shadow-2xl space-y-8 animate-fadeIn ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}>
        <div className="text-center">
          <div className="w-20 h-20 secondary-bg text-white rounded-[28px] flex items-center justify-center mx-auto mb-4 shadow-xl border-4 border-white transition-transform hover:scale-105">
            <span className="text-4xl font-black font-amiri">ن</span>
          </div>
          <h2 className={`text-4xl font-black font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>إنشاء حساب جديد</h2>
          <p className="text-slate-500 font-amiri mt-2 italic">انضم إلينا في رحلة النور والهدى</p>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-100 text-red-600 p-6 rounded-3xl text-sm font-bold font-amiri text-center animate-shake leading-relaxed shadow-lg">
            {error}
          </div>
        )}

        <button 
          onClick={() => {
            if (savedUsers.length > 0) setShowAccountChooser(true);
            else setError("لا توجد حسابات مسجلة مسبقاً لاستخدام هذه الميزة.");
          }}
          className={`w-full flex items-center justify-center p-5 rounded-3xl border-2 transition-all font-bold shadow-sm hover:scale-[1.01] active:scale-95 space-x-4 space-x-reverse ${theme === 'black' ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700' : 'bg-white border-slate-100 text-slate-700 hover:bg-slate-50'}`}
        >
           <GoogleIcon className="w-8 h-8" />
           <span className="font-amiri text-2xl">التسجيل السريع عبر جوجل</span>
        </button>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 opacity-20"></div></div>
          <div className="relative flex justify-center text-sm"><span className={`px-4 font-bold uppercase tracking-widest ${theme === 'black' ? 'bg-[#121212] text-slate-500' : 'bg-white text-slate-400'}`}>أو أدخل بياناتك يدوياً</span></div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 md:col-span-2">
            <label className="text-lg font-bold font-amiri secondary-text mr-2">الاسم بالكامل</label>
            <input 
              name="name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="مثلاً: محمد أحمد"
              className={`w-full px-6 py-4 rounded-2xl border-2 outline-none focus:ring-4 font-amiri text-lg transition-all ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
          </div>

          <div className="space-y-2">
            <label className="text-lg font-bold font-amiri secondary-text mr-2">البريد الإلكتروني</label>
            <input 
              name="email" type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
              className={`w-full px-6 py-4 rounded-2xl border-2 outline-none focus:ring-4 font-amiri text-lg transition-all ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
          </div>

          <div className="space-y-2">
            <label className="text-lg font-bold font-amiri secondary-text mr-2">كلمة المرور</label>
            <input 
              name="password" type="password" required value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
              className={`w-full px-6 py-4 rounded-2xl border-2 outline-none focus:ring-4 font-amiri text-lg transition-all ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
          </div>

          <div className="md:col-span-2 space-y-4 pt-4 border-t border-slate-500/10">
            <label className="text-lg font-bold font-amiri secondary-text mr-2">تاريخ الميلاد</label>
            <div className="grid grid-cols-3 gap-4">
              <input 
                name="day" placeholder="اليوم" type="number" min="1" max="31" required value={formData.day} onChange={(e) => setFormData({...formData, day: e.target.value})}
                className={`px-4 py-4 rounded-2xl border-2 outline-none font-amiri text-center transition-all ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
              />
              <select 
                name="month" required value={formData.month} onChange={(e) => setFormData({...formData, month: e.target.value})}
                className={`px-4 py-4 rounded-2xl border-2 outline-none font-amiri text-center transition-all ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
              >
                <option value="">الشهر</option>
                <option value="1">يناير</option><option value="2">فبراير</option><option value="3">مارس</option>
                <option value="4">أبريل</option><option value="5">مايو</option><option value="6">يونيو</option>
                <option value="7">يوليو</option><option value="8">أغسطس</option><option value="9">سبتمبر</option>
                <option value="10">أكتوبر</option><option value="11">نوفمبر</option><option value="12">ديسمبر</option>
              </select>
              <input 
                name="year" placeholder="السنة" type="number" min="1920" max={new Date().getFullYear()} required value={formData.year} onChange={(e) => setFormData({...formData, year: e.target.value})}
                className={`px-4 py-4 rounded-2xl border-2 outline-none font-amiri text-center transition-all ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-lg font-bold font-amiri secondary-text mr-2">الدولة</label>
            <input 
              name="country" required value={formData.country} onChange={(e) => setFormData({...formData, country: e.target.value})}
              className={`w-full px-6 py-4 rounded-2xl border-2 outline-none font-amiri text-lg transition-all ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
          </div>

          <div className="space-y-2">
            <label className="text-lg font-bold font-amiri secondary-text mr-2">المحافظة / المدينة</label>
            <input 
              name="governorate" required value={formData.governorate} onChange={(e) => setFormData({...formData, governorate: e.target.value})}
              className={`w-full px-6 py-4 rounded-2xl border-2 outline-none font-amiri text-lg transition-all ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
          </div>

          <button 
            type="submit" disabled={isLoading}
            className="md:col-span-2 mt-4 secondary-bg text-white py-6 rounded-2xl text-2xl font-bold font-amiri shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center"
          >
            {isLoading ? <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div> : "إتمام التسجيل"}
          </button>
        </form>

        <div className="text-center pt-4">
          <p className="text-slate-500 font-amiri">لديك حساب بالفعل؟ <Link to="/login" className="secondary-text font-bold hover:underline">تسجيل الدخول</Link></p>
        </div>
      </div>
    </div>
  );
};

export default SignupView;
