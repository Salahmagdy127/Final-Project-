import React from 'react';
import { 
  FaHandHoldingHeart, FaUserGraduate, FaHome, FaMedkit, 
  FaWallet, FaHistory, FaCheckCircle, FaClock, 
  FaExclamationCircle, FaPaperPlane, FaPhoneAlt, FaComments, FaQuestionCircle, FaPlus 
} from 'react-icons/fa';
import './Beneficiaries.css';

export default function Beneficiaries() {
  return (
    <div className="beneficiary-container">
      {/* 1. Hero Welcome Section */}
      <div className="bene-hero">
        <div className="hero-text">
          <h1>مرحباً سارة 👋</h1>
          <p>نحن هنا لمساعدتك. يمكنك تقديم طلب دعم جديد أو متابعة طلباتك الحالية</p>
          <div className="hero-btns">
            <button className="new-request-btn"><FaPlus /> طلب دعم جديد</button>
            <button className="track-requests-btn">متابعة الطلبات</button>
          </div>
        </div>
      </div>

      {/* 2. Quick Stats Row */}
      <div className="bene-stats-row">
        <div className="stat-card border-green">
          <div className="stat-num">2</div>
          <div className="stat-label">مقبول/مكتمل <FaCheckCircle className="icon-green"/></div>
        </div>
        <div className="stat-card border-orange">
          <div className="stat-num">1</div>
          <div className="stat-label">قيد المراجعة <FaClock className="icon-orange"/></div>
        </div>
        <div className="stat-card border-blue">
          <div className="stat-num">4</div>
          <div className="stat-label">إجمالي الطلبات <FaHistory className="icon-blue"/></div>
        </div>
      </div>

      <div className="bene-main-layout">
        {/* 3. Left Side: My Requests List */}
        <div className="requests-section">
          <div className="section-header">
            <h3><FaHistory /> طلباتي</h3>
            <button className="add-btn-small"><FaPlus /> طلب جديد</button>
          </div>

          {/* Request Card - Pending */}
          <div className="request-card">
            <div className="req-head">
              <span className="req-type">مساعدة مالية</span>
              <span className="status-tag pending">قيد المراجعة <FaClock /></span>
            </div>
            <h4>مساعدة في تكاليف العلاج</h4>
            <div className="req-info">
              <span>التاريخ: 15 ديسمبر 2024</span>
              <span>المبلغ: 5000 جنيه</span>
            </div>
            <div className="alert-box-orange">
              <FaClock />
              <div>
                <p>طلبك قيد المراجعة</p>
                <span>سيتم التواصل معك خلال 3-5 أيام عمل</span>
              </div>
            </div>
          </div>

          {/* Request Card - Accepted */}
          <div className="request-card">
            <div className="req-head">
              <span className="req-type">كفالة شهرية</span>
              <span className="status-tag accepted">مقبول <FaCheckCircle /></span>
            </div>
            <h4>كفالة أسرة - 4 أفراد</h4>
            <div className="req-info">
              <span>التاريخ: 20 نوفمبر 2024</span>
              <span>المبلغ: 1000 جنيه/شهر</span>
            </div>
            <div className="alert-box-green">
              <FaCheckCircle />
              <div>
                <p>🎉 تم قبول طلبك</p>
                <span>المبلغ المعتمد: 1000 جنيه/شهر. سيتم التواصل معك لترتيب استلام المساعدة.</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Right Side: Sidebar */}
        <aside className="bene-sidebar">
          {/* Support Types */}
          <div className="side-white-box">
            <h4>أنواع الدعم المتاحة</h4>
            <div className="support-item"><FaWallet className="icon-money"/> مساعدة مالية</div>
            <div className="support-item"><FaMedkit className="icon-med"/> دعم طبي</div>
            <div className="support-item"><FaUserGraduate className="icon-edu"/> دعم تعليمي</div>
            <div className="support-item"><FaHome className="icon-home"/> دعم سكني</div>
          </div>

          {/* Thank You Note */}
          <div className="side-pink-box">
            <h4>رسائل الشكر ❤️</h4>
            <p>عبر عن امتنانك للمتبرعين والجمعيات</p>
            <div className="msg-preview">
              <FaPaperPlane />
              <p>آخر رسالة شكر: إلى جمعية رسالة - 22 ديسمبر</p>
            </div>
            <button className="send-msg-btn"><FaPaperPlane /> إرسال رسالة شكر</button>
          </div>

          {/* Important Notes */}
          <div className="side-blue-box">
            <h4><FaExclamationCircle /> ملاحظات هامة</h4>
            <ul>
              <li>املاً جميع البيانات بدقة</li>
              <li>وقت المراجعة 3-5 أيام عمل</li>
            </ul>
          </div>

          {/* Help Center */}
          <div className="side-white-box help-center">
            <h4>هل تحتاج مساعدة؟</h4>
            <button className="help-btn"><FaPhoneAlt /> اتصل بنا</button>
            <button className="help-btn"><FaComments /> الدرشة المباشرة</button>
            <button className="help-btn"><FaQuestionCircle /> الأسئلة الشائعة</button>
          </div>
        </aside>
      </div>
    </div>
  );
}