import React from "react";
import "./Header.css";
import { NavLink, Link } from "react-router"; 

export default function Header() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        
        {/* LOGO */}
        <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
          <div className="logo-icon">❤️</div>
          <div className="logo-text">
            <h3>منصة الخير</h3>
            <span>معاً نصنع التغيير</span>
          </div>
        </Link>

        {/* NAV LINKS */}
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
              🏠 الصفحة الرئيسية
            </NavLink>
          </li>
          <li>
            <NavLink to="/Volunteer" className={({ isActive }) => (isActive ? "active" : "")}>
              👥 المتطوع
            </NavLink>
          </li>
          <li>
            <NavLink to="/Donor" className={({ isActive }) => (isActive ? "active" : "")}>
              ❤️ المتبرع
            </NavLink>
          </li>
          <li>
            <NavLink to="/Beneficiaries" className={({ isActive }) => (isActive ? "active" : "")}>
              🤝 المستفيد
            </NavLink>
          </li>
          <li>
            <NavLink to="/Organizations" className={({ isActive }) => (isActive ? "active" : "")}>
              ⚙ الإدارة
            </NavLink>
          </li>
        </ul>

        {/* BUTTONS */}
        <div className="nav-buttons">
          <button className="login-btn">تسجيل الدخول</button>
          <button className="start-btn">ابدأ الآن</button>
        </div>

      </div>
    </nav>
  );
}