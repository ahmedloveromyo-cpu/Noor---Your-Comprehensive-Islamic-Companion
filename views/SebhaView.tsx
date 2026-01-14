
import React, { useState, useEffect, useCallback, useRef } from 'react';

const TASBIHAT = [
  { id: 1, ar: "سبحان الله", en: "Subhan Allah", trans: "Glory be to Allah" },
  { id: 2, ar: "الحمد لله", en: "Alhamdulillah", trans: "Praise be to Allah" },
  { id: 3, ar: "لا إله إلا الله", en: "La ilaha illallah", trans: "None has the right to be worshipped except Allah" },
  { id: 4, ar: "الله أكبر", en: "Allahu Akbar", trans: "Allah is the Greatest" },
  { id: 5, ar: "أستغفر الله", en: "Astaghfirullah", trans: "I seek forgiveness from Allah" },
  { id: 6, ar: "لا حول ولا قوة إلا بالله", en: "La hawla wala quwwata illa billah", trans: "There is no might nor power except with Allah" }
];

const BEAD_MATERIALS = [
  { name: 'Emerald', color: '#065f46', highlight: '#10b981' },
  { name: 'Amber', color: '#92400e', highlight: '#f59e0b' },
  { name: 'Onyx', color: '#000000', highlight: '#374151' },
  { name: 'Pearl', color: '#d1d5db', highlight: '#ffffff' },
  { name: 'Turquoise', color: '#0e7490', highlight: '#22d3ee' },
  { name: 'Ruby', color: '#991b1b', highlight: '#ef4444' }
];

