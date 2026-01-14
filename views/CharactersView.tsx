
import React, { useState, useMemo } from 'react';
import { UserIcon, SearchIcon, SparklesIcon } from '../components/Icons';
import { getIslamicGuidance } from '../services/geminiService';

interface Character {
  id: string;
  name: string;
  title: string;
  category: 'promised' | 'women' | 'others';
  era: string;
  summary: string;
  story: string;
  lessons: string[];
  virtue: string;
  icon: string;
}

const featuredCharacters: Character[] = [
  {
    id: 'abubakr',
    name: 'أبو بكر الصديق',
    title: 'الصديق، خليفة رسول الله ﷺ',
    category: 'promised',
    era: '٥٠ ق.هـ - ١٣ هـ',
    summary: 'أول من آمن من الرجال، وصاحب الغار والرفيق في الهجرة، والرجل الذي وزن إيمانه إيمان الأمة جمعاء.',
    story: 'هو عبد الله بن أبي قحافة التيمي القرشي، وُلد في مكة ونشأ سيداً في قريش. كان تاجراً غنياً وعالماً بالأنساب، وعُرف برجاحة العقل قبل الإسلام وبعده. عندما جهر النبي ﷺ بالدعوة، كان أول من استجاب بلا أدنى تردد. أنفق ماله كله في سبيل الله حتى أعتق العبيد الضعفاء مثل بلال. تولى الخلافة بعد وفاة النبي ﷺ فثبّت دعائم الدولة وواجه حروب الردة بحزم منقطع النظير.',
    virtue: 'قال عنه النبي ﷺ: "لو كنت متخذاً خليلاً لاتخذت أبا بكر خليلاً".',
    lessons: ['الصدق المطلق مع الله والرسول', 'التضحية بالمال والروح', 'الثبات في الأزمات'],
    icon: '📜'
  },
  {
    id: 'umar',
    name: 'عمر بن الخطاب',
    title: 'الفاروق، أمير المؤمنين',
    category: 'promised',
    era: '٤٠ ق.هـ - ٢٣ هـ',
    summary: 'العملاق الذي فرق الله به بين الحق والباطل، ومؤسس العدالة والقضاء في الإسلام.',
    story: 'هو عمر بن الخطاب العدوي القرشي، كان إسلامه عزاً للمسلمين. لُقب بالفاروق لأن الله فرق به بين الكفر والإيمان. في عهده توسعت الدولة الإسلامية لتمتد من حدود الصين شرقاً إلى ليبيا غرباً، وفُتحت بيت المقدس. عُرف بعدله الذي صار مضرب الأمثال.',
    virtue: 'قال عنه النبي ﷺ: "إن الله جعل الحق على لسان عمر وقلبه".',
    lessons: ['العدل أساس الملك', 'التواضع مع القوة', 'المحاسبة الدائمة للنفس'],
    icon: '⚖️'
  },
  {
    id: 'uthman',
    name: 'عثمان بن عفان',
    title: 'ذو النورين',
    category: 'promised',
    era: '٤٧ ق.هـ - ٣٥ هـ',
    summary: 'ثالث الخلفاء الراشدين، وصاحب الهجرتين، ومن أحيا سنة الإنفاق والبذل في سبيل الله.',
    story: 'هو عثمان بن عفان الأموي القرشي، لُقب بذي النورين لزواجه من بنتي النبي ﷺ رقية وأم كلثوم. اشتهر بحيائه الشديد وكرمه الواسع، حيث جهز جيش العسرة واشترى بئر رومة للمسلمين.',
    virtue: 'قال عنه النبي ﷺ: "ألا أستحي من رجل تستحي منه الملائكة".',
    lessons: ['الحياء شعبة من الإيمان', 'الجود والكرم في الأزمات', 'الصبر على البلاء'],
    icon: '💧'
  },
  {
    id: 'ali',
    name: 'علي بن أبي طالب',
    title: 'أسد الله الغالب، باب العلم',
    category: 'promised',
    era: '٢٣ ق.هـ - ٤٠ هـ',
    summary: 'رابع الخلفاء الراشدين، وابن عم النبي ﷺ وزوج ابنته فاطمة، وأول من أسلم من الصبيان.',
    story: 'هو علي بن أبي طالب الهاشمي القرشي، نشأ في حجر النبي ﷺ. اشتهر بشجاعته الفائقة وبلاغته المنقطعة النظير وعلمه الغزير. فدى النبي ﷺ ليلة الهجرة، وكان حامل لواء المسلمين في كثير من الغزوات.',
    virtue: 'قال عنه النبي ﷺ: "أما ترضى أن تكون مني بمنزلة هارون من موسى؟".',
    lessons: ['الشجاعة في قول الحق', 'الزهد في الدنيا مع القدرة عليها', 'التفاني في طلب العلم'],
    icon: '🛡️'
  },
  {
    id: 'fatima',
    name: 'فاطمة الزهراء',
    title: 'سيدة نساء العالمين',
    category: 'women',
    era: 'عصر النبوة - ١١ هـ',
    summary: 'ابنة النبي ﷺ وأحب أهله إليه، وأم الحسن والحسين سيدي شباب أهل الجنة.',
    story: 'هي فاطمة بنت محمد ﷺ، لُقبت بالزهراء والبتول. كانت أشبه الناس بأبيها في مشيته وكلامه. عاشت حياة الزهد والورع مع زوجها علي بن أبي طالب. كانت مثالاً للابنة البارة والزوجة الصالحة والأم المربية.',
    virtue: 'قال عنها النبي ﷺ: "فاطمة بضعة مني، فمن أغضبها أغضبني".',
    lessons: ['الزهد في الدنيا', 'الصبر على المشقة', 'البر بالوالدين'],
    icon: '🌸'
  },
  {
    id: 'khadija',
    name: 'خديجة بنت خويلد',
    title: 'أم المؤمنين، الطاهرة',
    category: 'women',
    era: '٦٨ ق.هـ - ٣ ق.هـ',
    summary: 'أول من آمن برسول الله ﷺ، والزوجة التي واسته بمالها ونفسها في أصعب الأوقات.',
    story: 'هي خديجة بنت خويلد الأسدية القرشية. كانت سيدة نساء قريش مالاً وشرفاً. عندما نزل الوحي على النبي ﷺ، كانت أول من صدقه وثبته قائلة: "كلا والله لا يخزيك الله أبداً". أنفقت مالها كله في سبيل الدعوة.',
    virtue: 'بشرها جبريل عليه السلام ببيت في الجنة من قصب، لا صخب فيه ولا نصب.',
    lessons: ['دعم شريك الحياة', 'الإيمان الصادق في أوقات المحن', 'بذل المال في سبيل المبادئ'],
    icon: '🏰'
  },
  {
    id: 'aisha',
    name: 'عائشة بنت أبي بكر',
    title: 'أم المؤمنين، الصديقة بنت الصديق',
    category: 'women',
    era: '٩ ق.هـ - ٥٨ هـ',
    summary: 'أفقه نساء الأمة، والمحدثة التي نقلت عن النبي ﷺ علماً غزيراً.',
    story: 'هي عائشة بنت أبي بكر الصديق، تزوجها النبي ﷺ في مكة وبنى بها في المدينة. كانت أحب الناس إليه بعد أبيها. تميزت بذكائها الشديد وقوة حافظتها، فكانت مرجعاً للصحابة في أصعب المسائل الفقهية.',
    virtue: 'قال النبي ﷺ: "فضل عائشة على النساء كفضل الثريد على سائر الطعام".',
    lessons: ['طلب العلم والتميز فيه', 'الدفاع عن الحق', 'نشر المعرفة النافعة'],
    icon: '📚'
  },
  {
    id: 'khalid',
    name: 'خالد بن الوليد',
    title: 'سيف الله المسلول',
    category: 'others',
    era: 'عصر النبوة - ٢١ هـ',
    summary: 'القائد العسكري الذي لم يُهزم في أكثر من مائة معركة خاضها ضد الإمبراطورية البيزنطية والفارسية.',
    story: 'هو خالد بن الوليد بن المغيرة المخزومي، كان من دهاة قريش العسكريين قبل إسلامه. بعد إسلامه، وهب حياته وعبقريته لنصرة الدين. في غزوة مؤتة، استطاع بحنكة نادرة إنقاذ جيش المسلمين. قاد الفتوحات في العراق والشام، وحقق نصراً تاريخياً في معركة اليرموك.',
    virtue: 'قال عنه النبي ﷺ: "نعم عبد الله خالد بن الوليد، سيف من سيوف الله".',
    lessons: ['العبقرية في خدمة المبدأ', 'الشجاعة والإقدام', 'الطاعة للقيادة رغم المكانة'],
    icon: '⚔️'
  },
  {
    id: 'bilal',
    name: 'بلال بن رباح',
    title: 'مؤذن الرسول ﷺ',
    category: 'others',
    era: 'عصر النبوة - ٢٠ هـ',
    summary: 'رمز الصبر والتوحيد، العبد الذي تحرر بإيمانه وصار سيداً من سادات المسلمين.',
    story: 'هو بلال بن رباح الحبشي، كان عبداً لأمية بن خلف وعُذب بشدة ليرتد عن دينه فكان يقول: "أحد أحد". أعتقه أبو بكر الصديق. اختاره النبي ﷺ ليكون أول مؤذن في الإسلام.',
    virtue: 'قال النبي ﷺ لبلال: "إني سمعت دف نعليك بين يدي في الجنة".',
    lessons: ['الصبر على الأذى', 'عزة النفس بالإيمان', 'المساواة في الإسلام'],
    icon: '🕌'
  },
  {
    id: 'musab',
    name: 'مصعب بن عمير',
    title: 'سفير الإسلام الأول',
    category: 'others',
    era: 'عصر النبوة - ٣ هـ',
    summary: 'الشاب المترف الذي هجر النعيم من أجل الدين، وفتح المدينة المنورة بالقرآن.',
    story: 'هو مصعب بن عمير القرشي، كان من أنعم شباب مكة ثياباً وعطراً. هاجر للحبشة ثم اختاره النبي ﷺ ليعلم أهل المدينة الإسلام، فأسلم على يديه كبار الأنصار. استشهد في أحد وهو يحمل لواء المسلمين.',
    virtue: 'كان يُسمى "مصعب الخير"، وبكاه الصحابة يوم استشهاده لما رأوا من زهده.',
    lessons: ['التضحية بالدنيا من أجل الآخرة', 'أسلوب الدعوة بالحسنى', 'الأمانة في تبليغ الرسالة'],
    icon: '🚩'
  }
];

