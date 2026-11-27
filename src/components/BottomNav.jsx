import React, { useState } from 'react';
import './BottomNav.css';

const BottomNav = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'today', label: 'Bugün', icon: '📅' },
    { id: 'explore', label: 'Keşfet', icon: '🧭' },
    { id: 'sage', label: 'Ulu Bilge', icon: '💬' },
    { id: 'dua', label: 'Dua', icon: '🤍' },
    { id: 'quran', label: 'Kur\'an', icon: '📖' },
  ];

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => setActiveTab(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;