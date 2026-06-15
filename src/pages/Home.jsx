function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      direction: 'rtl',
      fontFamily: 'sans-serif'
    }}>
      {/* عنوان رئيسي فخم */}
      <h1 style={{ color: '#4A5568', fontSize: '3rem', marginBottom: '10px' }}>مَلاذي | Malathy</h1>
      
      {/* الشعار المبهج */}
      <p style={{ color: '#718096', fontSize: '1.4rem', marginBottom: '40px' }}>
        "لأن مشاعرهم أصغر من أن تُحكى.. وأكبر من أن تُهمل"
      </p>

      {/* زر رائع وتفاعلي لبدء تأليف القصة */}
      <button style={{
        padding: '15px 40px',
        fontSize: '1.2rem',
        backgroundColor: '#4FD1C5', // لون تركواز مريح للأطفال
        color: 'white',
        border: 'none',
        borderRadius: '30px',
        cursor: 'pointer',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        fontWeight: 'bold'
      }}>
        ابدأ رحلتك السحرية وصمم قصتك 🌟
      </button>
    </div>
  );
}

export default Home;