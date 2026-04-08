import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo */}

        <div className="footer-col">
          <h2 className="footer-logo">Charity</h2>
          <p>
            منصة لدعم المشاريع الإنسانية والخيرية
            ومساعدة المحتاجين حول العالم.
          </p>
        </div>


        {/* Links */}

        <div className="footer-col">
          <h3>روابط سريعة</h3>
          <ul>
            <li>الرئيسية</li>
            <li>الحملات</li>
            <li>عن المنصة</li>
            <li>تواصل معنا</li>
          </ul>
        </div>


        {/* Help */}

        <div className="footer-col">
          <h3>المساعدة</h3>
          <ul>
            <li>الأسئلة الشائعة</li>
            <li>سياسة الخصوصية</li>
            <li>الشروط والأحكام</li>
          </ul>
        </div>


        {/* Contact */}

        <div className="footer-col">
          <h3>تواصل معنا</h3>
          <ul>
            <li>info@charity.com</li>
            <li>+20 100 000 0000</li>
            <li>القاهرة - مصر</li>
          </ul>
        </div>

      </div>


      {/* Bottom */}

      <div className="footer-bottom">
        © 2026 Charity Platform — جميع الحقوق محفوظة
      </div>

    </footer>
  );
}
