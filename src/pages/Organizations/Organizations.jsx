import React from 'react';
import { 
  FaDollarSign, FaChartBar, FaUsers, FaClipboardList, 
  FaHandHoldingHeart, FaPlus, FaCheck, FaTimes, 
  FaDownload, FaEdit, FaTrash, FaEye, FaTrophy, 
  FaMedal, FaHeart 
} from 'react-icons/fa';
import './Organizations.css';

export default function Organizations() {
  return (
    <div className="admin-container">
      {/* 1. Stats Grid (Flexbox) */}
      <div className="admin-stats-row">
        <div className="admin-stat-card green">
          <div className="as-head"><span>هذا الشهر</span><span className="growth">+12.5%</span></div>
          <div className="as-body"><FaDollarSign /> <h3>2.45M</h3></div>
          <p>إجمالي التبرعات</p>
        </div>
        <div className="admin-stat-card blue">
          <div className="as-head"><span className="status-badge">نشط</span></div>
          <div className="as-body"><FaChartBar /> <h3>12</h3></div>
          <p>حملات نشطة</p>
        </div>
        <div className="admin-stat-card purple">
          <div className="as-head"><span className="count-badge">+28</span></div>
          <div className="as-body"><FaUsers /> <h3>348</h3></div>
          <p>متطوع نشط</p>
        </div>
        <div className="admin-stat-card orange">
          <div className="as-head"><span className="new-badge">جديد</span></div>
          <div className="as-body"><FaClipboardList /> <h3>23</h3></div>
          <p>طلبات معلقة</p>
        </div>
      </div>

      {/* 2. Quick Actions */}
      <div className="quick-actions-bar">
        <h4>إجراءات سريعة</h4>
        <div className="action-btns-flex">
          <div className="action-item"><FaPlus /> <p>حملة جديدة</p></div>
          <div className="action-item"><FaClipboardList /> <p>مراجعة الطلبات</p></div>
          <div className="action-item"><FaUsers /> <p>إدارة المتطوعين</p></div>
          <div className="action-item"><FaDownload /> <p>تصدير تقرير</p></div>
        </div>
      </div>

      <div className="admin-main-content">  
        {/* 3. Main Column: Campaigns & Pending Requests */}
        <div className="admin-main-column">
              <div className="section-title-row">
              <h3>الحملات النشطة</h3>
              <button className="add-campaign-btn">
              <FaPlus /> حملة جديدة
                </button>
            </div>

          {/*Campaign Admin Card  */}

         
          {/* Campaign Admin Card 1 - فطار صائم - رمضان*/}
          <div className="admin-campaign-card">
            <div className="ac-header orange-grad">
               <span className="tag">نشط</span>
               <h3>إفطار صائم - رمضان 2025</h3>
            </div>
            <div className="ac-body">
               <div className="ac-info">
                  <span>متبرع 234</span>
                  <div className="ac-tools"><FaEye /><FaEdit /><FaTrash className="red-icon"/></div>
               </div>
               <p>من 450,000 إلى 1,000,000 جنيه</p>
               <div className="ac-progress"><div className="ac-fill" style={{width: '45%'}}></div></div>
            </div>
          </div>
         {/* Campaign Admin Card 2 - كفالة أيتام */}
          <div className="admin-campaign-card">
            <div className="ac-header blue-bg">
               <span className="tag">نشط</span>
               <h3>كفالة أيتام - 500 طفل</h3>
            </div>
            <div className="ac-body">
               <div className="ac-info">
                  <span>متبرع 112</span>
                  <div className="ac-tools"><FaEye /><FaEdit /><FaTrash className="red-icon"/></div>
               </div>
               <p>من 320,000 إلى 750,000 جنيه</p>
               {/* تعديل نسبة الـ Progress لـ 42% */}
               <div className="ac-progress"><div className="ac-fill" style={{width: '42%'}}></div></div>
            </div>
          </div>

          {/* Campaign Admin Card 3 - بناء مدرسة */}
          <div className="admin-campaign-card">
            <div className="ac-header green-bg">
               <span className="tag">مكتمل</span>
               <h3>بناء مدرسة في قرية نائية</h3>
            </div>
            <div className="ac-body">
               <div className="ac-info">
                  <span>متبرع 89</span>
                  <div className="ac-tools"><FaEye /><FaEdit /><FaTrash className="red-icon"/></div>
               </div>
               <p>من 2,100,000 إلى 2,100,000 جنيه</p>
               {/* تعديل نسبة الـ Progress لـ 100% */}
               <div className="ac-progress"><div className="ac-fill" style={{width: '100%'}}></div></div>
            </div>
          </div>

      
          {/* Pending Requests Table-like list */}

          
        <div className="pending-requests-box">
             <div className="box-head">
                <div className="title-with-icon">
                  <FaClipboardList className="header-icon" />
                  <h3>الطلبات المعلقة</h3>
                </div>
                <span className="count-badge-new">طلب جديد 23</span>
             </div>

             {/* الطلب الأول - عالي */}
             <div className="request-row">
                <div className="req-user">
                   <div className="name-row">
                     <h5>عائلة محمد أحمد</h5>
                     <span className="priority high">عالي</span>
                   </div>
                   <span>مساعدة مالية • 5000 جنيه</span>
                </div>
                <div className="req-btns">
                   <button className="btn-approve"><FaCheck /> قبول</button>
                   <button className="btn-reject"><FaTimes /> رفض</button>
                </div>
             </div>

             {/* الطلب الثاني - متوسط */}
             <div className="request-row">
                <div className="req-user">
                   <div className="name-row">
                     <h5>سارة علي</h5>
                     <span className="priority medium">متوسط</span>
                   </div>
                   <span>دعم طبي • 10000 جنيه</span>
                </div>
                <div className="req-btns">
                   <button className="btn-approve"><FaCheck /> قبول</button>
                   <button className="btn-reject"><FaTimes /> رفض</button>
                </div>
             </div>

             {/* الطلب الثالث - منخفض */}
             <div className="request-row">
                <div className="req-user">
                   <div className="name-row">
                     <h5>أسرة حسن محمود</h5>
                     <span className="priority low">منخفض</span>
                   </div>
                   <span>كفالة شهرية • 1000 جنيه/شهر</span>
                </div>
                <div className="req-btns">
                   <button className="btn-approve"><FaCheck /> قبول</button>
                   <button className="btn-reject"><FaTimes /> رفض</button>
                </div>
             </div>
          </div>
        </div>

        {/* 4. Sidebar: Charts & Lists */}
        <aside className="admin-sidebar">
          {/* صندوق الشارات (Badges) */}
          <div className="side-white-box badges-box">
             <div className="box-header">
                <h4>الشارات</h4>
                <a href="#" className="view-all">عرض الكل</a>
             </div>
             <div className="badges-grid">
                {/* الشارات النشطة */}
                <div className="badge-item active"><FaHandHoldingHeart color="#fbbf24"/> <p>تبرع 1K</p></div>
                <div className="badge-item active"><FaMedal color="#fbbf24"/> <p>تطوع 50ساعة</p></div>
                <div className="badge-item active"><FaTrophy color="#fbbf24"/> <p>كافل يتيم</p></div>
                
                {/* الشارات المقفولة (Disabled) */}
                <div className="badge-item disabled"><FaHandHoldingHeart /> <p>تبرع 5K</p></div>
                <div className="badge-item disabled"><FaMedal /> <p>تطوع 200ساعة</p></div>
                <div className="badge-item disabled"><FaTrophy /> <p>كافل أسرة</p></div>
             </div>
          </div>

          {/* صندوق التحديات (Challenges) */}
          <div className="side-box challenges-box">
             <h4>تحديات المتطوعين <FaTrophy className="ch-icon"/></h4>
             
             {/* التحدي الأول */}
             <div className="challenge-item">
                <div className="ch-info">
                   <FaMedal className="ch-icon"/>
                   <span>تطوع 50 ساعة</span>
                   <span className="count">4/10 متطوع</span>
                </div>
                <p>تطوع 50 ساعة في حملات إفطار صائم</p>
                <div className="progress-bar"><div className="progress" style={{width: '40%'}}></div></div>
             </div>

             {/* التحدي الثاني */}
             <div className="challenge-item">
                <div className="ch-info">
                   <FaTrophy className="ch-icon"/>
                   <span>تبرع 1K جنيه</span>
                   <span className="count">12/15 متبرع</span>
                </div>
                <p>تبرع بـ 1000 جنيه لحملة كفالة يتيم</p>
                <div className="progress-bar"><div className="progress" style={{width: '80%'}}></div></div>
             </div>

             <button className="view-all-ch">عرض جميع التحديات</button>
          </div>

          {/* صندوق المتصدرين (Leaderboard) */}
          <div className="side-white-box leaderboard-box">
             <h4>متصدرين الأسبوع <FaTrophy color="#fbbf24"/></h4>
             
             <div className="leader-row gold-rank">
                <div className="rank-num">1</div>
                <FaHeart color="#ef4444" size={20}/>
                <div className="leader-name"><h5>محمد أحمد</h5><span>تبرع 1.5K</span></div>
                <FaMedal className="medal-icon"/>
             </div>

             <div className="leader-row my-rank">
                <div className="rank-num">3</div>
                <FaUsers color="#3b82f6" size={20}/>
                <div className="leader-name"><h5>سارة علي</h5><span>تطوع 25 ساعة</span></div>
                <span className="me-label">(أنت)</span>
             </div>
          </div>
        </aside>
      </div>
    </div>
  );
}