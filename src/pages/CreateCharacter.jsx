import { useState, useEffect } from 'react';
// 🌟 استيراد الأيقونات السحرية الموحدة من المكتبة الجديدة لضمان مظهر احترافي
import { Sparkles, Wand2, ArrowLeftRight, HelpCircle } from 'lucide-react';

const characters = [
  { id: 'rabbit', name: 'الأرنب اللطيف', title: 'Gentle Rabbit', emoji: '🐰', desc: 'صغير ذكي، يحب المغامرة واكتشاف أسرار الغابة العجيبة ومساعدة الأصدقاء من حوله وبث البهجة.', bg: 'from-emerald-50 to-teal-100' },
  { id: 'astronaut', name: 'رائد الفضاء', title: 'Space Astronaut', emoji: '👨‍🚀', desc: 'شجاع، يكتشف النجوم والكواكب البعيدة ويحب الطيران في الفضاء الخارجي وحل الألغاز الكونية.', bg: 'from-blue-50 to-indigo-100' },
  { id: 'hero', name: 'الطفل البطل', title: 'Child Hero', emoji: '🧒', desc: 'قوي، طيب القلب، ومستعد دائماً لمواجهة التحديات ومساعدة المحتاجين ونشر الخير في العالم.', bg: 'from-rose-50 to-red-100' }
];

function CreateCharacter({ selectedId, onSelect, onNext }) {
  const [selectedChar, setSelectedChar] = useState(characters[0]);

  useEffect(() => {
    const active = characters.find(c => c.id === selectedId);
    if (active) setSelectedChar(active);
  }, [selectedId]);

  const handleSelect = (char) => {
    setSelectedChar(char);
    onSelect(char.id);
  };

  return (
    <div className="w-full text-right flex flex-col justify-center font-['Cairo']" dir="rtl">
      
      {/* العناوين السحرية مع زيادة حدة الظلال المقاومة لإضاءة الخلفية */}
      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-1 drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] flex items-center justify-center gap-2">
          <Sparkles className="text-yellow-300 w-7 h-7 animate-pulse" /> 
          ابدأ مغامرتك السُّحريّة 
          <Sparkles className="text-yellow-300 w-7 h-7 animate-pulse" />
        </h2>
        <p className="text-sm md:text-base text-cyan-200 font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          اختر بطلك المفضل لتبدأ الحكاية الشيقة والمثيرة
        </p>
      </div>

      {/* اللوحة البيج الاحترافية */}
      <div className="bg-[#f7ebd3]/95 backdrop-blur-sm rounded-[28px] p-4 md:p-6 shadow-[0_20px_40px_rgba(0,0,0,0.6)] border-4 border-[#e2d2b5] text-gray-800 flex flex-col md:flex-row gap-5 items-stretch max-w-4xl mx-auto w-full">
        
        {/* القسم الأيمن: كروت الأبطال المحدثة بالتأثير التفاعلي الجديد */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {characters.map((char) => (
            <div
              key={char.id}
              onClick={() => handleSelect(char)}
              className={`cursor-pointer rounded-[24px] p-4 transition-all duration-300 transform hover:-translate-y-2 active:scale-98 flex flex-col justify-between items-center text-center border-4 bg-gradient-to-b ${char.bg} ${
                selectedChar.id === char.id
                  ? 'border-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.6)] scale-105 z-10'
                  : 'border-white/80 shadow-md hover:border-amber-300 hover:shadow-lg'
              }`}
            >
              <div className="text-6xl mb-2 drop-shadow-md transform hover:rotate-12 transition-transform duration-300">
                {char.emoji}
              </div>
              <h3 className="text-lg font-black text-gray-800 mb-0.5 tracking-wide">
                {char.name}
              </h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                {char.title}
              </p>
            </div>
          ))}
        </div>

        {/* القسم الأيسر: لوحة التفاصيل + البومة */}
        <div className="w-full md:w-72 flex flex-col justify-between gap-3">
          
          {/* كرت الوصف الداخلي المطور بالكامل بالخط الجديد */}
          <div className="bg-white/90 rounded-[20px] p-4 shadow-inner border border-amber-100/60 flex-1 flex flex-col justify-center relative min-h-[160px]">
            <span className="absolute -top-3 right-4 bg-amber-400 text-slate-900 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
              <Wand2 className="w-3 h-3" /> اختر بطلك السحري
            </span>
            <div className="text-3xl mb-1 text-center transform scale-110 drop-shadow-sm">
              {selectedChar.emoji}
            </div>
            <h4 className="text-xl font-black text-gray-800 mb-1 text-center tracking-wide">
              {selectedChar.name}
            </h4>
            <p className="text-gray-600 text-xs leading-relaxed text-center font-semibold px-1">
              {selectedChar.desc}
            </p>
          </div>

          {/* البومة الذكية مع تحسين شكل وحجم مربع الحوار خطياً وبصرياً */}
          <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-xl p-2 border border-white/80 shadow-sm">
            <span className="text-3xl animate-bounce duration-1000">🦉</span>
            <div className="bg-white text-gray-700 text-[11px] p-2 rounded-lg rounded-tr-none shadow-inner flex-1 font-bold leading-relaxed">
              أهلاً بك يا بطل! اضغط على بطل قصتك المفضّل لنتعرف عليه!
            </div>
          </div>

        </div>

      </div>

      {/* زر الحفظ المضيء المطور بأيقونة التنقل التفاعلية */}
      <div className="w-full flex justify-center mt-4">
        <button
          onClick={onNext}
          className="px-12 py-3 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-500 hover:to-emerald-500 text-white text-xl font-black rounded-full shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all transform hover:scale-105 active:scale-95 border-b-4 border-cyan-600 tracking-wide flex items-center gap-2 group"
        >
          <span>حفظ واختيار البيئة</span>
          <ArrowLeftRight className="w-5 h-5 transition-transform group-hover:rotate-180 duration-500" />
        </button>
      </div>

    </div>
  );
}

export default CreateCharacter;