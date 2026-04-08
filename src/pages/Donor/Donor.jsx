import { FaHeart, FaDollarSign, FaChartLine, FaUsers, FaMedal, FaCreditCard, FaPlus,FaQrcode,FaDownload,FaCircleArrowDown} from 'react-icons/fa6';
import './Donor.css'

export default function Donor() {
  return (
    <div className="donor-container">
      {/* 1. Hero Header */}
      <div className="donor-hero">
        <div className="hero-content">
          <h1>ساهم في صنع الفرق اليوم ❤️</h1>
          <p>تبرعك يمكن أن يغير حياة شخص محتاج</p>
          <button className="hero-cta-btn">تبرع الآن ❤️</button>
        </div>
        <div className="hero-heart-bg">❤️</div>
      </div>

      {/* 2. Stats Row */}
      <div className="stats-grid">
        <div className="stat-item green">
          <div className="s-icon"><FaDollarSign /></div>
          <div className="s-info"><h3>2,550</h3><p>جنيه - إجمالي التبرعات</p></div>
        </div>
        <div className="stat-item blue">
          <div className="s-icon"></div>
          <div className="s-info"><h3>4</h3><p>حملات مدعومة</p></div>
          <span className="badge">نشط</span>
        </div>
        <div className="stat-item purple">
          <div className="s-icon"><FaUsers /></div>
          <div className="s-info"><h3>127</h3><p>مستفيد</p></div>
          <span className="badge">+47</span>
        </div>
        <div className="stat-item orange">
          <div className="s-icon"><FaMedal /></div>
          <div className="s-info"><h3>3</h3><p>شهادات تقدير</p></div>
          <span className="badge">جديد</span>
        </div>
      </div>

      <div className="donor-main-layout">
        {/* 3. Main Content: Campaigns */}
        <div className="campaigns-list">
          <h2 className="list-title">الحملات المتاحة للتبرع 🎯</h2>
          
          {/* Campaign Card 1 */}

          <div className="campaign-card">
            <div className="c-header orange-gradient">
              <span className="c-tag">إغاثة</span>
              <h3>إفطار صائم - رمضان 2025</h3>
            </div>
            <div className="c-body">
              <h4>إفطار صائم - رمضان 2025</h4>
              <p className="org">جمعية رسالة</p>
              <p className="desc">توفير وجبات إفطار للصائمين خلال شهر رمضان</p>
              
              <div className="progress-section">
                <div className="progress-info"><span>تم جمع 450,000 جنيه</span><span>45%</span></div>
                <div className="p-bar"><div className="p-fill" style={{width: '45%'}}></div></div>
                <div className="p-footer"><span>الهدف: 1,000,000 جنيه</span><span>متبرع 234</span></div>
              </div>

              <div className="c-actions">
                <button className="donate-btn-main">تبرع الآن ❤️</button>
                <button className="details-btn">تفاصيل</button>
              </div>
            </div>
          </div>

          <div className="campaign-card">
            <div className="c-header blue-bg ">
              <span className="c-tag">رعاية</span>
              <h3>كفالة أيتام</h3>
            </div>
            <div className="c-body">
              <h4>كفالة أيتام</h4>
              <p className="org">مؤسسة مصر الخير</p>
              <p className="desc">كفالة 500 يتيم وتوفير احتياجاتهم الأساسية</p>
              
              <div className="progress-section">
                <div className="progress-info"><span>تم جمع 890,000 جنيه</span><span>59%</span></div>
                <div className="p-bar"><div className="p-fill" style={{width: '59%'}}></div></div>
                <div className="p-footer"><span>الهدف: 1,500,000 جنيه</span><span>متبرع 567</span></div>
              </div>

              <div className="c-actions">
                <button className="donate-btn-main">تبرع الآن ❤️</button>
                <button className="details-btn">تفاصيل</button>
              </div>
            </div>
          </div>

          <div className="campaign-card">
            <div className="c-header green-bg">
              <span className="c-tag">تعليم</span>
              <h3>بناء مدرسة في قرية نائية</h3>
            </div>
            <div className="c-body">
              <h4>بناء مدرسة في قرية نائية</h4>
              <p className="org">جمعية البر</p>
              <p className="desc">إنشاء مدرسة متكاملة لتعليم أطفال القرية</p>
              
              <div className="progress-section">
                <div className="progress-info"><span>تم جمع 2,100,000 جنيه</span><span>70%</span></div>
                <div className="p-bar"><div className="p-fill" style={{width: '70%'}}></div></div>
                <div className="p-footer"><span>الهدف: 3,000,000 جنيه</span><span>متبرع 892</span></div>
              </div>

              <div className="c-actions">
                <button className="donate-btn-main">تبرع الآن ❤️</button>
                <button className="details-btn">تفاصيل</button>
              </div>
            </div>
          </div>

        </div>

        {/* 4. Sidebar: Quick Actions & Impact */}
        <aside className="donor-sidebar">
          {/* Quick Donate */}
          <div className="side-card quick-donate">
            <h4>❤️ تبرع سريع</h4>
            <p>حدد المبلغ وتبرع في ثوانٍ</p>
            <div className="amount-grid">
              <button>100 جنيه</button><button>250 جنيه</button>
              <button>500 جنيه</button><button>1000 جنيه</button>
            </div>
            <input type="text" placeholder="أو أدخل مبلغ آخر" />
            <button className="submit-donation">تبرع الآن</button>
          </div>

          {/* Your Impact */}
          <div className="side-card impact-card">
            <h4>✨ أثرك الإيجابي</h4>
            <div className="impact-item"><span>2,550</span><p>جنيه مصري تبرعت بها</p></div>
            <div className="impact-item"><span>127</span><p>شخص استفاد من تبرعاتك</p></div>
          </div>

{/* آخر تبرعاتي - Recent Donations */}
          <div className="side-card history-card">
            <div className="h-head">
              <h4>آخر تبرعاتي</h4>
              <a href="#" className="view-all-link">عرض الكل</a>
            </div>
            
            <div className="history-list">
              <div className="history-item-new">
                <div className="h-main">
                  <h5>إفطار صائم</h5>
                  <span>22 ديسمبر</span>
                </div>
                <div className="h-amount-wrapper">
                  <span className="h-amt">500 جنيه</span>
                  <FaCircleArrowDown className="download-icon" style={{transform: 'rotate(180deg)', fontSize: '12px'}} />
                </div>
              </div>

              <div className="history-item-new">
                <div className="h-main">
                  <h5>كفالة يتيم</h5>
                  <span>1 ديسمبر</span>
                </div>
                <div className="h-amount-wrapper">
                  <span className="h-amt">1000 جنيه</span>
                  <FaCircleArrowDown className="download-icon" style={{transform: 'rotate(180deg)', fontSize: '12px'}} />
                </div>
              </div>
            </div>
          </div>

          {/* طرق الدفع المحفوظة - Payment Methods */}
          <div className="side-card payment-methods">
            <h4>طرق الدفع المحفوظة</h4>
            
            <div className="card-display-box">
              <div className="card-icon-bg"><FaCreditCard /></div>
              <div className="card-details">
                <p>Visa بطاقة</p>
                <span>**** 4242</span>
              </div>
              <span className="default-badge">افتراضي</span>
            </div>

            <button className="add-new-payment">
              <FaPlus /> إضافة طريقة دفع جديدة
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}