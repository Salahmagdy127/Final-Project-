import { FaHeart, FaHandsHelping, FaUserFriends, FaBuilding, FaCheckCircle, FaLock, FaChartLine, FaAward ,FaStar} from "react-icons/fa";

import "./Home.css";

export default function Home() {
  return (
    <div>



      {/* HERO WRAPPER */}

      <section className="hero-wrapper">

        <div className="hero">


          <span className="hero-badge">
            المنصة الأولى للعمل الخيري في مصر
          </span>

          <h1 className="hero-title">
            نربط بين القلوب
          </h1>

          <h2 className="hero-subtitle">
            لنصنع الأمل معاً
          </h2>

          <p className="hero-text">
            منصة متكاملة تجمع المتطوعين والمتبرعين والمستفيدين
            في مكان واحد لتحقيق أكبر أثر اجتماعي
          </p>

          <div className="hero-buttons">
            <button className="donate-btn">تبرع الآن</button>
            <button className="campaign-btn">انضم كمتطوع</button>
          </div>
           {/* STATISTICS */}
          
        <div className="stats">

          <div className="stat-card">
            <h2>10K+</h2>
            <p>متطوع نشط</p>
          </div>

          <div className="stat-card">
            <h2>5K+</h2>
            <p>متبرع</p>
          </div>

          <div className="stat-card">
            <h2>200+</h2>
            <p>حملة ناجحة</p>
          </div>

          <div className="stat-card">
            <h2>50K+</h2>
            <p>مستفيد</p>
          </div>

        </div>
        </div>


       



      </section>

{/* HOW TO HELP */}
<div className="help-section">
  <h2 className="help-title">كيف تريد المساهمة؟</h2>
  <p className="help-text">اختر الدور الذي يناسبك وابدأ رحلة العطاء</p>

  <div className="help-cards">
    {/* متطوع */}
    <div className="help-card volunteer">
      <div className="icon-wrapper"><FaHandsHelping className="help-icon"/></div>
      <h3>متطوع</h3>
      <p>شارك وقتك ومهاراتك في خدمة المجتمع</p>
      <ul className="features-list">
        <li><FaCheckCircle className="check-icon"/> فرص تطوع متنوعة</li>
        <li><FaCheckCircle className="check-icon"/> نظام النقاط والشارات</li>
        <li><FaCheckCircle className="check-icon"/> تحديات جماعية</li>
      </ul>
      <button>ابدأ التطوع</button>
    </div>

    {/* متبرع */}
    <div className="help-card donor">
      <div className="icon-wrapper"><FaHeart className="help-icon"/></div>
      <h3>متبرع</h3>
      <p>ساهم بالمال أو العينيات لدعم المحتاجين</p>
      <ul className="features-list">
        <li><FaCheckCircle className="check-icon"/> تبرع آمن وموثوق</li>
        <li><FaCheckCircle className="check-icon"/> تتبع أثر تبرعاتك</li>
        <li><FaCheckCircle className="check-icon"/> تقارير شفافة</li>
      </ul>
      <button>تبرع الآن</button>
    </div>

    {/* مستفيد */}
    <div className="help-card beneficiary">
      <div className="icon-wrapper"><FaUserFriends className="help-icon"/></div>
      <h3>مستفيد</h3>
      <p>احصل على الدعم والمساعدة التي تحتاجها</p>
      <ul className="features-list">
        <li><FaCheckCircle className="check-icon"/> طلب دعم سهل</li>
        <li><FaCheckCircle className="check-icon"/> تتبع حالة الطلب</li>
        <li><FaCheckCircle className="check-icon"/> خصوصية تامة</li>
      </ul>
      <button>قدم طلب</button>
    </div>

    {/* جمعية */}
    <div className="help-card charity">
      <div className="icon-wrapper"><FaBuilding className="help-icon"/></div>
      <h3>جمعية</h3>
      <p>أدر حملاتك ومتطوعيك بكفاءة عالية</p>
      <ul className="features-list">
        <li><FaCheckCircle className="check-icon"/> إدارة الحملات</li>
        <li><FaCheckCircle className="check-icon"/> تقارير وإحصائيات</li>
        <li><FaCheckCircle className="check-icon"/> أدوات احترافية</li>
      </ul>
      <button>سجل جمعيتك</button>
    </div>
  </div>
</div>
      {/* WHY US */}
<div className="why-section">

  <h2 className="why-title">
    لماذا منصة الخير؟
  </h2>

  <p className="why-text">
    نقدم تجربة آمنة وشفافة لمساعدة المحتاجين
  </p>

  <div className="why-cards">

    <div className="why-card">
      <div className="why-icon">🔒</div>
      <h3>أمان وموثوقية</h3>
      <p>
        جميع التبرعات تتم بطريقة آمنة مع شفافية كاملة.
      </p>
    </div>

    <div className="why-card">
      <div className="why-icon">📊</div>
      <h3>تتبع الأثر</h3>
      <p>
        يمكنك متابعة تأثير تبرعاتك ومعرفة أين تذهب.
      </p>
    </div>

    <div className="why-card">
      <div className="why-icon">🏆</div>
      <h3>نظام مكافآت</h3>
      <p>
        احصل على شارات وتكريمات لمساهماتك الخيرية.
      </p>
    </div>

  </div>

</div>
{/* CTA SECTION */}

<div className="cta-section">
  <div className="cta-content">
    {/* إضافة النجمة اللي في الصورة */}
    <FaStar className="cta-star-icon" />

    <h2>هل أنت مستعد لإحداث فرق؟</h2>

    <p>
      انضم إلى آلاف المتطوعين والمتبرعين في رحلة العطاء
    </p>

    <div className="cta-buttons">
      {/* الزرار الأبيض */}
      <button className="cta-white-btn">
        ابدأ رحلتك الآن
      </button>

      {/* الزرار الـ Outline الشفاف */}
      <button className="cta-outline-btn">
        تعرف أكثر
      </button>
    </div>
  </div>
</div>

    </div>
  );
}
