import { useState, useEffect } from 'react';
import CreateCharacter from './pages/CreateCharacter';
import CreateEnvironment from './pages/CreateEnvironment';
import CreateEmotion from './pages/CreateEmotion';
import StoryView from './pages/StoryView';
import { Lock, Sparkles, Plus, Trash2, ChevronLeft, ArrowRight, Heart, Star, BookOpen, ShieldCheck, Sparkle } from 'lucide-react';

function App() {
  // الحالات الرئيسية للمنصة
  const [currentStep, setCurrentStep] = useState('landing'); // البدء من الواجهة الفخمة الجديدة
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('يتم الآن استدعاء البومة الحكيمة... 🦉');
  
  // نظام إدارة ملفات الأطفال الديناميكي
  const [children, setChildren] = useState([
    { id: 1, name: 'سند', avatar: '🦁', color: 'from-amber-400 to-orange-500', stars: 12, challenge: 'الخوف من الظلام والأصوات' },
    { id: 2, name: 'لين', avatar: '🦄', color: 'from-rose-400 to-pink-500', stars: 18, challenge: 'العناد وصعوبة مشاركة الألعاب' }
  ]);
  const [selectedChildId, setSelectedChildId] = useState(1);

  // حالات إضافة طفل جديد
  const [newChildName, setNewChildName] = useState('');
  const [newChildChallenge, setNewChildChallenge] = useState('الخوف من الظلام والأصوات');
  const [newChildAvatar, setNewChildAvatar] = useState('🦁');

  // ميزة الـ Ghost Mode وخزانة القصص
  const [ghostMode, setGhostMode] = useState(false);
  const [ghostTargetEmotion, setGhostTargetEmotion] = useState(null);
  const [savedStories, setSavedStories] = useState([]);

  const [storyData, setStoryData] = useState({ character: 'rabbit', environment: 'forest', emotion: 'fear' });
  const [generatedStory, setGeneratedStory] = useState({
    title: "مغامرة البطل الصغير في واحة ملاذي السحرية",
    content: [
      "في غابة واسعة مليئة بالأشجار المضيئة والزهور العجيبة التي تغني مع الرياح، كان يعيش بطل صغير ذكي ولطيف. وفي يوم من الأيام، اقترب الظلام الدامس وشعر البطل بخوف شديد من الأصوات الغامضة والظلال التي ترقص على الجدران العتيقة.",
      "لكنه تذكر فجأة أنه يحمل في قلبه قوة خارقة سرية، إنها قوة الشجاعة والتفكير! تنفس صديقنا بعمق، وابتسم وقال بصوت واثق: 'أنا لست خائفاً، سأكتشف سر هذه الأصوات الحكيمة!'",
      "مشى بخطوات ثابتة نحو مصدر الصوت، واكتشف المفاجأة السعيدة! لم تكن الأصوات إلا أصدقاءه الحيوانات يقيمون حفلاً مبهجاً للاحتفال بشجاعته وثباته. تعلم البطل اللطيف أن الخوف مجرد سحابة صغيرة يمكننا أن نطير فوقها بابتسامتنا الفاتنة."
    ],
    analysis: "يظهر اختيار الطفل للأرنب رغبة في الأمان والاستقرار، في حين يشير تحدي الخوف في الغابة إلى قلق عابر من التحديات أو المواقف الجديدة والغامضة في بيئته اليومية الواقعية.",
    advice: "امنحوا طفلكم مساحة للتعبير عن مخاوفه دون سخرية، واحتضنوه بقوة قبل النوم مع تذكيره بنقاط قوته العظيمة وشجاعته اليومية، وشاركونا تأليف المزيد لعلاج القلق."
  });

  // تأثير تبديل رسائل التحميل السحرية
  useEffect(() => {
    if (currentStep !== 'loading') return;
    const messages = [
      'يتم الآن استدعاء البومة الحكيمة... 🦉',
      'تجهيز الألوان السحرية لرسومات حكايتك... 🎨',
      'تطريز كلمات الشجاعة والأمل في صفحات كتابك... ✨',
      'لحظات صغيرة ويفتح كتابك السحري المذهل... 📖'
    ];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % messages.length;
      setLoadingMessage(messages[i]);
    }, 1200);
    return () => clearInterval(interval);
  }, [currentStep]);

  const handleGenerateStory = () => {
    setCurrentStep('loading');
    setTimeout(() => {
      setCurrentStep('story');
    }, 4500);
  };

  const handleAddChild = (e) => {
    e.preventDefault();
    if (!newChildName.trim()) return;
    
    const colors = [
      'from-amber-400 to-orange-500',
      'from-cyan-400 to-blue-500',
      'from-rose-400 to-pink-500',
      'from-emerald-400 to-teal-500'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const childObj = {
      id: Date.now(),
      name: newChildName,
      avatar: newChildAvatar,
      color: randomColor,
      stars: 0,
      challenge: newChildChallenge
    };

    setChildren([...children, childObj]);
    setSelectedChildId(childObj.id);
    setNewChildName('');
  };

  const handleDeleteChild = (id, e) => {
    e.stopPropagation();
    if (children.length <= 1) return;
    const updated = children.filter(c => c.id !== id);
    setChildren(updated);
    setSelectedChildId(updated[0].id);
  };

  const currentChild = children.find(c => c.id === selectedChildId) || children[0];

  return (
    <div 
      className="min-h-screen w-screen relative overflow-x-hidden p-4 md:p-8 flex flex-col justify-between bg-cover bg-center select-none transition-all duration-1000"
      style={{ 
        backgroundImage: `url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=2070&auto=format&fit=crop')`,
        fontFamily: "'Cairo', sans-serif"
      }}
    >
      <style>{`
        @keyframes progressAnimation { 0% { width: 0%; } 100% { width: 100%; } }
        .animate-progress { animation: progressAnimation 4.5s linear forwards; }
      `}</style>

      {/* خلفية فخمة مع تدرج ظلي متقن */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-900/95 to-slate-950/98 backdrop-blur-[5px] pointer-events-none z-0"></div>

      {/* ==================== 👑 واجهة الموقع الرئيسية الترحيبية الفاخرة 👑 ==================== */}
      {currentStep === 'landing' && (
        <div className="relative z-20 w-full max-w-6xl mx-auto flex flex-col min-h-[85vh] justify-between text-white" dir="rtl">
          
          {/* هيدر الواجهة الترحيبية */}
          <header className="flex justify-between items-center py-4 border-b border-white/5">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-lg shadow-lg">🦉</span>
              <span className="text-xl font-black bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">مَلاذي</span>
            </div>
            <button 
              onClick={() => setCurrentStep('profiles')}
              className="px-5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10 hover:border-amber-400/50 transition-all"
            >
              دخول المنصة ➔
            </button>
          </header>

          {/* الجزء الرئيسي: العنوان والتقديم الفخم */}
          <main className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto py-12">
            
            {/* الكلمات والعبارات البيعية الموجهة للأهل */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/10 border border-amber-400/20 text-amber-300 rounded-full text-[11px] font-black tracking-wide">
                <Sparkle className="w-3 h-3 fill-current animate-spin-slow" />
                <span>المنصة التربوية الأولى الموجهة بالقصص الرقمية</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-black leading-[1.25] text-white">
                نحـول تحديات طفلك السلوكية إلى <br />
                <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent drop-shadow-sm">
                  عوالـم مـن الشجاعـة
                </span>
              </h1>
              
              <p className="text-sm md:text-base text-gray-400 font-medium leading-relaxed max-w-xl">
                أهلاً بكم في <span className="text-amber-300 font-bold">مَلاذي</span>. نحن لا نروي قصصاً عادية، بل نصنع عوالم تفاعلية مخصصة بعناية لتوجيه مشاعر طفلك ومساعدته على تجاوز العناد، الخوف، أو الغضب، ليعيد اكتشاف بطلة الخارق الداخلي في أجواء عائلية آمنة وممتعة.
              </p>

              {/* أزرار الإجراء السريع */}
              <div className="flex flex-wrap gap-4 pt-2">
                <button 
                  onClick={() => setCurrentStep('profiles')}
                  className="group px-8 py-4 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 font-black text-sm rounded-xl shadow-[0_4px_30px_rgba(245,158,11,0.25)] transition-all transform hover:scale-[1.02] flex items-center gap-2"
                >
                  <span>ابدأ بتجهيز غابة طفلك الآن</span>
                  <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                </button>
              </div>
            </div>

            {/* الجزء الأيسر: استعراض مميزات احترافي ثلاثي البطاقات */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              
              <div className="p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex gap-4 items-start hover:border-amber-400/30 transition-all group">
                <div className="p-3 bg-amber-400/10 rounded-xl text-amber-300 group-hover:bg-amber-400 group-hover:text-slate-950 transition-all">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-amber-300 mb-1">قصص علاجية مخصصة</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">حبكة درامية تُبنى ديناميكياً بناءً على الحالة النفسية والتحدي السلوكي الحالي للطفل لعلاجه بطريقة غير مباشرة.</p>
                </div>
              </div>

              <div className="p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex gap-4 items-start hover:border-cyan-400/30 transition-all group">
                <div className="p-3 bg-cyan-400/10 rounded-xl text-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-cyan-300 mb-1">الوضع السري الموجه للأهل</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">يتيح لك كأب أو أم توجيه مسار الحكاية مسبقاً لعلاج سلوك طفلك الملاحظ اليوم دون إشعاره بفرض التوجيه المباشر.</p>
                </div>
              </div>

              <div className="p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex gap-4 items-start hover:border-rose-400/30 transition-all group">
                <div className="p-3 bg-rose-400/10 rounded-xl text-rose-300 group-hover:bg-rose-400 group-hover:text-slate-950 transition-all">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-black text-sm text-rose-300 mb-1">نظام تعزيز النجوم المكافئ</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">يحصل الأطفال على نجوم و أوسمة شرف حقيقية داخل لوحة التحكم عند إنهاء القصة ومناقشة الحكمة التربوية المستفادة منها.</p>
                </div>
              </div>

            </div>
          </main>

          {/* فوتير الواجهة الترحيبية */}
          <footer className="flex justify-between items-center py-4 border-t border-white/5 text-[11px] text-gray-500 font-bold">
            <span>منصة ملاذي - رؤية تربوية بروح رقمية حديثة</span>
            <span>جميع الحقوق محفوظة © ٢٠٢٦</span>
          </footer>
        </div>
      )}

      {/* الهيدر العلوي في واجهات العمل المتقدمة بعد تخطي الترحيب */}
      {currentStep !== 'landing' && currentStep !== 'splash' && (
        <div className="w-full max-w-7xl flex justify-between items-center relative z-20 mb-6 mx-auto">
          <div className="flex gap-3">
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg shadow-lg border transition-all ${
                soundEnabled ? 'bg-amber-400 border-amber-500 text-slate-900' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
              }`}
            >
              {soundEnabled ? '🔊' : '🔇'}
            </button>
            {currentStep !== 'profiles' && (
              <button 
                onClick={() => setCurrentStep('profiles')}
                className="px-4 h-11 bg-white/5 border border-white/10 rounded-xl flex items-center gap-1.5 text-xs text-white font-black hover:bg-white/10 transition-all shadow"
              >
                <span>🔄 إدارة ملفات الأطفال</span>
              </button>
            )}
          </div>
          
          <div>
            <h1 className="text-xl md:text-2xl font-black bg-gradient-to-r from-amber-300 via-cyan-300 to-rose-300 bg-clip-text text-transparent drop-shadow">
              مَلاذي السلوكي
            </h1>
          </div>
          <div className="w-12"></div>
        </div>
      )}

      {/* المنتصف الديناميكي والواجهات المرتبة */}
      <div className="w-full max-w-7xl relative z-20 flex-1 flex items-center justify-center my-2 mx-auto">
        
        {/* ==================== شاشة إدارة وتخصيص الأطفال الفخمة ==================== */}
        {currentStep === 'profiles' && (
          <div className="w-full max-w-5xl bg-slate-900/50 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 md:p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 text-white" dir="rtl">
            
            {/* القسم الأيمن: عرض واختيار الأطفال الحاليين */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-amber-400 fill-current animate-pulse" />
                <h2 className="text-xl font-black text-amber-300">ملفات أبطال العائلة الحالية</h2>
              </div>
              <p className="text-xs text-gray-400 font-bold mb-4">اختر ملف طفلك الحالي لتهيئة واحة المغامرات الموجهة له خصيصاً:</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1">
                {children.map((child) => (
                  <div 
                    key={child.id}
                    onClick={() => { setSelectedChildId(child.id); setStoryData({ ...storyData, emotion: child.challenge.includes('الخوف') ? 'fear' : 'anger' }); }}
                    className={`p-4 rounded-2xl border text-right cursor-pointer transition-all relative group flex items-center justify-between ${
                      selectedChildId === child.id ? 'bg-white/10 border-amber-400 shadow-xl scale-[1.01]' : 'bg-black/30 border-white/5 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-12 h-12 bg-gradient-to-br ${child.color} rounded-xl flex items-center justify-center text-2xl shadow-md`}>
                        {child.avatar}
                      </span>
                      <div>
                        <h3 className="font-black text-sm text-white">{child.name}</h3>
                        <p className="text-[10px] text-gray-400 font-bold mt-0.5">{child.challenge}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2">
                      <span className="text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full font-black">⭐ {child.stars}</span>
                      {children.length > 1 && (
                        <button 
                          onClick={(e) => handleDeleteChild(child.id, e)}
                          className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-rose-400 p-1 transition-all"
                          title="حذف الملف"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* وضع التحكم السري للأهل */}
              <div className="pt-4 border-t border-white/5 mt-4">
                <div className="bg-black/30 p-4 rounded-2xl border border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-rose-500/10 rounded-xl border border-rose-500/20 text-rose-400">🕵️‍♂️</div>
                    <div>
                      <h4 className="text-xs font-black text-rose-300">الوضع السري للأهل (Ghost Mode)</h4>
                      <p className="text-[10px] text-gray-400 font-bold mt-0.5">توجيه اللعبة مسبقاً لعلاج سلوك معين لاحظته بطفلك اليوم دون معرفته.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setGhostMode(!ghostMode)}
                    className={`px-4 py-1.5 rounded-xl font-black text-xs transition-all ${ghostMode ? 'bg-rose-500 text-white' : 'bg-slate-800 text-gray-400 border border-white/5'}`}
                  >
                    {ghostMode ? 'مُفعّل 👻' : 'تفعيل'}
                  </button>
                </div>

                {ghostMode && (
                  <div className="grid grid-cols-2 gap-2 mt-2 text-center animate-fade-in">
                    <button onClick={() => setGhostTargetEmotion('fear')} className={`p-2 rounded-xl text-[10px] font-black border transition-all ${ghostTargetEmotion === 'fear' ? 'bg-rose-500 text-white border-rose-600' : 'bg-slate-800 text-gray-400'}`}>🎯 علاج الخوف والقلق العابر</button>
                    <button onClick={() => setGhostTargetEmotion('anger')} className={`p-2 rounded-xl text-[10px] font-black border transition-all ${ghostTargetEmotion === 'anger' ? 'bg-orange-500 text-white border-orange-600' : 'bg-slate-800 text-gray-400'}`}>🎯 علاج العناد وضبط الغضب</button>
                  </div>
                )}
              </div>
            </div>

            {/* القسم الأيسر: إضافة طفل جديد */}
            <div className="lg:col-span-5 bg-black/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
              <form onSubmit={handleAddChild} className="space-y-4">
                <div className="flex items-center gap-2 mb-1">
                  <Plus className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-black text-cyan-300">إضافة طفل جديد للعائلة</h3>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-400 block">اسم الطفل أو الطفلة:</label>
                  <input 
                    type="text"
                    value={newChildName}
                    onChange={(e) => setNewChildName(e.target.value)}
                    placeholder="مثال: مريم، كرم، يوسف..."
                    className="w-full bg-slate-950 border border-white/10 px-3 py-2 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-400 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-400 block">التحدي السلوكي المراد معالجته:</label>
                  <select 
                    value={newChildChallenge}
                    onChange={(e) => setNewChildChallenge(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 px-3 py-2 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-400 transition-all"
                  >
                    <option value="الخوف من الظلام والأصوات">الخوف من الظلام والأصوات 🌙</option>
                    <option value="العناد وصعوبة مشاركة الألعاب">العناد وصعوبة مشاركة الألعاب 🧸</option>
                    <option value="الخجل وضعف الثقة بالمدرسة">الخجل وضعف الثقة بالمدرسة 🏫</option>
                    <option value="الغضب السريع ونوبات البكاء">الغضب السريع ونوبات البكاء ⚡</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-400 block">اختر الرمز السحري للطفل (Avatar):</label>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {['🦁', '🦄', '🦊', '🐼'].map((emoji) => (
                      <button 
                        key={emoji}
                        type="button"
                        onClick={() => setNewChildAvatar(emoji)}
                        className={`p-2 rounded-xl text-xl transition-all border ${newChildAvatar === emoji ? 'bg-amber-400/20 border-amber-400' : 'bg-slate-950 border-transparent hover:border-white/10'}`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl font-black text-xs text-white shadow-md hover:from-cyan-600 transition-all flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>تثبيت الطفل في لوحة التحكم</span>
                </button>
              </form>

              <button 
                onClick={() => { if(ghostMode && ghostTargetEmotion) { setStoryData({...storyData, emotion: ghostTargetEmotion}); } setCurrentStep('character'); }}
                className="w-full mt-6 py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs rounded-xl shadow-lg flex items-center justify-center gap-1.5"
              >
                <span>دخول واحة الخيال للبطل ({currentChild.name})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        )}

        {/* بقية خطوات اللعبة */}
        {currentStep === 'character' && (
          <CreateCharacter 
            selectedId={storyData.character} 
            onSelect={(id) => setStoryData({ ...storyData, character: id })}
            onNext={() => setCurrentStep('environment')}
          />
        )}
        
        {currentStep === 'environment' && (
          <CreateEnvironment 
            selectedId={storyData.environment}
            onSelect={(id) => setStoryData({ ...storyData, environment: id })}
            onNext={() => { if (ghostMode) { handleGenerateStory(); } else { setCurrentStep('emotion'); } }} 
            onBack={() => setCurrentStep('character')}
          />
        )}

        {currentStep === 'emotion' && (
          <CreateEmotion 
            selectedId={storyData.emotion}
            onSelect={(id) => setStoryData({ ...storyData, emotion: id })}
            onBack={() => setCurrentStep('environment')}
            onGenerate={handleGenerateStory}
          />
        )}

        {/* شاشة التحميل السحرية */}
        {currentStep === 'loading' && (
          <div className="text-center p-8 flex flex-col items-center bg-slate-900/60 backdrop-blur-2xl rounded-[32px] border border-white/10 shadow-2xl max-w-md mx-auto w-full relative" dir="rtl">
            <span className="text-6xl block animate-bounce duration-1000">🦉</span>
            <h2 className="text-xl font-black text-amber-300 my-4 min-h-[56px] flex items-center justify-center leading-relaxed">
              {loadingMessage}
            </h2>
            <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden p-0.5 border border-white/5">
              <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 h-full rounded-full animate-progress"></div>
            </div>
          </div>
        )}

        {currentStep === 'story' && (
          <StoryView 
            story={generatedStory} 
            currentChild={currentChild}
            savedStories={savedStories}
            onAddStars={(amt) => console.log('Stars Added', amt)}
            onSaveStory={(st) => setSavedStories([...savedStories, st])}
            onRestart={() => setCurrentStep('profiles')} 
          />
        )}
      </div>

      {/* خريطة الخطوات السفلى */}
      {['character', 'environment', 'emotion'].includes(currentStep) && (
        <div className="w-full max-w-3xl bg-slate-900/50 backdrop-blur-xl rounded-2xl p-3 border border-white/5 shadow-2xl relative z-20 mt-2 mx-auto flex items-center justify-between" dir="rtl">
          <div className="flex items-center gap-3 w-full justify-center text-[11px] font-bold text-white/80">
            <span className={`px-3 py-1.5 rounded-full ${currentStep === 'character' ? 'bg-amber-400 text-slate-950 font-black' : 'bg-slate-800/80'}`}>1. اختيار البطل 🦁</span>
            <span className="text-gray-600">◀</span>
            <span className={`px-3 py-1.5 rounded-full ${currentStep === 'environment' ? 'bg-cyan-400 text-slate-950 font-black' : 'bg-slate-800/80'}`}>2. واحة العالم 🌳</span>
            <span className="text-gray-600">◀</span>
            <span className={`px-3 py-1.5 rounded-full ${currentStep === 'emotion' ? 'bg-rose-400 text-slate-950 font-black' : 'bg-slate-800/80'}`}>3. عاطفة اليوم 🎭</span>
          </div>
        </div>
      )}

    </div>
    
  );
}

export default App;