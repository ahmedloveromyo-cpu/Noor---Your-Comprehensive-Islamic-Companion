
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleIcon, UserIcon } from '../components/Icons';

const LoginView: React.FC<{ onLogin: (data: any) => void; theme: string; isHorizontal?: boolean }> = ({ onLogin, theme, isHorizontal }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAccountChooser, setShowAccountChooser] = useState(false);
  const [savedUsers, setSavedUsers] = useState<any[]>([]);
  
  const navigate = useNavigate();

  useEffect(() => {
    const allUsers = JSON.parse(localStorage.getItem('noor-all-users') || '[]');
    setSavedUsers(allUsers);
    if (allUsers.length > 0) {
      setShowAccountChooser(true);
    }
  }, []);

  const handleLoginAction = (user: any) => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      if (rememberMe) {
        localStorage.setItem('noor-user', JSON.stringify(user));
      }
      onLogin(user);
      navigate('/');
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    const foundUser = savedUsers.find((u: any) => u.email === email && u.password === password);
    
    if (foundUser) {
        handleLoginAction(foundUser);
    } else {
        setError("خطأ في البريد الإلكتروني أو كلمة المرور. يرجى التأكد من البيانات.");
        setIsLoading(false);
    }
  };

  const AccountChooser = () => (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white max-w-[400px] w-full rounded-[28px] overflow-hidden shadow-2xl flex flex-col items-center py-10 px-8 text-center animate-scaleIn">
        {/* App Logo - Google Style */}
        <div className="w-16 h-16 rounded-full border border-slate-100 flex items-center justify-center mb-6 shadow-sm overflow-hidden bg-slate-50">
           <div className="w-12 h-12 secondary-bg rounded-full flex items-center justify-center text-white font-black text-2xl font-amiri">ن</div>
        </div>

        <h3 className="text-[24px] font-medium text-slate-800 mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>Choose an account</h3>
        <p className="text-[16px] text-slate-600 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>to continue to Noor</p>

        <div className="w-full space-y-0 text-left border-y border-slate-100">
           {savedUsers.slice(0, 3).map((user, idx) => (
             <button 
              key={idx}
              onClick={() => handleLoginAction(user)}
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
              <span className="text-[14px] font-medium text-slate-800" style={{ fontFamily: 'Inter, sans-serif' }}>Use another account</span>
           </button>
        </div>

        <div className="mt-8 text-[12px] text-slate-500 leading-relaxed text-right px-2" style={{ fontFamily: 'Inter, sans-serif' }}>
          To continue, Noor will share your name, email address, and profile picture with our secure server.
        </div>
      </div>
    </div>
  );

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-6 islamic-pattern overflow-y-auto ${theme === 'black' ? 'bg-[#0a0a0a]' : 'bg-[#fcfdfb]'}`}>
      
      {showAccountChooser && <AccountChooser />}

      <div className={`max-w-md w-full p-10 rounded-[48px] border shadow-2xl space-y-8 animate-fadeIn ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}>
        <div className="text-center">
          <div className="w-24 h-24 secondary-bg text-white rounded-[32px] flex items-center justify-center mx-auto mb-6 shadow-xl border-4 border-white transition-transform hover:scale-105">
            <span className="text-5xl font-black font-amiri">ن</span>
          </div>
          <h2 className={`text-4xl font-black font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>نور الهداية</h2>
          <p className="text-slate-500 font-amiri mt-2">رحلتك الإيمانية تبدأ بخطوة صادقة</p>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-100 text-red-600 p-6 rounded-3xl text-sm font-bold font-amiri text-center animate-shake leading-relaxed shadow-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <input 
              type="email" placeholder="البريد الإلكتروني" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-6 py-4 rounded-2xl border-2 outline-none focus:ring-4 transition-all text-xl font-amiri ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
            <input 
              type="password" placeholder="كلمة المرور" required
              value={password} onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-6 py-4 rounded-2xl border-2 outline-none focus:ring-4 transition-all text-xl font-amiri ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-slate-50 border-slate-100 focus:ring-secondary-glow'}`}
            />
          </div>

          <div className="flex items-center justify-between px-2">
            <label className="flex items-center space-x-2 space-x-reverse cursor-pointer group">
              <input 
                type="checkbox" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)}
                className="w-5 h-5 rounded border-2 border-slate-300 secondary-text focus:ring-secondary-color"
              />
              <span className="text-slate-500 font-amiri font-bold group-hover:secondary-text transition-colors ms-2">تذكر الحساب</span>
            </label>
            <Link to="#" className="text-slate-400 font-amiri hover:secondary-text transition-colors">نسيت كلمة المرور؟</Link>
          </div>

          <button 
            type="submit" disabled={isLoading}
            className="w-full secondary-bg text-white py-5 rounded-2xl text-2xl font-bold font-amiri shadow-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center"
          >
            {isLoading ? <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div> : "دخول مباشر"}
          </button>
        </form>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 opacity-20"></div></div>
          <div className="relative flex justify-center text-sm"><span className={`px-4 font-bold uppercase tracking-widest ${theme === 'black' ? 'bg-[#121212] text-slate-500' : 'bg-white text-slate-400'}`}>أو عبر</span></div>
        </div>

        <button 
          onClick={() => {
            if (savedUsers.length > 0) setShowAccountChooser(true);
            else setError("يرجى إنشاء حساب أولاً للمتابعة عبر جوجل.");
          }}
          className={`w-full flex items-center justify-center p-4 rounded-2xl border-2 transition-all font-bold hover:bg-slate-50 active:scale-95 space-x-4 space-x-reverse ${theme === 'black' ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700' : 'bg-white border-slate-100 text-slate-700'}`}
        >
           <GoogleIcon className="w-6 h-6" />
           <span className="font-amiri text-lg">متابعة عبر جوجل</span>
        </button>

        <p className="text-center text-slate-500 font-amiri pt-4">
          ليس لديك حساب؟ <Link to="/signup" className="secondary-text font-bold hover:underline">إنشاء حساب جديد</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginView;
