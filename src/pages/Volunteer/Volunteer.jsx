import React from "react";
import { 
  FaClock, FaCheckCircle, FaAward, FaStar, 
  FaSearch, FaMapMarkerAlt, FaCalendarAlt, 
  FaUsers, FaFire, FaTrophy, FaHeart, FaRocket 
} from "react-icons/fa";
import "./Volunteer.css";

export default function Volunteer() {
  return (
    <div className="volunteer-container">
      {/* 1. Header Area - Stats */}
      <div className="stats-row">
        <div className="stat-card blue">
          <div className="stat-icon"><FaClock /></div>
          <div className="stat-info">
            <h3>67</h3>
            <p>ساعة تطوع</p>
          </div>
          <span className="stat-badge">هذا الشهر +12</span>
        </div>
        <div className="stat-card green">
          <div className="stat-icon"><FaCheckCircle /></div>
          <div className="stat-info">
            <h3>12</h3>
            <p>نشاط مكتمل</p>
          </div>
          <span className="stat-badge">هذا الشهر +3</span>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon"><FaAward /></div>
          <div className="stat-info">
            <h3>3</h3>
            <p>شارات محصلة</p>
          </div>
          <span className="stat-badge">جديد</span>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><FaStar /></div>
          <div className="stat-info">
            <h3>1,250</h3>
            <p>نقطة</p>
          </div>
          <span className="stat-badge">المركز 45</span>
        </div>
      </div>

      {/* 2. Search Area */}
      <div className="search-section">
        <div className="search-bar">
          <FaSearch className="search-i" />
          <input type="text" placeholder="ابحث عن فرص تطوع (مثال: توزيع وجبات، تعليم أطفال...)" />
        </div>
        <div className="filter-tags">
          <button className="tag active">الكل</button>
          <button className="tag">بيئة</button>
          <button className="tag">صحة</button>
          <button className="tag">تعليم</button>
          <button className="tag">إغاثة</button>
        </div>
      </div>

      <div className="main-layout">
        {/* الجزء اليمين: كروت الفرص */}
        <div className="opportunities-list">
          <h2 className="section-title">فرص التطوع المتاحة <FaFire style={{color: '#f97316'}}/></h2>
          
          <div className="opp-card">
            <div className="opp-header orange-bg">
               <span className="urgent-badge">عاجل</span>
               <h3>توزيع وجبات على المحتاجين</h3>
            </div>
            <div className="opp-body">
              <h4>توزيع وجبات على المحتاجين</h4>
              <p className="org-name">جمعية رسالة</p>
              <div className="opp-details">
                <span><FaMapMarkerAlt /> القاهرة</span>
                <span><FaCalendarAlt /> 25 ديسمبر</span>
                <span><FaUsers /> مشارك 12/20</span>
              </div>
              <div className="opp-actions">
                <button className="join-btn">انضم الآن</button>
                <button className="details-btn">تفاصيل</button>
              </div>
            </div>
          </div>

          <div className="opp-card">
            <div className="opp-header blue-bg">
               <h3>تعليم الأطفال القراءة والكتابة</h3>
            </div>
            <div className="opp-body">
              <h4>تعليم الأطفال القراءة والكتابة</h4>
              <p className="org-name">مؤسسة مصر الخير</p>
              <div className="opp-details">
                <span><FaMapMarkerAlt /> الإسكندرية</span>
                <span><FaCalendarAlt /> 28 ديسمبر</span>
                <span><FaUsers /> مشارك 8/15</span>
              </div>
              <div className="opp-actions">
                <button className="join-btn">انضم الآن</button>
                <button className="details-btn">تفاصيل</button>
              </div>
            </div>
          </div>

          < div className="opp-card">
            <div className="opp-header green-bg">
              <h3>حملة تنظيف الشواطئ</h3>
            </div>
            <div className="opp-body">
              <h4>حملة تنظيف الشواطئ</h4>
              <p className="org-name">حماة البيئة</p>
              <div className="opp-details">
                <span><FaMapMarkerAlt /> العين السخنة</span>
                <span><FaCalendarAlt /> 30 ديسمبر</span>
                <span><FaUsers /> مشارك 25/50</span>
              </div>
              <div className="opp-actions">
                <button className="join-btn">انضم الآن</button>
                <button className="details-btn">تفاصيل</button>
              </div>
            </div>
          </div>


          <div className="opp-card">
            <div className="opp-header purple-bg">
              <h3>زيارة دار المسنين</h3>
            </div>
            <div className="opp-body">
              <h4>زيارة دار المسنين</h4>
              <p className="org-name">جمعية الرحمة</p>
              <div className="opp-details">
                <span><FaMapMarkerAlt /> الجيزة</span>
                <span><FaCalendarAlt /> 2 يناير</span>
                <span><FaUsers /> مشارك 5/10</span>
              </div>
              <div className="opp-actions">
                <button className="join-btn">انضم الآن</button>
                <button className="details-btn">تفاصيل</button>
              </div>
            </div>
          </div>

          </div>

        {/* الجزء الشمال: السايد بار زي الفيجما */}
        <aside className="sidebar-extra">
          {/* الشارات */}
          <div className="side-box badges-box">
            <div className="box-header">
              <h4>الشارات</h4>
              <a href="#" className="view-all">عرض الكل</a>
            </div>
            <div className="badges-grid">
              <div className="badge-item active highlight"><FaTrophy /> <p>المتطوع المثالي</p></div>
              <div className="badge-item active"><FaHeart style={{color: '#ef4444'}}/> <p>قلب كبير</p></div>
              <div className="badge-item active"><FaStar style={{color: '#f59e0b'}}/> <p>محب الخير</p></div>
              <div className="badge-item disabled"><FaRocket /> <p>المبادر</p></div>
              <div className="badge-item disabled"><FaAward /> <p>القائد</p></div>
              <div className="badge-item disabled"><FaStar /> <p>الملهم</p></div>
            </div>
          </div>

          {/* التحديات الملونة */}
          <div className="side-box challenges-box">
            <div className="box-header">
              <h4><FaTrophy className="title-i"/> التحديات</h4>
            </div>
            <div className="challenge-item">
              <div className="ch-info">
                <span>تحدي 30 يوم عطاء</span>
                <FaTrophy className="ch-icon"/>
              </div>
              <p>يوم 12/30</p>
              <div className="progress-bar">
                <div className="progress" style={{width: '40%'}}></div>
              </div>
            </div>
            <div className="challenge-item">
              <div className="ch-info">
                <span>ساعة تطوع 100</span>
                <FaTrophy className="ch-icon"/>
              </div>
              <p>ساعة 67/100</p>
              <div className="progress-bar">
                <div className="progress" style={{width: '67%'}}></div>
              </div>
            </div>
            <button className="view-all-ch">شاهد جميع التحديات</button>
          </div>

          {/* المتصدرين */}
          <div className="side-box leaderboard-box">
            <h4><FaStar style={{color: '#f59e0b'}}/> لوحة المتصدرين</h4>
            <div className="leader-row gold-rank">
              <span className="rank-num">1</span>
              <div className="leader-name">
                <p>محمود حسن</p>
                <span>2150 نقطة</span>
              </div>
              <FaAward className="medal-icon"/>
            </div>
            <div className="leader-row">
              <span className="rank-num">2</span>
              <div className="leader-name">
                <p>فاطمة علي</p>
                <span>1890 نقطة</span>
              </div>
            </div>
            <div className="leader-row my-rank">
              <span className="rank-num">3</span>
              <div className="leader-name">
                <p>أحمد محمد</p>
                <span>1250 نقطة</span>
              </div>
              <span className="me-badge">أنت</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}     