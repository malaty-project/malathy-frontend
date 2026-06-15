import { useState, useEffect } from 'react';
// 🌟 استيراد الأيقونات السحرية الموحدة لضمان لمسة تصميمية راقية تناسب لجنة المناقشة
import { Heart, BrainCircuit, Sparkles } from 'lucide-react';

const emotions = [
  { id: 'fear', name: 'مواجهة الخوف', title: 'Overcoming Fear', emoji: '🦁', desc: 'كيف نصبح شجعاناً وأقوياء عندما نشعر بالخوف من الأشياء الجديدة أو الظلام وكيف نتغلب عليه.', bg: 'from-amber-50 to-orange-100' },
  { id: 'sadness', name: 'رحلة السعادة', title: 'Journey to Joy', emoji: '☀️', desc: 'تحويل الحزن والضيق إلى طاقة أمل وابتسامة رائعة، ومشاركة الفرحة مع الأصدقاء والعائلة.', bg: 'from-yellow-50 to-amber-100' },
  { id: 'anger', name: 'الهدوء السحري', title: 'Magical Calm', emoji: '🌊', desc: 'التحكم في الغضب والتنفس بعمق للتعامل مع المواقف الصعبة بهدوء وذكاء كالأبطال الحقيقيين.', bg: 'from-cyan-50 to-teal-100' }
];

function CreateEmotion({ selectedId, onSelect, onGenerate }) {
  const [selectedEmo, setSelectedEmo] = useState(emotions[0]);

  useEffect(() => {
    const active = emotions.find(e => e.id === selectedId);
    if (active) setSelectedEmo(active);
  }, [selectedId]);

  const handleSelect = (emo) => {
    setSelectedEmo(emo);
    onSelect(emo.id);
  };

  return (
    <div className="w-full text-right flex flex-col justify-center font-['Cairo']" dir="rtl">
      
      {/* العناوين العلوية المعدلة بظلال احترافية مشعة */}
      <div className="text-center mb-3">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-1 drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] flex items-center justify-center gap-2">
          <Heart className="text-rose-400 w-7 h-7 animate-pulse" /> 
          ما هو التحدّي العاطفي اليوم؟ 
          <Heart className="text-rose-400 w-7 h-7 animate-pulse" />
        </h2>
        <p className="text-sm md:text-base text-yellow-200 font-bold drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)]">
          اختر القوة الخارقة النفسية التي تريد تعلمها في القصة
        </p>
      </div>

      {/* اللوحة البيج الموحدة والفاخرة */}
      <div className="bg-[#f7ebd3]/95 backdrop-blur-sm rounded-[28px] p-4 md:p-6 shadow-[0_20px_40px_rgba(0,0,0,0.6)] border-4 border-[#e2d2b5] text-gray-800 flex flex-col md:flex-row gap-5 items-stretch max-w-4xl mx-auto w-full">
        
        {/* كروت المشاعر الثلاثة بالتأثيرات المضيئة والحركية المتناسقة */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {emotions.map((emo) => (
            <div 
              key={emo.id}
              onClick={() => handleSelect(emo)}
              className={`cursor-pointer rounded-[22px] p-4 flex flex-col items-center justify-between border-4 bg-gradient-to-b ${emo.bg} transition-all duration-300 transform active:scale-98 ${
                selectedEmo.id === emo.id 
                  ? 'border-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.6)] scale-105 z-10' 
                  : 'border-white/80 shadow-md hover:border-amber-300 hover:-translate-y-2 hover:shadow-lg'
              }`}
            >
              <div className="text-6xl mb-2 drop-shadow-md transform hover:rotate-12 transition-transform duration-300">
                {emo.emoji}
              </div>
              <h3 className="text-lg font-black text-gray-800 mb-0.5 tracking-wide">
                {emo.name}
              </h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                {emo.title}
              </p>
            </div>
          ))}
        </div>

        {/* لوحة التفاصيل الجانبية والبومة الذكية بالخط الموحد */}
        <div className="w-full md:w-72 flex flex-col justify-between gap-3">
          
          {/* كرت الوصف الداخلي */}
          <div className="bg-white/90 rounded-[20px] p-4 shadow-inner border border-amber-100/60 flex-1 flex flex-col justify-center relative min-h-[160px]">
            <span className="absolute -top-3 right-4 bg-rose-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
              <BrainCircuit className="w-3 h-3" /> تحدي البطل العاطفي
            </span>
            <div className="text-3xl mb-1 text-center transform scale-110 drop-shadow-sm">
              {selectedEmo.emoji}
            </div>
            <h4 className="text-xl font-black text-slate-800 mb-1 text-center tracking-wide">
              {selectedEmo.name}
            </h4>
            <p className="text-gray-600 text-xs leading-relaxed text-center font-semibold px-1">
              {selectedEmo.desc}
            </p>
          </div>

          {/* نصائح البومة الذكية */}
          <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-xl p-2 border border-white/80 shadow-sm">
            <span className="text-3xl animate-bounce duration-1000">🦉</span>
            <div className="bg-white text-gray-700 text-[11px] p-2 rounded-lg rounded-tr-none shadow-inner flex-1 font-bold leading-relaxed">
              أنت رائع! مشاعر بطلنا هي سر قوته الخارقة في مواجهة الصعاب وتخطي الأزمات!
            </div>
          </div>
        </div>

      </div>

      {/* زر إطلاق وتوليد القصة السحرية المرتبط بالـ App.jsx مباشرة بتأثير الوميض والتوهج الفخم */}
      <div className="w-full flex justify-center mt-4">
        <button 
          onClick={onGenerate}
          className="px-16 py-3.5 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 hover:from-amber-500 hover:to-rose-600 text-white text-xl font-black rounded-full shadow-[0_0_25px_rgba(245,158,11,0.5)] transition-all transform hover:scale-105 active:scale-95 border-b-4 border-amber-700 tracking-wide flex items-center gap-2 group"
        >
          <span>صمّم قصتي السحرية الآن</span>
          <Sparkles className="w-5 h-5 transition-transform group-hover:animate-spin" />
        </button>
      </div>

    </div>
  );
}

export default CreateEmotion;