import React from 'react';
import './HeaderCalendar.css';

const HeaderCalendar = () => {
  const days = [
    { day: 'Pzt', date: 23, completed: true },
    { day: 'Sal', date: 24, completed: true },
    { day: 'Çar', date: 25, completed: true },
    { day: 'Per', date: 26, active: true },
    { day: 'Cum', date: 27, completed: false },
    { day: 'Cmt', date: 28, completed: false },
    { day: 'Paz', date: 29, completed: false },
  ];

  return (
    <div className="header-container">
      {/* Üst Bar: Premium & Profil */}
      <div className="top-bar">
        <button className="premium-btn">💎 Premium Ol</button>
        <div className="top-right">
          <button className="profile-btn">👤 Profilin</button>
          <button className="icon-btn">⚙️</button>
        </div>
      </div>

      {/* Haftalık Çizgili Takvim */}
      <div className="week-calendar">
        {days.map((item, index) => (
          <div key={index} className="day-column">
            <span className="day-name">{item.day}</span>
            <div className={`status-circle ${item.completed ? 'completed' : ''} ${item.active ? 'active' : ''}`}>
              {item.completed && '✓'}
            </div>
            <span className="day-date">{item.date}</span>
          </div>
        ))}
      </div>

      {/* Büyük Tarih ve Görsel Alanı */}
      <div className="date-hero">
        <div className="date-text">
          <span className="big-number">26</span>
          <div className="month-year">
            <span className="month">Kasım</span>
            <span className="day-label">Perşembe</span>
          </div>
        </div>
        {/* Ağaç/Zeytin illüstrasyonu için temsil görsel */}
        <div className="hero-illustration">
          <span className="tree-emoji">🌳</span>
        </div>
      </div>
    </div>
  );
};

export default HeaderCalendar;