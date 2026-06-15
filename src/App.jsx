import { useState, useEffect } from 'react';
import CreateCharacter from './pages/CreateCharacter';
import CreateEnvironment from './pages/CreateEnvironment';
import CreateEmotion from './pages/CreateEmotion';
import StoryView from './pages/StoryView';

function App() {
  const [currentStep, setCurrentStep] = useState('character');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('يتم الآن استدعاء البومة الحكيمة... 🦉');
  
  const [storyData, setStoryData] = useState({
    character: 'rabbit',
    environment: 'forest',
    emotion: 'fear'
  });

  const [generatedStory, setGeneratedStory] = useState({
    title: "مغامرة الأرنب الشجاع في الغابة السرية",
    content: [
      "في غابة واسعة مليئة بالأشجار المضيئة والزهور العجيبة التي تغني مع الرياح، كان يعيش أرنب صغير ذكي ولطيف. وفي يوم من الأيام، اقترب الظلام الدامس وشعر الأرنب بخوف شديد من الأصوات الغامضة والظلال التي ترقص على الجدران.",
      "لكنه تذكر فجأة أنه يحمل في قلبه قوة خارقة سرية، إنها قوة الشجاعة والتفكير! تنفس صديقنا الأرنب بعمق، وابتسم وقال بصوت واثق: 'أنا لست خائفاً، سأكتشف سر هذه الأصوات!'",
      "مشى بخطوات ثابتة نحو مصدر الصوت، واكتشف المفاجأة السعيدة! لم تكن الأصوات إلا أصدقاءه الحيوانات يقيمون حفلاً مبهجاً للاحتفال بشجاعته. ومنذ ذلك اليوم، تعلم الأرنب اللطيف أن الخوف مجرد سحابة صغيرة يمكننا أن نطير فوقها بابتسامتنا وشجاعتنا الذكية."
    ],
    analysis: "يظهر اختيار الطفل للأرنب اللطيف رغبة فطريّة في السلام والأمان، بينما يشير تحدي الخوف في الغابة إلى وجود قلق عابر من المواقف الجديدة أو الغامضة في بيئته اليومية.",
    advice: "امنحوا طفلكم مساحة للتعبير عن مخاوفه دون سخرية، واحتضنوه بقوة قبل النوم مع تذكيره بنقاط قوته اليومية، وشاركونا تأليف قصص مشابهة يتغلب فيها البطل على مخاوفه."
  });

  // تغيير نصوص شاشة الانتظار السحرية لمنع ملل الطفل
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

  const playClickSound = () => {
    if (!soundEnabled) return;
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-84.wav');
    audio.volume = 0.2;
    audio.play().catch(() => {});
  };

  const handleGenerateStory = () => {
    playClickSound();
    setCurrentStep('loading');
    setTimeout(() => {
      setCurrentStep('story');
    }, 4500);
  };

  const navigateTo = (step) => {
    playClickSound();
    setCurrentStep(step);
  };

  return (
    <div 
      className="min-h-screen w-screen relative overflow-x-hidden p-4 md:p-8 flex flex-col justify-between bg-cover bg-center select-none transition-all duration-1000"
      style={{ 
        backgroundImage: `url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=2070&auto=format&fit=crop')`,
        fontFamily: "'Cairo', sans-serif" /* 🌐 ربط خط كايرو المتكامل في المشروع بالكامل */
      }}
    >
      {/* 🖤 1. طبقة الـ Overlay المحدثة والـ Blur العميق لإبراز المحتوى ليكون هو "البطل" */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-900/85 to-slate-950/95 backdrop-blur-[3px] pointer-events-none z-0"></div>

      {/* 🌟 جزيئات سحرية حية تطفو في الخلفية (Magic Particles) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 opacity-40">
        <div className="magic-star top-10 left-10 text-xl text-yellow-300">✨</div>
        <div className="magic-star top-1/4 right-20 text-2xl text-amber-200">⭐</div>
        <div className="magic-star bottom-1/3 left-1/4 text-lg text-cyan-300">✨</div>
        <div className="magic-star bottom-10 right-1/3 text-2xl text-rose-300">⭐</div>
      </div>

      {/* شريط الإعدادات والبراند العلوي الاحترافي */}
      <div className="w-full max-w-7xl flex justify-between items-center relative z-20 mb-6 mx-auto">
        <div className="flex gap-3">
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`w-11 h-11 rounded-full flex items-center justify-center text-lg shadow-lg backdrop-blur-md transition-all transform hover:scale-110 active:scale-95 border ${
              soundEnabled ? 'bg-amber-400 border-amber-500 text-slate-900 animate-pulse' : 'bg-white/10 border-white/20 text-white'
            }`}
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>
          <div className="w-11 h-11 bg-gradient-to-tr from-cyan-400 to-amber-400 rounded-full flex items-center justify-center font-black text-xs shadow-md text-slate-900 border border-white/40">
            MT
          </div>
        </div>
        
        <div className="text-center">
          <h1 className="text-2xl md:text-4xl font-black bg-gradient-to-r from-amber-300 via-cyan-300 to-rose-300 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] tracking-wide">
            Malathy | مَلاذي
          </h1>
        </div>
        <div className="w-20"></div>
      </div>

      {/* المحتوى الرئيسي للمكونات التفاعلية */}
      <div className="w-full max-w-7xl relative z-20 flex-1 flex items-center justify-center my-4 animate-fade-in mx-auto">
        {currentStep === 'character' && (
          <CreateCharacter 
            selectedId={storyData.character} 
            onSelect={(id) => setStoryData({ ...storyData, character: id })}
            onNext={() => navigateTo('environment')}
          />
        )}
        
        {currentStep === 'environment' && (
          <CreateEnvironment 
            selectedId={storyData.environment}
            onSelect={(id) => setStoryData({ ...storyData, environment: id })}
            onNext={() => navigateTo('emotion')}
            onBack={() => navigateTo('character')}
          />
        )}

        {currentStep === 'emotion' && (
          <CreateEmotion 
            selectedId={storyData.emotion}
            onSelect={(id) => setStoryData({ ...storyData, emotion: id })}
            onBack={() => navigateTo('environment')}
            onGenerate={handleGenerateStory}
          />
        )}

        {/* واجهة تحميل سحرية متطورة للغاية */}
        {currentStep === 'loading' && (
          <div className="text-center p-8 flex flex-col items-center bg-slate-900/60 backdrop-blur-xl rounded-[32px] border-2 border-white/10 shadow-2xl max-w-md mx-auto w-full relative overflow-hidden" dir="rtl">
            <div className="relative mb-6">
              <span className="text-7xl block animate-bounce duration-1000">🦉</span>
              <span className="text-4xl absolute -top-2 -right-4 animate-spin duration-3000">✨</span>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-amber-300 mb-4 drop-shadow-md min-h-[64px] flex items-center justify-center leading-relaxed">
              {loadingMessage}
            </h2>
            <div className="w-full bg-slate-950/80 h-3 rounded-full overflow-hidden border border-amber-400/30 p-0.5 shadow-inner">
              <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 h-full rounded-full animate-[loading_4.5s_linear_infinite]"></div>
            </div>
          </div>
        )}

        {currentStep === 'story' && (
          <StoryView 
            story={generatedStory} 
            onRestart={() => navigateTo('character')} 
          />
        )}
      </div>

      {/* 🗺️ شريط "خريطة المغامرة السحرية السفلي" المطور كلياً بمظهر فخم وجذاب للغاية للأطفال */}
      {['character', 'environment', 'emotion'].includes(currentStep) && (
        <div className="w-full max-w-4xl bg-slate-900/40 backdrop-blur-xl rounded-[24px] p-4 border border-white/10 shadow-2xl relative z-20 mt-4 mb-2 mx-auto flex flex-col sm:flex-row items-center justify-between gap-4" dir="rtl">
          
          {/* خط ومسار خريطة الكنز التفاعلية */}
          <div className="flex items-center justify-between w-full sm:w-auto flex-1 max-w-2xl relative px-4">
            {/* خط منقط خلفي يربط الخطوات ببعضها */}
            <div className="absolute top-1/2 left-6 right-6 h-1 border-t-4 border-dashed border-white/10 -translate-y-1/2 z-0"></div>
            
            {/* ✨ شريط التقدم السلس المحدث ذو الاتجاه الصحيح حركياً */}
            <div 
              className="absolute top-1/2 right-6 h-1 bg-gradient-to-l from-amber-400 to-orange-500 -translate-y-1/2 z-0 transition-all duration-700 ease-out origin-right"
              style={{ 
                width: currentStep === 'character' ? '0%' : currentStep === 'environment' ? '46%' : '92%' 
              }}
            ></div>

            {/* خطوة 1: البطل */}
            <button 
              onClick={() => navigateTo('character')}
              className="relative z-10 flex flex-col items-center gap-1.5 group focus:outline-none"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-md border-2 transition-all duration-300 transform group-hover:scale-110 active:scale-95 ${
                currentStep === 'character' 
                  ? 'bg-amber-400 border-amber-300 scale-110 ring-4 ring-amber-400/30 font-black' 
                  : 'bg-slate-800 border-white/20 text-gray-300 opacity-90'
              }`}>
                🐰
              </div>
              <span className={`text-[12px] font-bold tracking-wide transition-colors ${currentStep === 'character' ? 'text-amber-300 font-black drop-shadow' : 'text-white/50'}`}>1. البطل السحري</span>
            </button>

            {/* خطوة 2: البيئة */}
            <button 
              onClick={() => navigateTo('environment')}
              className="relative z-10 flex flex-col items-center gap-1.5 group focus:outline-none"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-md border-2 transition-all duration-300 transform group-hover:scale-110 active:scale-95 ${
                currentStep === 'environment' 
                  ? 'bg-amber-400 border-amber-300 scale-110 ring-4 ring-amber-400/30 font-black' 
                  : 'bg-slate-800 border-white/20 text-gray-300 opacity-90'
              }`}>
                🌳
              </div>
              <span className={`text-[12px] font-bold tracking-wide transition-colors ${currentStep === 'environment' ? 'text-amber-300 font-black drop-shadow' : 'text-white/50'}`}>2. البيئة العجيبة</span>
            </button>

            {/* خطوة 3: التحدي */}
            <button 
              onClick={() => navigateTo('emotion')}
              className="relative z-10 flex flex-col items-center gap-1.5 group focus:outline-none"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-md border-2 transition-all duration-300 transform group-hover:scale-110 active:scale-95 ${
                currentStep === 'emotion' 
                  ? 'bg-amber-400 border-amber-300 scale-110 ring-4 ring-amber-400/30 font-black' 
                  : 'bg-slate-800 border-white/20 text-gray-300 opacity-90'
              }`}>
                🦁
              </div>
              <span className={`text-[12px] font-bold tracking-wide transition-colors ${currentStep === 'emotion' ? 'text-amber-300 font-black drop-shadow' : 'text-white/50'}`}>3. التحدي العاطفي</span>
            </button>
          </div>

          {/* عداد الخطوات الدائري الجانبي */}
          <div className="bg-amber-400/10 backdrop-blur-md text-amber-300 px-4 py-2 rounded-full font-black shadow-inner border border-amber-400/20 text-xs w-full sm:w-auto text-center">
            🧭 خطوة {currentStep === 'character' ? '1' : currentStep === 'environment' ? '2' : '3'} من 3
          </div>
        </div>
      )}
    </div>
  );
}

export default App;