const CharactersView: React.FC<{ theme: string; isHorizontal?: boolean }> = ({ theme, isHorizontal }) => {
  const [selected, setSelected] = useState<Character | null>(null);
  const [filter, setFilter] = useState<'all' | 'promised' | 'women' | 'others'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAISearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    // Check if it's already in featured
    const found = featuredCharacters.find(c => 
      c.name.includes(searchQuery) || 
      c.title.includes(searchQuery)
    );
    if (found) {
      setSelected(found);
      return;
    }

    setLoading(true);
    try {
      const prompt = `أنت مؤرخ إسلامي متخصص. ابحث عن الصحابي أو الشخصية الإسلامية: "${searchQuery}". 
      قدم النتيجة بتنسيق JSON حصراً يحتوي على الحقول التالية:
      (name: الاسم الكامل، title: اللقب، category: أحد التصنيفات [promised, women, others]، era: العصر/التاريخ، summary: ملخص بسيط، story: السيرة بالتفصيل، lessons: قائمة [array] بالدروس المستفادة، virtue: أهم ما قيل فيه، icon: رمز تعبيري مناسب).
      ملاحظة: الصحابة عددهم ١٢٤ ألف، ابحث بدقة عن أي اسم يتم تزويدك به.`;
      
      const res = await getIslamicGuidance(prompt);
      const cleanedText = res.text.replace(/```json|```/g, '').trim();
      setSelected(JSON.parse(cleanedText));
    } catch (err) {
      console.error(err);
      alert("عذراً، لم نجد هذه الشخصية في أرشيفنا الفوري. حاول كتابة الاسم بدقة أكبر.");
    } finally {
      setLoading(false);
    }
  };

  const filteredFeatured = useMemo(() => {
    return featuredCharacters.filter(c => 
      (filter === 'all' || c.category === filter) &&
      (c.name.includes(searchQuery) || c.title.includes(searchQuery))
    );
  }, [filter, searchQuery]);

  if (selected) {
    return (
      <div className="max-w-4xl mx-auto space-y-10 animate-fadeIn pb-20">
        <button 
          onClick={() => setSelected(null)} 
          className="secondary-text font-bold text-xl mb-6 flex items-center hover:-translate-x-2 transition-transform font-amiri"
        >
          ← العودة للأرشيف
        </button>
        <div className={`p-10 md:p-16 rounded-[64px] border shadow-2xl relative overflow-hidden ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}>
           <div className="text-center space-y-6 mb-12">
              <span className="text-9xl block drop-shadow-2xl animate-pulse">{selected.icon || '📜'}</span>
              <h2 className="text-6xl font-black font-amiri leading-tight">{selected.name}</h2>
              <div className="flex flex-col items-center space-y-2">
                <p className="secondary-text font-black text-2xl font-amiri">{selected.title}</p>
                <span className="px-6 py-1 bg-slate-500/10 text-slate-400 rounded-full text-sm font-bold tracking-widest uppercase">{selected.era}</span>
              </div>
           </div>
           
           <div className="space-y-10 font-amiri text-2xl leading-[2.2]">
             <div className="p-8 secondary-glow rounded-[40px] border border-secondary-border/10">
               <h4 className="font-black mb-4 secondary-text flex items-center"><SparklesIcon className="w-6 h-6 me-2" /> في سطور:</h4>
               <p className="text-justify">{selected.summary}</p>
             </div>
             <div>
               <h4 className="font-black mb-4 secondary-text">السيرة العطرة:</h4>
               <p className="text-justify opacity-80">{selected.story}</p>
             </div>
             {selected.lessons && selected.lessons.length > 0 && (
               <div className={`p-8 rounded-[40px] ${theme === 'black' ? 'bg-slate-900' : 'bg-slate-50'}`}>
                 <h4 className="font-black mb-4 secondary-text">دروس من حياته:</h4>
                 <ul className="list-disc list-inside space-y-3 ps-4">
                   {selected.lessons.map((l, i) => <li key={i}>{l}</li>)}
                 </ul>
               </div>
             )}
             <div className="p-8 border-4 border-dashed secondary-border rounded-[40px] bg-secondary-glow/30">
               <h4 className="font-black mb-4 secondary-text">الفضائل والمكانة:</h4>
               <p className="italic text-center">"{selected.virtue}"</p>
             </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      <div className="text-center space-y-4">
        <h2 className="text-5xl md:text-6xl font-black font-amiri">أرشيف الصحابة الكرام</h2>
        <p className="text-2xl text-slate-500 font-amiri max-w-3xl mx-auto">
          استكشف سير ١٢٤ ألف صحابي جاهدوا لنشر النور.. ابحث عن أي اسم لتعرف قصته ومكانه في التاريخ.
        </p>
      </div>

      {/* Improved Search Bar */}
      <div className="max-w-4xl mx-auto">
        <form onSubmit={handleAISearch} className="relative group w-full">
          <div className="relative">
            <SearchIcon className="absolute right-6 top-1/2 -translate-y-1/2 w-8 h-8 text-slate-300 group-focus-within:secondary-text transition-colors" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن أي صحابي (مثلاً: أبو بكر، خديجة، خالد بن الوليد)..."
              className={`w-full pr-16 pl-44 py-8 rounded-[40px] border-4 outline-none focus:ring-8 transition-all font-amiri text-3xl shadow-2xl ${theme === 'black' ? 'bg-slate-900 border-slate-800 text-white focus:ring-secondary-glow' : 'bg-white border-slate-100 text-slate-800 focus:ring-secondary-glow'}`}
            />
            <button 
              type="submit"
              disabled={loading}
              className="absolute left-4 top-1/2 -translate-y-1/2 secondary-bg text-white px-10 py-5 rounded-3xl font-black font-amiri text-2xl shadow-xl hover:scale-105 active:scale-95 transition-all"
            >
              {loading ? <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div> : "بحث دقيق"}
            </button>
          </div>
        </form>
      </div>

      {/* Filter Tabs - Responsive and Sequential */}
      <div className={`flex ${isHorizontal ? 'overflow-x-auto no-scrollbar pb-2 space-x-4 space-x-reverse snap-x flex-nowrap' : 'justify-center flex-wrap gap-4'}`}>
        {[
          { id: 'all', label: 'الكل' },
          { id: 'promised', label: 'العشرة المبشرون' },
          { id: 'women', label: 'الصحابيات' },
          { id: 'others', label: 'صحابة آخرون' }
        ].map(cat => (
          <button 
            key={cat.id} 
            onClick={() => setFilter(cat.id as any)}
            className={`px-10 py-5 rounded-full font-black font-amiri text-2xl transition-all flex-shrink-0 snap-center ${filter === cat.id ? 'secondary-bg text-white shadow-xl scale-105 ring-4 ring-secondary-glow' : 'bg-slate-500/5 text-slate-400 hover:text-slate-600 hover:bg-slate-500/10'}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Results Grid - Enhanced Aesthetics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredFeatured.map(char => (
          <button 
            key={char.id}
            onClick={() => setSelected(char)}
            className={`p-10 rounded-[56px] border shadow-xl hover:secondary-border hover:shadow-2xl transition-all text-center group active:scale-95 relative overflow-hidden flex flex-col items-center ${theme === 'black' ? 'bg-[#121212] border-slate-800' : 'bg-white border-slate-50'}`}
          >
            <div className="absolute inset-0 islamic-pattern opacity-[0.03] group-hover:scale-125 transition-transform duration-1000"></div>
            
            <div className="relative z-10 w-full flex flex-col items-center">
              <span className="text-9xl block mb-6 group-hover:scale-110 transition-transform drop-shadow-xl">{char.icon}</span>
              <h4 className="text-4xl font-black font-amiri mb-2">{char.name}</h4>
              <p className="secondary-text font-bold text-xl mb-6 font-amiri">{char.title}</p>
              <p className="text-slate-400 font-amiri text-xl leading-relaxed line-clamp-2 px-4">{char.summary}</p>
            </div>

            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity">
               <UserIcon className="w-12 h-12" />
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-500/10 w-full text-center">
               <span className="text-sm font-black text-slate-400 uppercase tracking-widest">عرض السيرة الكاملة</span>
            </div>
          </button>
        ))}
        
        {/* Empty State for Local Search */}
        {filteredFeatured.length === 0 && !loading && (
          <div className="col-span-full py-24 text-center space-y-8 bg-slate-500/5 rounded-[64px] border-4 border-dashed border-slate-500/10">
            <div className="text-[10rem] opacity-10 grayscale">🔎</div>
            <div className="space-y-4">
              <h3 className="text-4xl font-black font-amiri text-slate-400">لم نجد هذه الشخصية في القائمة المحلية</h3>
              <p className="text-2xl font-amiri text-slate-500 max-w-xl mx-auto px-6">حاول الضغط على زر "بحث دقيق" لاستخدام محرك البحث الذكي في أرشيف الـ ١٢٤ ألف صحابي.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CharactersView;
