import { useState, useEffect } from 'react';
// 🌟 استيراد الأيقونات الاحترافية من مكتبة لوكيد لتوحيد الهوية البصرية للموقع
import { MapPin, Compass, ArrowLeftRight } from 'lucide-react';

const environments = [
  { id: 'forest', name: 'الغابة السرية', title: 'Secret Forest', emoji: '🌳', desc: 'أشجار عملاقة تتكلم، مسارات مضيئة، ومخلوقات سحرية لطيفة تحرس أسرار الطبيعة العجيبة.', bg: 'from-emerald-50 to-green-100' },
  { id: 'space', name: 'الفضاء الخارجي', title: 'Outer Space', emoji: '🌌', desc: 'كواكب ملونة تدور، ونجوم تلمع في الظلام، مع مركبات فضائية ومغامرات بين المجرات البعيدة.', bg: 'from-blue-50 to-indigo-100' },
  { id: 'sea', name: 'أعماق البحار', title: 'Deep Sea', emoji: '🧜‍♀️', desc: 'مدن مرجانية مفقودة تحت الماء، أسماك مضيئة تسبح، وكنوز غامضة تنتظر من يكتشفها.', bg: 'from-cyan-50 to-blue-100' }
];

function CreateEnvironment({ selectedId, onSelect, onNext }) {
  const [selectedEnv, setSelectedEnv] = useState(environments[0]);

  useEffect(() => {
    const active = environments.find(e => e.id === selectedId);
    if (active) setSelectedEnv(active);
  }, [selectedId]);

  const handleSelect = (env) => {
    setSelectedEnv(env);
    onSelect(env.id);
  };

  return (
    <div className="w-full text-right flex flex-col justify-center font-['Cairo']" dir="rtl">
      
      {/* العناوين بظلال قوية وواضحة جداً ومقاومة للخلفية المائية */}
      <div className="text-center mb-3">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-1 drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] flex items-center justify-center gap-2">
          <MapPin className="text-yellow-300 w-7 h-7 animate-bounce" /> 
          أين ستدور أحداث مغامرتك؟ 
          <MapPin className="text-yellow-300 w-7 h-7 animate-bounce" />
        </h2>
        <p className="text-sm md:text-base text-cyan-200 font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          اختر المكان السحري لقصتك اليوم
        </p>
      </div>

      {/* اللوحة البيج الاحترافية الموحدة */}
      <div className="bg-[#f7ebd3]/95 backdrop-blur-sm rounded-[28px] p-4 md:p-6 shadow-[0_20px_40px_rgba(0,0,0,0.6)] border-4 border-[#e2d2b5] text-gray-800 flex flex-col md:flex-row gap-5 items-stretch max-w-4xl mx-auto w-full">
        
        {/* الكروت الثلاثة بالتأثيرات المضيئة والحركية النظيفة */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {environments.map((env) => (
            <div 
              key={env.id}
              onClick={() => handleSelect(env)}
              className={`cursor-pointer rounded-[22px] p-4 flex flex-col items-center justify-between border-4 bg-gradient-to-b ${env.bg} transition-all duration-300 transform active:scale-98 ${
                selectedEnv.id === env.id 
                  ? 'border-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.6)] scale-105 z-10' 
                  : 'border-white/80 shadow-md hover:border-amber-300 hover:-translate-y-2 hover:shadow-lg'
              }`}
            >
              <div className="text-6xl mb-2 drop-shadow-md transform hover:scale-110 transition-transform duration-300">
                {env.emoji}
              </div>
              <h3 className="text-lg font-black text-gray-800 mb-0.5 tracking-wide">
                {env.name}
              </h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                {env.title}
              </p>
            </div>
          ))}
        </div>

        {/* لوحة التفاصيل الجانبية والبومة */}
        <div className="w-full md:w-72 flex flex-col justify-between gap-3">
          
          {/* كرت الوصف الداخلي */}
          <div className="bg-white/90 rounded-[20px] p-4 shadow-inner border border-amber-100/60 flex-1 flex flex-col justify-center relative min-h-[160px]">
            <span className="absolute -top-3 right-4 bg-emerald-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
              <Compass className="w-3 h-3 animate-spin" style={{ animationDuration: '6s' }} /> بيئة القصة
            </span>
            <div className="text-3xl mb-1 text-center transform scale-110 drop-shadow-sm">
              {selectedEnv.emoji}
            </div>
            <h4 className="text-xl font-black text-gray-800 mb-1 text-center tracking-wide">
              {selectedEnv.name}
            </h4>
            <p className="text-gray-600 text-xs leading-relaxed text-center font-semibold px-1">
              {selectedEnv.desc}
            </p>
          </div>

          {/* نصائح البومة الذكية */}
          <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-xl p-2 border border-white/80 shadow-sm">
            <span className="text-3xl animate-bounce duration-1000">🦉</span>
            <div className="bg-white text-gray-700 text-[11px] p-2 rounded-lg rounded-tr-none shadow-inner flex-1 font-bold leading-relaxed">
              المكان يغير مجرى القصة! اختر مكاناً تحبه لتستكشفه وتبدأ المغامرة فيه!
            </div>
          </div>
        </div>

      </div>

      {/* زر الحفظ والانتقال المطور بالكامل بالهوية الموحدة */}
      <div className="w-full flex justify-center mt-4">
        <button 
          onClick={onNext}
          className="px-12 py-3 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-500 hover:to-emerald-500 text-white text-xl font-black rounded-full shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all transform hover:scale-105 active:scale-95 border-b-4 border-cyan-600 tracking-wide flex items-center gap-2 group"
        >
          <span>حفظ واختيار مشاعر التحدي</span>
          <ArrowLeftRight className="w-5 h-5 transition-transform group-hover:rotate-180 duration-500" />
        </button>
      </div>

    </div>
  );
}

export default CreateEnvironment;