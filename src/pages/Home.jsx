import { useState } from 'react';

function Home({ onStartJourney }) {
  // حالة التحكم في ظهور نافذة تسجيل الدخول الموحدة
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setShowLoginModal(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#111827',
      color: '#ffffff',
      fontFamily: 'sans-serif',
      direction: 'rtl',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      
      {/* الخلفية الساحرة مع تدرج داكن شفاف لراحة العين كما في الصورة */}
      <div style={{
        backgroundImage: "linear-gradient(to bottom, rgba(17, 24, 39, 0.8), rgba(17, 24, 39, 0.95)), url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=2070')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '30px 60px'
      }}>
        
        {/* 💻 البار العلوي (Header) */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* زر دخول المنصة المطلوب تفعيله */}
          <div>
            {isLoggedIn ? (
              <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '10px 20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.85rem', color: '#FBBF24', fontWeight: 'bold' }}>
                مرحباً بعائلة ملاذي 👋
              </div>
            ) : (
              <button 
                onClick={() => setShowLoginModal(true)}
                style={{ 
                  padding: '10px 24px', 
                  backgroundColor: 'rgba(255,255,255,0.06)', 
                  color: 'white', 
                  border: '1px solid rgba(255,255,255,0.15)', 
                  borderRadius: '20px', 
                  cursor: 'pointer', 
                  fontSize: '0.85rem', 
                  fontWeight: 'bold',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.15)'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.06)'}
              >
                دخول المنصة ➔
              </button>
            )}
          </div>

          {/* شعار المنصة واللوجو البرتقالي الدافئ */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.6rem', fontWeight: '900', color: '#FBBF24' }}>مَلاذي</span>
            <div style={{ backgroundColor: '#FBBF24', padding: '6px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1.2rem' }}>🦁</span>
            </div>
          </div>
        </header>

        {/* 🔮 المحتوى الرئيسي المقسم إلى جزأين */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '60px', alignItems: 'center', margin: '40px 0' }}>
          
          {/* اليمين: الميزات الثلاث الأنيقة بخلفيات شفافة زجاجية */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ padding: '20px', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ textAlign: 'right' }}>
                <h3 style={{ margin: '0 0 5px 0', fontSize: '0.95rem', color: '#FBBF24', fontWeight: 'bold' }}>قصص علاجية مخصصة</h3>
                <p style={{ margin: '0', fontSize: '0.8rem', color: '#9CA3AF', lineHeight: '1.5' }}>حبكة درامية تُبنى بناءً على الحالة النفسية والتحدي السلوكي الحالي للطفل لعلاجه بطريقة غير مباشرة.</p>
              </div>
              <span style={{ fontSize: '1.5rem', marginRight: '15px', color: '#FBBF24' }}>📖</span>
            </div>

            <div style={{ padding: '20px', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ textAlign: 'right' }}>
                <h3 style={{ margin: '0 0 5px 0', fontSize: '0.95rem', color: '#22D3EE', fontWeight: 'bold' }}>الوضع السري الموجه للأهل</h3>
                <p style={{ margin: '0', fontSize: '0.8rem', color: '#9CA3AF', lineHeight: '1.5' }}>يتيح لك كأب أو أم توجيه مسار الحكاية مسبقاً لعلاج سلوك طفلك الملاحظ اليوم دون إشعاره بغرض التوجيه.</p>
              </div>
              <span style={{ fontSize: '1.5rem', marginRight: '15px', color: '#22D3EE' }}>🛡️</span>
            </div>

            <div style={{ padding: '20px', backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ textAlign: 'right' }}>
                <h3 style={{ margin: '0 0 5px 0', fontSize: '0.95rem', color: '#F43F5E', fontWeight: 'bold' }}>نظام تعزيز النجوم المكافئ</h3>
                <p style={{ margin: '0', fontSize: '0.8rem', color: '#9CA3AF', lineHeight: '1.5' }}>يحصل الأطفال على نجوم وأوسمة شرف حقيقية داخل لوحة التحكم عند إنهاء القصة ومناقشة الحكمة التربوية.</p>
              </div>
              <span style={{ fontSize: '1.5rem', marginRight: '15px', color: '#F43F5E' }}>❤️</span>
            </div>
          </div>

          {/* اليسار: العناوين العريضة وزر الدخول المضيء الملون */}
          <div style={{ textAlign: 'right' }}>
            <span style={{ backgroundColor: 'rgba(251,191,36,0.1)', color: '#FBBF24', padding: '6px 16px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold' }}>✨ المنصة التربوية الأولى الموجهة بالقصص الرقمية</span>
            <h1 style={{ fontSize: '3.2rem', fontWeight: '900', margin: '20px 0', lineHeight: '1.2' }}>
              نحوّل تحديات طفلك <br /> السلوكية إلى <br />
              <span style={{ background: 'linear-gradient(to left, #FBBF24, #F43F5E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>عوالم من الشجاعة</span>
            </h1>
            <p style={{ color: '#D1D5DB', fontSize: '0.9rem', lineHeight: '1.7', maxWidth: '550px', marginBottom: '30px' }}>
              أهلاً بكم في <span style={{ color: '#FBBF24', fontWeight: 'bold' }}>ملاذي</span>، نحن لا نروي قصصاً عادية، بل نصنع عوالم تفاعلية مخصصة بعناية لتوجيه مشاعر طفلك ومساعدته على تجاوز العناد، الخوف، أو الغضب، ليعيد اكتشاف بطله الداخلي في أجواء عائلية آمنة وممتعة.
            </p>
            
            {/* زر بدء الرحلة الفخم المتدرج */}
            <button 
              onClick={onStartJourney}
              style={{ 
                padding: '16px 40px', 
                fontSize: '1.05rem', 
                background: 'linear-gradient(to left, #F43F5E, #F59E0B)', 
                color: 'white', 
                border: 'none', 
                borderRadius: '14px', 
                cursor: 'pointer', 
                fontWeight: 'bold', 
                boxShadow: '0 4px 25px rgba(244,63,94,0.35)',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            >
              ابدأ بتجهيز غابة طفلك الآن ➔
            </button>
          </div>

        </div>

        {/* 🐾 الفوتر البسيط الصغير */}
        <footer style={{ textAlign: 'right', fontSize: '0.75rem', color: '#4B5563', borderTop: '1px solid rgba(255,255,255,0.02)', paddingTop: '15px' }}>
          جميع الحقوق محفوظة © ٢٠٢٦ ملاذي
        </footer>
      </div>

      {/* 🕵️‍♂️ نافذة تسجيل الدخول المنبثقة الموحدة (Modal) */}
      {showLoginModal && (
        <div style={{
          position: 'fixed',
          inset: '0',
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '1000'
        }}>
          <div style={{
            backgroundColor: '#1F2937',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '40px 30px',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '380px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            position: 'relative',
            textAlign: 'center'
          }}>
            
            <button 
              onClick={() => setShowLoginModal(false)}
              style={{
                position: 'absolute',
                top: '15px',
                left: '15px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: 'none',
                color: '#9CA3AF',
                cursor: 'pointer',
                padding: '5px 10px',
                borderRadius: '8px',
                fontSize: '0.8rem'
              }}
            >
              ✕
            </button>

            <h3 style={{ color: '#FBBF24', fontSize: '1.4rem', marginBottom: '25px', fontWeight: 'bold' }}>
              تسجيل الدخول للمنصة
            </h3>

            <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', textAlign: 'right' }}>
                <label style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>البريد الإلكتروني:</label>
                <input 
                  type="email" 
                  placeholder="example@mail.com" 
                  required 
                  style={{ padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(0,0,0,0.2)', color: 'white', fontSize: '0.9rem', outline: 'none', direction: 'ltr' }} 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', textAlign: 'right' }}>
                <label style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>كلمة المرور:</label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  required 
                  style={{ padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(0,0,0,0.2)', color: 'white', fontSize: '0.9rem', outline: 'none', direction: 'ltr' }} 
                />
              </div>

              <button 
                type="submit" 
                style={{ 
                  padding: '12px', 
                  backgroundColor: '#FBBF24', 
                  color: '#111827', 
                  border: 'none', 
                  borderRadius: '10px', 
                  fontWeight: 'bold', 
                  cursor: 'pointer', 
                  marginTop: '15px', 
                  fontSize: '1rem',
                  boxShadow: '0 4px 12px rgba(251,191,36,0.2)'
                }}
              >
                تأكيد الدخول الآمن ➔
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Home;