const SebhaView: React.FC<{ theme: string }> = ({ theme }) => {
  const [count, setCount] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [total, setTotal] = useState(() => parseInt(localStorage.getItem('sebha-total') || '0'));
  const [target, setTarget] = useState(33);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [material, setMaterial] = useState(BEAD_MATERIALS[0]);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  
  const audioCtx = useRef<AudioContext | null>(null);

  const playClickSound = useCallback(() => {
    if (!isSoundEnabled) return;
    if (!audioCtx.current) {
      audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtx.current;
    if (ctx.state === 'suspended') ctx.resume();
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  }, [isSoundEnabled]);

  useEffect(() => {
    localStorage.setItem('sebha-total', total.toString());
  }, [total]);

  const handleIncrement = () => {
    playClickSound();
    if (window.navigator.vibrate) window.navigator.vibrate(20);

    const nextCount = count + 1;
    if (nextCount >= target) {
      setCount(0);
      setRounds(r => r + 1);
    } else {
      setCount(nextCount);
    }
    setTotal(t => t + 1);
  };

  // Circular layout logic for beads
  const getBeadStyle = (index: number) => {
    const relativeIndex = (index - count + target) % target;
    // Teardrop path distribution
    const angle = (relativeIndex / target) * 2 * Math.PI + (Math.PI / 2);
    
    // Elliptical hanging constants
    const rx = 145;
    const ry = 190;
    
    const x = Math.cos(angle) * rx;
    const y = Math.sin(angle) * ry;
    
    const isActive = relativeIndex === 0;
    const scale = isActive ? 1.5 : 0.8;
    const zIndex = isActive ? 50 : 30 - Math.min(relativeIndex, target - relativeIndex);

    return {
      transform: `translate(${x}px, ${y}px) scale(${scale})`,
      zIndex,
      opacity: isActive ? 1 : 0.8,
      transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease'
    };
  };

  return (
    <div className="max-w-xl mx-auto h-full flex flex-col items-center animate-fadeIn py-6 px-4 select-none overflow-hidden font-amiri">
      
      {/* Header Controls */}
      <div className="w-full flex justify-between items-center mb-6 px-4">
        <button 
          onClick={() => setIsSoundEnabled(!isSoundEnabled)} 
          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-xl ${isSoundEnabled ? 'secondary-bg text-white' : 'bg-slate-500/10 text-slate-300'}`}
        >
          {isSoundEnabled ? '🔊' : '🔇'}
        </button>
        <div className="text-center">
          <h2 className={`text-4xl font-black ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>المسبحة الملكية</h2>
          <div className="flex gap-1.5 justify-center mt-3">
            {TASBIHAT.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-700 ${i === currentIndex ? 'w-10 secondary-bg' : 'w-2 bg-slate-300'}`}></div>
            ))}
          </div>
        </div>
        <button 
          onClick={() => { if(confirm('هل تريد تصفير العداد؟')) { setCount(0); setRounds(0); } }} 
          className="w-14 h-14 rounded-2xl bg-red-500/5 text-slate-300 hover:text-red-500 flex items-center justify-center border border-transparent hover:border-red-500/20"
        >
          🔄
        </button>
      </div>

      {/* Current Dhikr Selection */}
      <div 
        onClick={() => setCurrentIndex((currentIndex + 1) % TASBIHAT.length)}
        className={`w-full p-8 rounded-[48px] mb-8 text-center shadow-2xl border-b-8 cursor-pointer active:scale-95 group overflow-hidden relative ${
          theme === 'black' ? 'bg-[#151515] border-black/40 text-white' : 'bg-white border-slate-100 text-slate-800'
        }`}
      >
        <div className="absolute inset-0 bg-secondary-glow opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="relative z-10">
          <h3 className="text-3xl font-black mb-1 leading-tight">{TASBIHAT[currentIndex].ar}</h3>
          <p className="text-xs font-bold text-slate-400 opacity-60 uppercase tracking-[0.2em]">{TASBIHAT[currentIndex].en}</p>
        </div>
      </div>

      {/* Realistic Circular Interaction Area */}
      <div 
        className="relative w-full h-[500px] flex items-center justify-center cursor-pointer touch-none"
        onClick={handleIncrement}
      >
        {/* String Visual */}
        <div className="absolute w-[295px] h-[385px] border-[2px] border-slate-400/10 rounded-full blur-[1px]"></div>
        
        {/* Central Counter */}
        <div className="relative z-10 text-center animate-scaleIn pointer-events-none">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 font-inter">Count</p>
          <h4 className={`text-[12rem] font-black leading-none drop-shadow-2xl ${theme === 'black' ? 'text-white' : 'text-slate-900'}`}>
            {count}
          </h4>
          <div className="mt-6 inline-flex items-center gap-3 bg-secondary-glow/40 px-8 py-3 rounded-full border border-secondary-color/10 shadow-inner">
            <span className="text-secondary-color font-black text-3xl">#{rounds + 1}</span>
            <span className="w-2 h-2 bg-secondary-color rounded-full"></span>
            <span className="text-xs font-bold text-secondary-color uppercase tracking-widest font-inter">Round</span>
          </div>
        </div>

        {/* The Beads Loop */}
        {[...Array(target)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-12 h-12 rounded-full shadow-2xl flex items-center justify-center"
            style={{
              ...getBeadStyle(i),
              background: `radial-gradient(circle at 35% 35%, ${material.highlight} 0%, ${material.color} 55%, #000 100%)`,
              boxShadow: (i === count) 
                ? `0 20px 50px ${material.color}66, inset -3px -3px 15px rgba(0,0,0,0.6)` 
                : `0 6px 15px rgba(0,0,0,0.4), inset -1px -1px 8px rgba(0,0,0,0.3)`
            }}
          >
            {/* Bead Reflection Highlight */}
            <div className="absolute top-2 left-3 w-3.5 h-2.5 bg-white/40 rounded-full blur-[1px]"></div>
          </div>
        ))}

        {/* Tassel / Top Knot */}
        <div className="absolute top-0 flex flex-col items-center pointer-events-none" style={{ transform: 'translateY(-50px)' }}>
            <div className="w-12 h-16 rounded-[20px] relative shadow-2xl" style={{ background: `linear-gradient(to right, #111, ${material.color}, #111)` }}></div>
            <div className="w-6 h-32 bg-gradient-to-b from-[#b4975a] via-[#8c7441] to-transparent rounded-full blur-[1px] animate-sway opacity-50"></div>
        </div>
      </div>

      {/* Footer Customizer */}
      <div className="mt-auto w-full space-y-8 pb-8">
        <div className="flex justify-center gap-5">
          {BEAD_MATERIALS.map(m => (
            <button 
              key={m.name}
              onClick={(e) => { e.stopPropagation(); setMaterial(m); }}
              className={`w-12 h-12 rounded-full border-4 transition-all hover:scale-125 ${material.name === m.name ? 'border-white ring-4 ring-secondary-glow shadow-3xl scale-110' : 'border-transparent opacity-40'}`}
              style={{ background: `radial-gradient(circle at 30% 30%, ${m.highlight}, ${m.color})` }}
            />
          ))}
        </div>

        <div className={`p-8 rounded-[40px] border flex items-center justify-between shadow-2xl ${theme === 'black' ? 'bg-[#1a1a1a] border-slate-800' : 'bg-white border-slate-50'}`}>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-[24px] bg-secondary-glow/30 flex items-center justify-center text-secondary-color text-4xl shadow-inner">🏆</div>
            <div>
              <p className="text-xs text-slate-400 font-black uppercase tracking-widest font-inter">Lifetime</p>
              <p className={`text-3xl font-black ${theme === 'black' ? 'text-white' : 'text-slate-800'}`}>{total.toLocaleString()}</p>
            </div>
          </div>
          <button 
            onClick={() => { setTarget(target === 33 ? 99 : 33); setCount(0); }} 
            className="px-10 py-4 rounded-3xl bg-secondary-bg text-white font-black text-sm shadow-2xl active:scale-95 transition-all"
          >
            {target} Beads
          </button>
        </div>
      </div>

      <style>{`
        @keyframes sway {
          0% { transform: rotate(-12deg); }
          100% { transform: rotate(12deg); }
        }
        .animate-sway {
          animation: sway 3s ease-in-out infinite alternate;
          transform-origin: top center;
        }
      `}</style>
    </div>
  );
};

export default SebhaView;
