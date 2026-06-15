import { useState, useEffect } from 'react';
// 🌟 استيراد الأيقونات الاحترافية من مكتبة لوكيد لدعم الهوية البصرية الموحدة للمنصة
import { 
  BookOpen, 
  BarChart3, 
  Volume2, 
  Square, 
  TrendingDown, 
  TrendingUp, 
  ShieldCheck, 
  RotateCcw, 
  Lock, 
  Sparkles, 
  Brain, 
  Activity,
  Maximize2
} from 'lucide-react';

// ========================================================
// 📊 المكون المساعد: لوحة تحليلات مشاعر الطفل (ChildDashboard)
// ========================================================
function ChildDashboard() {
  const [weeklyData] = useState([
    { day: 'الأحد', fear: 80, joy: 40, confidence: 30 },
    { day: 'الإثنين', fear: 60, joy: 55, confidence: 50 },
    { day: 'الثلاثاء', fear: 50, joy: 60, confidence: 65 },
    { day: 'الأربعاء', fear: 30, joy: 75, confidence: 80 },
    { day: 'الخميس', fear: 20, joy: 90, confidence: 95 },
  ]);

  return (
    <div className="w-full space-y-6 font-['Cairo']" dir="rtl">
      {/* بطاقة الإحصائيات السريعة المدعومة بالأيقونات الإحصائية الديناميكية */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-rose-50 border border-rose-100 p-3 rounded-2xl text-center transition-all hover:shadow-sm">
          <TrendingDown className="w-5 h-5 text-rose-500 mx-auto mb-1" />
          <h5 className="text-[11px] font-black text-rose-700">معدل القلق والخوف</h5>
          <p className="text-xs md:text-sm font-black text-rose-600 mt-0.5">تناقص بنسبة 60%</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-2xl text-center transition-all hover:shadow-sm">
          <TrendingUp className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
          <h5 className="text-[11px] font-black text-emerald-700">مؤشر الفرح والبهجة</h5>
          <p className="text-xs md:text-sm font-black text-emerald-600 mt-0.5">ارتفع بنسبة 90%</p>
        </div>
        <div className="bg-cyan-50 border border-cyan-100 p-3 rounded-2xl text-center transition-all hover:shadow-sm">
          <ShieldCheck className="w-5 h-5 text-cyan-500 mx-auto mb-1" />
          <h5 className="text-[11px] font-black text-cyan-700">مستوى الثقة بالذات</h5>
          <p className="text-xs md:text-sm font-black text-cyan-600 mt-0.5">ممتاز (مستقر)</p>
        </div>
      </div>

      {/* المخطط البياني بـ Tailwind النقي */}
      <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 shadow-inner">
        <h4 className="text-xs font-black text-slate-700 mb-6 flex items-center gap-1.5">
          <BarChart3 className="w-4 h-4 text-indigo-500" />
          مخطط تتبع مشاعر طفلكم الزمني (الأسبوع الحالي)
        </h4>
        
        <div className="h-40 flex items-end justify-between gap-2 px-2 border-b border-gray-300 pb-2 relative">
          <div className="absolute inset-x-0 bottom-0 top-0 flex flex-col justify-between pointer-events-none opacity-20">
            <div className="w-full border-t border-gray-400"></div>
            <div className="w-full border-t border-gray-400"></div>
            <div className="w-full border-t border-gray-400"></div>
            <div className="w-full border-t border-gray-400"></div>
          </div>

          {weeklyData.slice().reverse().map((item, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end z-10 group">
              <div className="flex items-end gap-1 w-full justify-center max-w-[50px] h-full">
                <div 
                  className="w-2 md:w-3 bg-gradient-to-t from-rose-400 to-rose-500 rounded-t-full transition-all duration-1000 origin-bottom group-hover:brightness-105 shadow-sm"
                  style={{ height: `${item.fear}%` }}
                  title={`الخوف: ${item.fear}%`}
                ></div>
                <div 
                  className="w-2 md:w-3 bg-gradient-to-t from-emerald-400 to-emerald-500 rounded-t-full transition-all duration-1000 origin-bottom group-hover:brightness-105 shadow-sm"
                  style={{ height: `${item.joy}%` }}
                  title={`الفرح: ${item.joy}%`}
                ></div>
                <div 
                  className="w-2 md:w-3 bg-gradient-to-t from-cyan-400 to-cyan-500 rounded-t-full transition-all duration-1000 origin-bottom group-hover:brightness-105 shadow-sm"
                  style={{ height: `${item.confidence}%` }}
                  title={`الثقة: ${item.confidence}%`}
                ></div>
              </div>
              <span className="text-[10px] font-bold text-gray-500">{item.day}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-4 text-[10px] font-black">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <span className="text-gray-600">مشاعر القلق والخوف</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="text-gray-600">الفرح والبهجة</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span>
            <span className="text-gray-600">الشجاعة والثقة بالذات</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ========================================================
// 📖 المكون الرئيسي: واجهة عرض الكتاب والتحليل (StoryView)
// ========================================================
function StoryView({ story, onRestart }) {
  const [activeTab, setActiveTab] = useState('child');
  const [fontSize, setFontSize] = useState('text-xl');
  const [bookTheme, setBookTheme] = useState('bg-cream');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [storyPart, setStoryPart] = useState(1); 
  const [chosenOption, setChosenOption] = useState(null);

  const [showParentGate, setShowParentGate] = useState(false);
  const [mathProblem, setMathProblem] = useState({ num1: 4, num2: 3, answer: 12 });
  const [mathAnswer, setMathAnswer] = useState('');
  const [mathError, setMathError] = useState(false);

  const generateMathProblem = () => {
    const num1 = Math.floor(Math.random() * 8) + 2; 
    const num2 = Math.floor(Math.random() * 7) + 2; 
    setMathProblem({
      num1: num1,
      num2: num2,
      answer: num1 * num2
    });
  };

  const speakStory = () => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }

      let textToRead = story.title + ". ";
      if (storyPart === 1) {
        textToRead += story.content[0];
      } else {
        textToRead += (chosenOption === 'box' 
          ? "قرر الأرنب الشجاع بكل حماس أن يفتح الصندوق الغامض المضيء... " 
          : "قرر الأرنب الحكيم الاستماع لنصيحة البومة الطائرة... ") + story.content[1] + " " + story.content[2];
      }

      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = 'ar-SA'; 
      utterance.rate = 0.9;     

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const handleParentTabClick = () => {
    if (activeTab === 'parent') return;
    generateMathProblem(); 
    setShowParentGate(true);
  };

  const verifyParent = (e) => {
    e.preventDefault();
    if (parseInt(mathAnswer) === mathProblem.answer) {
      setActiveTab('parent');
      setShowParentGate(false);
      setMathError(false);
      setMathAnswer('');
    } else {
      setMathError(true);
    }
  };

  const handleChoice = (option) => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setChosenOption(option);
    setStoryPart(2);
  };

  const themeClasses = {
    'bg-cream': 'bg-[#fdf8ec] text-slate-800 border-amber-200/70',
    'bg-white': 'bg-white text-slate-800 border-slate-200/80',
    'bg-dark': 'bg-slate-900 text-cyan-100 border-slate-800'
  };

  const wrapperThemeClasses = {
    'bg-cream': 'bg-[#f7ebd3]/95 border-[#e2d2b5] text-gray-800',
    'bg-white': 'bg-slate-50/95 border-slate-200 text-gray-800',
    'bg-dark': 'bg-slate-950/95 border-slate-900 text-slate-100 shadow-[0_25px_50px_rgba(0,0,0,0.85)]'
  };

  return (
    <div className="w-full text-right flex flex-col justify-center max-w-5xl mx-auto animate-fade-in relative z-10 font-['Cairo']" dir="rtl">
      
      {/* ==================== أزرار التبديل العلوية المحدثة بالأيقونات ==================== */}
      <div className="flex justify-center mb-4 gap-4">
        <button 
          onClick={() => setActiveTab('child')}
          className={`px-6 py-2.5 rounded-full font-black text-sm transition-all shadow-md transform hover:scale-105 active:scale-95 flex items-center gap-2 ${
            activeTab === 'child' 
              ? 'bg-gradient-to-r from-cyan-400 to-blue-400 text-slate-900 shadow-cyan-400/30 scale-105 border-b-2 border-cyan-600' 
              : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>كتابي الرقمي السحري</span>
        </button>
        <button 
          onClick={handleParentTabClick}
          className={`px-6 py-2.5 rounded-full font-black text-sm transition-all shadow-md transform hover:scale-105 active:scale-95 flex items-center gap-2 ${
            activeTab === 'parent' 
              ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-rose-500/30 scale-105 border-b-2 border-rose-700' 
              : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>لوحة التوجيه والتحليل النفسي</span>
        </button>
      </div>

      {/* ==================== اللوحة الرئيسية الفخمة ==================== */}
      <div className={`backdrop-blur-md rounded-[32px] p-5 md:p-6 shadow-[0_25px_50px_rgba(0,0,0,0.6)] border-4 min-h-[480px] flex flex-col justify-between relative overflow-hidden transition-all duration-500 ${activeTab === 'child' ? wrapperThemeClasses[bookTheme] : wrapperThemeClasses['bg-cream']}`}>
        
        {/* أزرار الزاوية الجمالية */}
        <div className="absolute top-5 right-6 flex gap-1.5 z-30">
          <span className="w-3 h-3 bg-rose-400 rounded-full shadow-sm"></span>
          <span className="w-3 h-3 bg-amber-400 rounded-full shadow-sm"></span>
          <span className="w-3 h-3 bg-emerald-400 rounded-full shadow-sm"></span>
        </div>

        {activeTab === 'child' ? (
          /* ==================== واجهة الطفل (الكتاب التفاعلي) ==================== */
          <div className="flex-1 flex flex-col items-center justify-between pt-4 animate-fade-in">
            
            {/* شريط الأدوات العلوي المحدث بأزرار تحكم أيقونية */}
            <div className={`w-full flex flex-col sm:flex-row justify-between items-center p-2 rounded-xl border mb-3 text-xs mt-2 shadow-sm gap-2 transition-all ${bookTheme === 'bg-dark' ? 'bg-slate-900/60 border-slate-800' : 'bg-amber-100/60 border-amber-200/60'}`}>
              <div className="flex items-center gap-2">
                <span className={`font-black ${bookTheme === 'bg-dark' ? 'text-cyan-400' : 'text-amber-900'}`}>حجم الخط:</span>
                <button onClick={() => setFontSize('text-sm')} className={`px-2 py-0.5 rounded transition-all ${fontSize === 'text-sm' ? 'bg-amber-400 font-black text-slate-900 shadow-sm' : 'bg-white text-slate-800'}`}>صغير</button>
                <button onClick={() => setFontSize('text-base')} className={`px-2 py-0.5 rounded transition-all ${fontSize === 'text-base' ? 'bg-amber-400 font-black text-slate-900 shadow-sm' : 'bg-white text-slate-800'}`}>متوسط</button>
                <button onClick={() => setFontSize('text-lg')} className={`px-2 py-0.5 rounded transition-all ${fontSize === 'text-lg' ? 'bg-amber-400 font-black text-slate-900 shadow-sm' : 'bg-white text-slate-800'}`}>كبير ✨</button>
              </div>

              <button 
                onClick={speakStory}
                className={`px-4 py-1.5 rounded-full text-slate-900 font-black flex items-center gap-1.5 shadow-sm transition-all border border-amber-400/40 transform hover:scale-105 active:scale-95 group ${
                  isSpeaking ? 'bg-rose-400 animate-pulse' : 'bg-gradient-to-r from-amber-400 to-orange-400'
                }`}
              >
                {isSpeaking ? <Square className="w-3.5 h-3.5 text-slate-900" /> : <Volume2 className="w-3.5 h-3.5 text-slate-900 group-hover:scale-110 transition-transform" />}
                <span>{isSpeaking ? 'إيقاف الحكواتي' : 'استمع للحكاية بصوت سحري'}</span>
              </button>

              <div className="flex items-center gap-1.5 pl-1">
                <button onClick={() => setBookTheme('bg-cream')} className={`w-4 h-4 rounded-full bg-[#fdf8ec] border transition-all ${bookTheme === 'bg-cream' ? 'ring-2 ring-amber-500 scale-110' : 'border-amber-300'}`}></button>
                <button onClick={() => setBookTheme('bg-white')} className={`w-4 h-4 rounded-full bg-white border transition-all ${bookTheme === 'bg-white' ? 'ring-2 ring-cyan-500 scale-110' : 'border-gray-300'}`}></button>
                <button onClick={() => setBookTheme('bg-dark')} className={`w-4 h-4 rounded-full bg-slate-900 border transition-all ${bookTheme === 'bg-dark' ? 'ring-2 ring-cyan-400 scale-110' : 'border-slate-900'}`}></button>
              </div>
            </div>

            {/* محتوى الكتاب السحري */}
            <div className="w-full text-center flex-1 flex flex-col items-center justify-center">
              <h3 className={`text-xl md:text-2xl font-black mb-3 drop-shadow-sm flex items-center gap-2 ${bookTheme === 'bg-dark' ? 'text-cyan-300' : 'text-amber-950'}`}>
                <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
                <span>{story.title} {storyPart === 2 && ' (النهاية السعيدة)'}</span>
                <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
              </h3>
              
              <div className={`w-full max-w-3xl rounded-[24px] p-5 md:p-6 shadow-sm border font-bold text-justify md:text-center tracking-wide leading-loose min-h-[160px] max-h-[220px] overflow-y-auto transition-all duration-500 custom-scrollbar relative ${themeClasses[bookTheme]} ${fontSize}`}>
                {storyPart === 1 ? (
                  <p className="animate-fade-in">{story.content[0]}</p>
                ) : (
                  <div className="space-y-3 animate-fade-in">
                    <p className={`text-xs font-black flex items-center justify-center gap-1.5 ${bookTheme === 'bg-dark' ? 'text-cyan-400' : 'text-amber-600'}`}>
                      <Activity className="w-3.5 h-3.5" />
                      <span>{chosenOption === 'box' ? 'خيار طفلكم الحركي: فتح الصندوق الغامض واكتشاف ما بداخله بقوة.' : 'خيار طفلكم الاستشاري: طلب التوجيه من البومة الحكيمة والتصرف بوعي.'}</span>
                    </p>
                    <p>{story.content[1]}</p>
                    <p>{story.content[2]}</p>
                  </div>
                )}
              </div>

              {/* نظام المسارات التفاعلية */}
              {storyPart === 1 && (
                <div className={`w-full max-w-2xl mt-4 p-3 rounded-2xl border text-center transition-all ${bookTheme === 'bg-dark' ? 'bg-slate-900/80 border-slate-800' : 'bg-amber-50/80 border-amber-200/70'}`}>
                  <h4 className={`text-xs font-black mb-2 flex items-center justify-center gap-1.5 ${bookTheme === 'bg-dark' ? 'text-slate-300' : 'text-amber-900'}`}>
                    <Maximize2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                    <span>حان دورك يا بطل! ماذا يفعل صديقنا الآن لمواجهة هذا التحدي؟</span>
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => handleChoice('box')}
                      className="p-2.5 bg-gradient-to-br from-amber-400 to-orange-400 rounded-xl font-black text-xs text-slate-900 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>📦 فتح الصندوق الغامض</span>
                    </button>
                    <button 
                      onClick={() => handleChoice('owl')}
                      className="p-2.5 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-xl font-black text-xs text-slate-900 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>🦉 استشارة البومة الحكيمة</span>
                    </button>
                  </div>
                </div>
              )}

              {/* زر إعادة اختيار المسار */}
              {storyPart === 2 && (
                <button 
                  onClick={() => { setStoryPart(1); setChosenOption(null); if ('speechSynthesis' in window) window.speechSynthesis.cancel(); setIsSpeaking(false); }}
                  className={`mt-3 text-xs font-black underline transition-all flex items-center gap-1 mx-auto ${bookTheme === 'bg-dark' ? 'text-cyan-400 hover:text-cyan-300' : 'text-amber-800 hover:text-amber-950'}`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>تجربة مسار تفاعلي آخر للقصة</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          /* ==================== واجهة الأهل (التحليل النفسي المطور) ==================== */
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 items-start pt-6 overflow-y-auto max-h-[420px] custom-scrollbar animate-fade-in">
            
            <div className="bg-white/95 rounded-[24px] p-4 shadow-md border border-amber-100 flex flex-col justify-between h-auto">
              <ChildDashboard />
            </div>

            <div className="space-y-3 flex flex-col justify-between h-auto">
              <div className="bg-white/95 rounded-[24px] p-4 shadow-md border border-amber-100 h-auto">
                <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-[9px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1 w-max">
                  <Brain className="w-3 h-3" /> القراءة النفسية والرمزية لملاذي
                </span>
                <h4 className="text-sm font-black text-slate-800 mt-2 mb-1">كيف يرى طفلكم العالم اليوم؟</h4>
                <p className="text-gray-600 text-xs leading-relaxed font-bold">{story.analysis}</p>
                {chosenOption && (
                  <p className="text-[11px] text-cyan-700 bg-cyan-50 p-2 rounded-xl border border-cyan-100 font-black mt-2">
                    🎯 تحليل خيار الطفل الأخير: توجه طفلكم إلى اختيار {chosenOption === 'box' ? 'المواجهة الحركية والاستكشاف المباشر' : 'طلب التوجيه والحكمة من الكبار'} يعكس سلوكاً {chosenOption === 'box' ? 'شجاعاً ومغامراً يحتاج للاحتواء والترشيد.' : 'تحليلياً واعياً يميل إلى التريث والأمان.'}
                  </p>
                )}
              </div>

              <div className="bg-white/95 rounded-[24px] p-4 shadow-md border border-amber-100 h-auto">
                <span className="bg-gradient-to-r from-rose-500 to-orange-500 text-white text-[9px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1 w-max">
                  <ShieldCheck className="w-3 h-3" /> أدوات الدعم والإرشاد المبكر
                </span>
                <h4 className="text-sm font-black text-slate-800 mt-2 mb-1">خطوات موصى بها من خبراء المنصة:</h4>
                <p className="text-gray-600 text-xs leading-relaxed font-bold">{story.advice}</p>
              </div>
            </div>
          </div>
        )}

        {/* ==================== شريط التحكم السفلي ==================== */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-4 pt-3 border-t border-[#e2d2b5]/60 gap-3">
          <button 
            onClick={onRestart}
            className={`w-full sm:w-auto px-6 py-2 font-black text-xs rounded-full shadow-md transition-all transform hover:scale-105 active:scale-95 border-b-2 flex items-center justify-center gap-1.5 ${
              bookTheme === 'bg-dark' && activeTab === 'child'
                ? 'bg-slate-800 hover:bg-slate-700 text-white border-slate-900'
                : 'bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 text-white border-slate-900'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>تأليف حكاية سحرية جديدة</span>
          </button>
          
          <div className="flex items-center gap-1.5 bg-white/60 backdrop-blur-sm rounded-xl p-1.5 border border-white/80 shadow-sm w-full sm:w-auto justify-center">
            <span className="text-xl animate-bounce">🦉</span>
            <span className="text-slate-800 text-[11px] font-black px-1 text-center">
              {activeTab === 'child' ? 'أنت رائع ومبدع جداً اليوم يا بطل!' : 'منصة مَلاذي: شريككم الذكي في رعاية خيال أطفالكم.'}
            </span>
          </div>
        </div>

      </div>

      {/* ==================== النافذة المنبثقة: بوابة الأهل الأمنية ==================== */}
      {showParentGate && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white p-5 rounded-[24px] max-w-sm w-full text-center border-4 border-amber-400 shadow-2xl mx-4" dir="rtl">
            <Lock className="w-8 h-8 text-amber-500 mx-auto mb-2" />
            <h3 className="text-lg font-black text-slate-800 mb-1">منطقة خاصة بأولياء الأمور</h3>
            <p className="text-gray-500 text-xs mb-3 font-bold">يرجى حل المسألة للتأكد من أنك لست طفلاً ذكياً من العباقرة الصغار:</p>
            
            <form onSubmit={verifyParent} className="space-y-3">
              <div className="text-base font-black text-amber-900 bg-amber-50 py-1.5 rounded-xl border border-amber-200">
                كم ناتج: {mathProblem.num1} × {mathProblem.num2} = ؟
              </div>
              <input 
                type="number" 
                value={mathAnswer}
                onChange={(e) => setMathAnswer(e.target.value)}
                placeholder="اكتب الإجابة هنا..."
                className="w-full px-4 py-2 text-center border-2 border-gray-200 rounded-xl font-bold focus:outline-none focus:border-amber-400 text-slate-900"
                required
              />
              {mathError && <p className="text-rose-500 text-xs font-black animate-bounce">إجابة خاطئة، حاول مجدداً يا ذكي! 😉</p>}
              
              <div className="flex gap-2 pt-1">
                <button type="submit" className="flex-1 py-2 bg-emerald-500 text-white font-black text-xs rounded-xl shadow-md hover:bg-emerald-600 transition-all">تأكيد الدخول</button>
                <button type="button" onClick={() => setShowParentGate(false)} className="flex-1 py-2 bg-gray-200 text-gray-700 font-black text-xs rounded-xl hover:bg-gray-300 transition-all">إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default StoryView;