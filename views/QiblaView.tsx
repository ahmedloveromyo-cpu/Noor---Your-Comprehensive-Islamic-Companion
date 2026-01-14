
import React, { useState, useEffect, useRef } from 'react';
import { CompassIcon, LocationIcon } from '../components/Icons';

const QiblaView: React.FC<{ theme: string; language: string; t: (key: string) => string }> = ({ theme, language, t }) => {
  const [heading, setHeading] = useState(0);
  const [qiblaDir, setQiblaDir] = useState(0);
  const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isAbsolute, setIsAbsolute] = useState(false);

  const isRTL = language === 'ar' || language === 'ur';

  // Kaaba Coordinates
  const KAABA_LAT = 21.4225;
  const KAABA_LNG = 39.8262;

  const calculateQibla = (lat: number, lng: number) => {
    const φ1 = lat * (Math.PI / 180);
    const λ1 = lng * (Math.PI / 180);
    const φ2 = KAABA_LAT * (Math.PI / 180);
    const λ2 = KAABA_LNG * (Math.PI / 180);

    const y = Math.sin(λ2 - λ1);
    const x = Math.cos(φ1) * Math.tan(φ2) - Math.sin(φ1) * Math.cos(λ2 - λ1);
    let qibla = Math.atan2(y, x) * (180 / Math.PI);
    return (qibla + 360) % 360;
  };

  const handleOrientation = (e: any) => {
    let compassHeading = 0;
    
    if (e.webkitCompassHeading !== undefined) {
      compassHeading = e.webkitCompassHeading;
    } 
    else if (e.absolute === true && e.alpha !== null) {
      compassHeading = 360 - e.alpha;
    }
    else if (e.alpha !== null) {
      compassHeading = 360 - e.alpha;
    }
    
    setHeading(compassHeading);
  };

  const startCompass = async () => {
    const deviceEvent = (window as any).DeviceOrientationEvent;
    if (deviceEvent && typeof deviceEvent.requestPermission === 'function') {
      try {
        const response = await deviceEvent.requestPermission();
        if (response === 'granted') {
          setPermissionGranted(true);
          // Fix: Cast window to any to avoid 'never' type inference issues during event listener registration
          (window as any).addEventListener('deviceorientation', handleOrientation);
        } else {
          setPermissionGranted(false);
          setErrorMsg(isRTL ? "تم رفض الإذن للوصول للحساسات." : "Sensor permission denied.");
        }
      } catch (e) {
        setErrorMsg(isRTL ? "خطأ في طلب الإذن." : "Error requesting sensor permission.");
      }
    } else {
      setPermissionGranted(true);
      if ('ondeviceorientationabsolute' in window) {
        // Fix: Cast window to any to avoid 'never' type inference issues during event listener registration
        (window as any).addEventListener('deviceorientationabsolute', handleOrientation);
        setIsAbsolute(true);
      } else {
        // Fix: Cast window to any to avoid 'never' type inference issues during event listener registration
        (window as any).addEventListener('deviceorientation', handleOrientation);
      }
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation(pos.coords);
          const q = calculateQibla(pos.coords.latitude, pos.coords.longitude);
          setQiblaDir(q);
        },
        () => {
          setErrorMsg(isRTL ? "تعذر تحديد الموقع الجغرافي لزيادة الدقة." : "Geolocation failed. Using default values.");
          const q = calculateQibla(30.0444, 31.2357); // Cairo default
          setQiblaDir(q);
        },
        { enableHighAccuracy: true }
      );
    }

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
      window.removeEventListener('deviceorientationabsolute', handleOrientation);
    };
  }, [isRTL]);

  const diff = (qiblaDir - heading + 360) % 360;
  const isAligned = Math.abs(diff) < 8 || Math.abs(diff - 360) < 8;

  return (
    <div className="max-w-md mx-auto h-full flex flex-col items-center justify-center space-y-12 animate-fadeIn py-10 px-4">
      <div className="text-center space-y-4">
        <h2 className={`text-4xl font-black font-amiri ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>{t('qibla')}</h2>
        <p className="text-slate-500 font-bold font-amiri leading-relaxed">
          {isRTL ? "يرجى وضع الهاتف بشكل أفقي (مستوٍ) وتدويره حتى يتجه السهم للأعلى نحو الكعبة." : "Please place the phone flat and rotate it until the arrow points up towards the Kaaba."}
        </p>
      </div>

      {!permissionGranted ? (
        <div className="flex flex-col items-center space-y-6">
          <div className="w-32 h-32 secondary-glow rounded-full flex items-center justify-center animate-pulse">
             <CompassIcon className="w-16 h-16 secondary-text" />
          </div>
          <button 
            onClick={startCompass}
            className="secondary-bg text-white px-12 py-5 rounded-[28px] font-black font-amiri text-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all"
          >
            {isRTL ? "تفعيل البوصلة الآن" : "Enable Compass Now"}
          </button>
        </div>
      ) : (
        <div className="relative w-80 h-80 rounded-full shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] flex items-center justify-center border-[12px] transition-all duration-700 ease-out"
             style={{ borderColor: isAligned ? '#10b981' : theme === 'black' ? '#1e293b' : '#f1f5f9' }}>
          
          <div className={`absolute inset-0 rounded-full ${theme === 'black' ? 'bg-[#0d0d0d]' : 'bg-white'}`}>
             <div className="absolute inset-0 islamic-pattern opacity-[0.05]"></div>
          </div>
          
          <div className="absolute inset-0 transition-transform duration-300 ease-out" style={{ transform: `rotate(${-heading}deg)` }}>
             <div className="absolute top-4 left-1/2 -translate-x-1/2 font-black text-slate-300">N</div>
             <div className="absolute right-4 top-1/2 -translate-y-1/2 font-black text-slate-300">E</div>
             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-black text-slate-300">S</div>
             <div className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-300">W</div>
          </div>

          <div 
            className="absolute w-full h-full transition-transform duration-300 ease-out z-20"
            style={{ transform: `rotate(${diff}deg)` }}
          >
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className={`w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[40px] transition-colors duration-500 ${isAligned ? 'border-b-emerald-500' : 'border-b-[#b4975a]'} drop-shadow-2xl`}></div>
              <span className={`text-6xl mt-4 transition-transform duration-700 ${isAligned ? 'scale-125' : 'scale-100'}`}>🕋</span>
            </div>
          </div>

          {isAligned && (
            <>
              <div className="absolute inset-[-20px] border-2 border-emerald-500 rounded-full animate-ping opacity-20"></div>
              <div className="absolute inset-[-10px] border-4 border-emerald-500/20 rounded-full animate-pulse"></div>
            </>
          )}

          <div className={`w-4 h-4 rounded-full z-30 shadow-lg ${theme === 'black' ? 'bg-white' : 'bg-slate-800'} border-2 border-secondary-color`}></div>
        </div>
      )}

      {errorMsg && (
        <div className="bg-red-50 border border-red-100 text-red-600 px-8 py-4 rounded-3xl font-bold font-amiri text-center shadow-lg">
          {errorMsg}
        </div>
      )}

      <div className={`w-full max-w-sm p-8 rounded-[44px] border shadow-2xl space-y-6 ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isAligned ? 'bg-emerald-500 text-white' : 'bg-secondary-glow/20 text-secondary-color'} transition-colors`}>
              <LocationIcon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">{t('location')}</p>
              <p className={`text-lg font-black font-amiri ${theme === 'black' ? 'text-slate-100' : 'text-slate-800'}`}>
                {location ? `${location.latitude.toFixed(2)}°, ${location.longitude.toFixed(2)}°` : '...'}
              </p>
            </div>
          </div>
          <div className="text-right">
             <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{isRTL ? "درجة القبلة" : "Qibla Deg"}</p>
             <p className="text-3xl font-black text-secondary-color font-amiri leading-none mt-1">{Math.round(qiblaDir)}°</p>
          </div>
        </div>
        
        {isAligned ? (
          <div className="bg-emerald-600 text-white p-5 rounded-[28px] text-center font-black animate-fadeIn font-amiri text-2xl shadow-xl shadow-emerald-500/20">
             {isRTL ? "أنت الآن تواجه القبلة ✨" : "Facing Qibla ✨"}
          </div>
        ) : (
          <div className="bg-slate-500/5 text-slate-400 p-5 rounded-[28px] text-center font-black font-amiri text-xl border-2 border-dashed border-slate-500/10">
             {isRTL ? "قم بتدوير الهاتف..." : "Rotate your phone..."}
          </div>
        )}
      </div>

      <p className="text-sm text-slate-400 text-center max-w-xs leading-relaxed font-amiri font-bold opacity-60">
        {isRTL ? "ملاحظة: تأكد من الابتعاد عن المعادن المغناطيسية للحصول على أدق قراءة." : "Note: Ensure you're away from magnetic metals for the most accurate reading."}
      </p>
    </div>
  );
};

export default QiblaView;
