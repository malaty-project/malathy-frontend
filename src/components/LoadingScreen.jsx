import { useState, useEffect } from 'react';

function LoadingScreen() {
  const [loadingText, setLoadingText] = useState('البومة الحكيمة تطير الآن لجمع كلمات قصتك السحرية... 🦉');

  const tips = [
    'البومة الحكيمة تطير الآن لجمع كلمات قصتك السحرية... 🦉',
    'الأرنب الشجاع يجهز حقيبته السحرية لبدء المغامرة معكم... 🎒',
    'نقوم الآن بتلوين الأشجار السحرية في الغابة العجيبة... 🌳✨',
    'لحظات قليلة وينفتح كتابك الرقمي السحري المثير... 📖'
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % tips.length;
      setLoadingText(tips[index]);
    }, 2200); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-cyan-950 flex flex-col items-center justify-center z-50 text-white p-6 text-center animate-fade-in" dir="rtl">
      
      {/* ستايل أنيميشن داخلي لضمان عمله بدون ملف إعدادات */}
      <style>{`
        @keyframes custom-bar {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
        .animate-custom-bar {
          animation: custom-bar 6s ease-in-out infinite;
        }
      `}</style>

      {/* أنيميشن المجسم السحري */}
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-cyan-400/20 rounded-full animate-ping absolute inset-0"></div>
        <span className="text-7xl block animate-bounce relative z-10">🦉</span>
        <span className="text-3xl absolute -top-2 -right-2 animate-pulse">✨</span>
      </div>

      {/* شريط التحميل المتدفق */}
      <div className="w-full max-w-md bg-white/10 h-3 rounded-full overflow-hidden p-0.5 border border-white/15 mb-6 shadow-inner">
        <div className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 h-full rounded-full animate-custom-bar shadow-[0_0_15px_rgba(34,211,238,0.8)]"></div>
      </div>

      <p className="text-lg md:text-xl font-black text-cyan-200 tracking-wide drop-shadow-md min-h-[40px]">
        {loadingText}
      </p>
    </div>
  );
}

export default LoadingScreen;