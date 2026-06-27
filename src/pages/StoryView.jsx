import { useState } from 'react';
import { Star, Sparkles, Volume2, Music, CheckCircle, RotateCcw, ShieldAlert, BookMarked, Sun, Moon, ArrowLeft, BarChart3, GraduationCap, Heart, Calendar } from 'lucide-react';

function StoryView({ story, currentChild, onAddStars, onRestart, onSaveStory, savedStories }) {
  const [fontSize, setFontSize] = useState('medium');
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [missionCompleted, setMissionCompleted] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // التحكم في عرض صفحة الأهل والتبويب النشط بداخلها
  const [showParentsPanel, setShowParentsPanel] = useState(false);
  const [activeParentTab, setActiveParentTab] = useState('analysis'); 

  const getFontSizeClass = () => {
    if (fontSize === 'small') return 'text-sm md:text-base';
    if (fontSize === 'large') return 'text-xl md:text-2xl';
    return 'text-base md:text-lg';
  };

  const getBehavioralMission = () => {
    if (currentChild.challenge.includes('الخوف')) {
      return {
        text: "اذهب الآن واحضن والدتك أو والدك بقوة، وقبّل يديهما وقُل لهما بصوت واثق: 'أنا بطل شجاع ولا أخاف من الظلام!'",
        reward: 15
      };
    }
    if (currentChild.challenge.includes('العناد')) {
      return {
        text: "ابحث عن لعبة من ألعابك الجميلة واذهب وشاركها مع أخيك أو صديقك بابتسامة، لتثبت للبومة الحكيمة أنك قائد كريم!",
        reward: 15
      };
    }
    return {
      text: "اذهب واصنع معروفاً جميلاً في المنزل الآن، ثم عُد واحتفل معنا بشجاعتك الحكيمة!",
      reward: 15
    };
  };

  const mission = getBehavioralMission();

  const handleCompleteMission = () => {
    if (!missionCompleted) {
      onAddStars(mission.reward); 
      setMissionCompleted(true);
    }
  };

  const handleSaveClick = () => {
    if (!isSaved) {
      onSaveStory(story);
      setIsSaved(true);
    }
  };

  // ==================== 🕵️‍♂️ واجهة التحكم والإرشاد الفاخرة للأهل 🕵️‍♂️ ====================
  if (showParentsPanel) {
    return (
      <div className="w-full max-w-5xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white rounded-[32px] border border-white/10 p-6 md:p-8 shadow-2xl animate-fade-in" dir="rtl">
        
        {/* هيدر صفحة الأهل الفخم */}
        <div className="flex flex-wrap justify-between items-center border-b border-white/5 pb-5 mb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center text-xl shadow-[0_0_20px_rgba(245,158,11,0.2)]">
              🕵️‍♂️
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-black bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-transparent">غرفة الإرشاد النفسي والتحكم الذكي للوالدين</h2>
              <p className="text-[10px] text-gray-400 font-bold mt-0.5">مساحة خاصة لمتابعة البناء السلوكي والتوجيه الموجه للمستكشف {currentChild.name}</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowParentsPanel(false)}
            className="px-5 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-black flex items-center gap-1.5 border border-white/10 transition-all shadow-md text-amber-300"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>العودة للكتاب السحري ➔</span>
          </button>
        </div>

        {/* 📊 بورد المؤشرات البيانية السريعة (KPI Cards) - لتبدو كمنصة ذكية متكاملة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-3.5">
            <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-xl"><BarChart3 className="w-5 h-5" /></div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold">مستوى الشجاعة السلوكية</p>
              <h4 className="text-base font-black text-white mt-0.5">{currentChild.stars > 15 ? 'متقدم جداً 🚀' : 'قيد البناء والنمو'}</h4>
            </div>
          </div>
          <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-3.5">
            <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl"><GraduationCap className="w-5 h-5" /></div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold">التحدي النشط المعالج</p>
              <h4 className="text-xs font-black text-cyan-300 mt-1 truncate max-w-[140px]">{currentChild.challenge}</h4>
            </div>
          </div>
          <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-3.5">
            <div className="p-2.5 bg-rose-500/10 text-rose-400 rounded-xl"><Heart className="w-5 h-5" /></div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold">إجمالي النجوم المكتسبة</p>
              <h4 className="text-base font-black text-rose-400 mt-0.5">⭐ {currentChild.stars} نجمة</h4>
            </div>
          </div>
          <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-3.5">
            <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl"><Calendar className="w-5 h-5" /></div>
            <div>
              <p className="text-[10px] text-gray-400 font-bold">جلسة الدعم السلوكي</p>
              <h4 className="text-base font-black text-white mt-0.5">اليوم نشطة الجلسة</h4>
            </div>
          </div>
        </div>

        {/* 📑 نظام التبويبات الفخم لإدارة وعرض التوجيهات المرتبة */}
        <div className="flex border-b border-white/5 mb-6 gap-2 overflow-x-auto">
          <button 
            onClick={() => setActiveParentTab('analysis')}
            className={`px-4 py-2.5 text-xs font-black rounded-t-xl transition-all border-b-2 ${activeParentTab === 'analysis' ? 'bg-white/5 border-amber-400 text-amber-300' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            🧠 التحليل السلوكي للقصة
          </button>
          <button 
            onClick={() => setActiveParentTab('advice')}
            className={`px-4 py-2.5 text-xs font-black rounded-t-xl transition-all border-b-2 ${activeParentTab === 'advice' ? 'bg-white/5 border-cyan-400 text-cyan-300' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            💡 نصائح خبراء التربية
          </button>
          <button 
            onClick={() => setActiveParentTab('library')}
            className={`px-4 py-2.5 text-xs font-black rounded-t-xl transition-all border-b-2 ${activeParentTab === 'library' ? 'bg-white/5 border-rose-400 text-rose-300' : 'border-transparent text-gray-400 hover:text-white'}`}
          >
            📚 مكتبة الحكايات المحفوظة ({savedStories.length})
          </button>
        </div>

        {/* 🌌 محتوى التبويبات الفاخر والديناميكي */}
        <div className="min-h-[220px]">
          
          {activeParentTab === 'analysis' && (
            <div className="p-6 bg-black/30 rounded-2xl border border-white/5 space-y-3 animate-fade-in">
              <div className="flex items-center gap-2 text-amber-400">
                <ShieldAlert className="w-5 h-5" />
                <h3 className="text-sm font-black">ما وراء الرموز والبيئة المختارة اليوم:</h3>
              </div>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-medium indent-4 text-justify">
                {story.analysis}
              </p>
            </div>
          )}

          {activeParentTab === 'advice' && (
            <div className="p-6 bg-gradient-to-r from-amber-500/5 to-transparent rounded-2xl border border-amber-500/10 space-y-3 animate-fade-in">
              <div className="flex items-center gap-2 text-cyan-400">
                <span>💡</span>
                <h3 className="text-sm font-black">خطتك العلاجية المقترحة داخل وخارج المنزل:</h3>
              </div>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-medium indent-4 text-justify">
                {story.advice}
              </p>
            </div>
          )}

          {activeParentTab === 'library' && (
            <div className="p-6 bg-black/30 rounded-2xl border border-white/5 space-y-4 animate-fade-in">
              <div className="flex items-center gap-2 text-rose-400">
                <BookMarked className="w-5 h-5" />
                <h3 className="text-sm font-black">الحكايات المحفوظة التي نالت إعجاب عائلتكم</h3>
              </div>
              
              {savedStories.length === 0 ? (
                <div className="text-center py-8 space-y-2">
                  <p className="text-3xl">📖</p>
                  <p className="text-xs text-gray-500 font-bold">لم تقم بحفظ أي قصة بعد في جلسة اليوم. اضغط على زر "حفظ الحكاية بمكتبتي" لتظهر هنا فوراً.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {savedStories.map((s, index) => (
                    <div key={index} className="p-4 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center hover:border-rose-500/30 transition-all group">
                      <div className="flex items-center gap-2.5 truncate">
                        <span className="text-lg">📜</span>
                        <span className="text-xs font-bold text-white truncate max-w-[180px] md:max-w-[240px]">{s.title}</span>
                      </div>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-md font-black shrink-0">جاهزة للقراءة 📂</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    );
  }

  // ==================== 📖 واجهة عرض القصة الرئيسية للبطل الحالي ====================
  return (
    <div 
      className={`w-full max-w-4xl rounded-[32px] border-4 p-6 md:p-8 shadow-2xl relative transition-all duration-500 ${
        isDarkMode 
          ? 'bg-slate-950 text-white border-slate-800' 
          : 'bg-[#f4ebd0] text-slate-900 border-amber-800/20'
      }`} 
      dir="rtl"
    >
      
      {/* البار العلوي - الاسم الفخم المحدث والعداد الديناميكي والتحكم بالمود */}
      <div className={`flex flex-wrap justify-between items-center gap-4 border-b-2 pb-4 mb-6 ${isDarkMode ? 'border-white/5' : 'border-amber-800/10'}`}>
        
        {/* المسمى الفخم اللامع الشامل للوجو التاج */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">👑</span>
          <span className={`text-xl md:text-2xl font-black bg-gradient-to-l bg-clip-text text-transparent ${isDarkMode ? 'from-amber-200 to-orange-400' : 'from-amber-800 to-orange-700'}`}>
            مَلاذي | الواحة السحرية
          </span>
        </div>

        {/* أزرار ميزات النمط وغرفة الأهل المحدثة */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2.5 rounded-xl border transition-all ${isDarkMode ? 'bg-white/5 border-white/10 text-yellow-400' : 'bg-white text-slate-800 border-amber-800/10'}`}
            title={isDarkMode ? "الوضع المضيء" : "الوضع المظلم للقراءة الليلية"}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button 
            onClick={() => setShowParentsPanel(true)}
            className="px-4 py-2.5 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white rounded-xl text-xs font-black shadow-lg hover:opacity-95 transition-all flex items-center gap-1.5"
          >
            <span>🕵️‍♂️ غرفة التحكم والإرشاد للأهل</span>
          </button>
        </div>
      </div>

      {/* لوحة تحكم القراءة للأطفال والتحكم بالنص وحفظ القصة */}
      <div className={`flex flex-wrap justify-between items-center gap-3 p-3 rounded-2xl border mb-6 ${isDarkMode ? 'bg-white/5 border-white/5' : 'bg-white/60 border-amber-800/10'}`}>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-black ${isDarkMode ? 'text-amber-200' : 'text-amber-900'}`}>حجم الحروف:</span>
          <button onClick={() => setFontSize('small')} className={`px-2.5 py-1 text-xs rounded-lg font-bold transition-all ${fontSize === 'small' ? 'bg-amber-800 text-white' : 'bg-amber-100 hover:bg-amber-200 text-slate-800'}`}>صغير</button>
          <button onClick={() => setFontSize('medium')} className={`px-2.5 py-1 text-xs rounded-lg font-bold transition-all ${fontSize === 'medium' ? 'bg-amber-800 text-white' : 'bg-amber-100 hover:bg-amber-200 text-slate-800'}`}>متوسط</button>
          <button onClick={() => setFontSize('large')} className={`px-2.5 py-1 text-xs rounded-lg font-bold transition-all ${fontSize === 'large' ? 'bg-amber-800 text-white' : 'bg-amber-100 hover:bg-amber-200 text-slate-800'}`}>ضخم 📜</button>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={handleSaveClick}
            className={`px-3 py-1.5 text-xs rounded-xl font-bold flex items-center gap-1.5 border transition-all ${isSaved ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white text-slate-800 border-gray-300 hover:bg-gray-50'}`}
          >
            <BookMarked className="w-3.5 h-3.5" />
            <span>{isSaved ? 'تم حفظ القصة ✓' : 'حفظ الحكاية بمكتبتي'}</span>
          </button>

          <button 
            onClick={() => setIsPlayingSound(!isPlayingSound)} 
            className="px-3 py-1.5 text-xs rounded-xl font-bold flex items-center gap-1 bg-amber-800 text-white hover:bg-amber-900 transition-all"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{isPlayingSound ? 'إيقاف' : 'استمع للحكاية'}</span>
          </button>
        </div>
      </div>

      {/* متن القصة كاملة دفعة واحدة بانسياق مريح ومميز */}
      <div className={`p-6 md:p-8 rounded-2xl border shadow-sm space-y-6 text-right relative overflow-hidden ${isDarkMode ? 'bg-slate-900 border-white/5' : 'bg-white/90 border-amber-800/10'}`}>
        <h2 className={`text-xl md:text-2xl font-black flex items-center gap-2 mb-4 justify-center ${isDarkMode ? 'text-amber-300' : 'text-amber-900'}`}>
          <Sparkles className="w-5 h-5 text-amber-500 fill-current" />
          <span>{story.title}</span>
          <Sparkles className="w-5 h-5 text-amber-500 fill-current" />
        </h2>

        <div className={`${getFontSizeClass()} leading-[1.8] font-medium space-y-4 ${isDarkMode ? 'text-gray-200' : 'text-slate-800'}`}>
          {story.content.map((paragraph, index) => (
            <p key={index} className="indent-4 text-justify">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* مهمة البطل السحرية التفاعلية مع رصيد النجوم الديناميكي المحدث في الأعلى */}
      <div className="mt-8 border-t-2 border-dashed border-amber-800/20 pt-6">
        <div className="bg-gradient-to-r from-amber-900 to-amber-950 text-white p-5 md:p-6 rounded-2xl border border-amber-700/30 shadow-xl text-center">
          
          <div className="inline-flex items-center gap-1.5 bg-amber-400/20 border border-amber-400/30 text-amber-300 px-3 py-1 rounded-full text-xs font-black mb-3">
            <span>🏆</span>
            <span>مهمة البطل السلوكية اليوم لتعزيز الرصيد ديناميكياً (+15 نجمة شرف)</span>
          </div>

          <p className="text-sm md:text-base font-bold text-amber-100 leading-relaxed max-w-2xl mx-auto mb-4">
            "{mission.text}"
          </p>

          <button 
            onClick={handleCompleteMission}
            disabled={missionCompleted}
            className={`px-6 py-3 rounded-xl font-black text-xs transition-all shadow-md flex items-center gap-2 mx-auto ${
              missionCompleted 
                ? 'bg-emerald-600 text-white cursor-not-allowed' 
                : 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 hover:scale-105 transform'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>{missionCompleted ? `تم تحديث رصيد البطل ${currentChild.name} بنجاح! 🎉` : 'لقد قمت بالمهمة بنجاح! 🎉'}</span>
          </button>
        </div>
      </div>

      {/* فوتير التحكم السفلي المريح */}
      <div className="mt-6 flex flex-wrap justify-between items-center gap-4 text-[11px] font-bold border-t border-white/5 pt-4">
        <div className={isDarkMode ? 'text-gray-400' : 'text-amber-900/60'}>
          <span>المستكشف النشط الحالي: <strong className="text-amber-400">{currentChild.name}</strong> • رصيده الحالي: 🪙 {currentChild.stars} نجمة</span>
        </div>
        
        <button 
          onClick={onRestart}
          className="px-4 py-2 bg-amber-950 text-white rounded-xl hover:bg-amber-900 transition-all flex items-center gap-1.5 shadow"
        >
          <RotateCcw className="w-3 h-3" />
          <span>علاج سلوك جديد لبطلك ➔</span>
        </button>
      </div>

    </div>
  );
}

export default StoryView;