import React, { useState } from 'react';
import './FeedbackAndWidget.css';

const FeedbackAndWidget = () => {
  const [selectedTag, setSelectedTag] = useState('Özellik');

  return (
    <div className="feedback-widget-container">
      {/* Widget Merkezi Kartı */}
      <div className="widget-card">
        <div className="widget-info">
          <span className="widget-icon">░░</span>
          <div>
            <div className="widget-title">Widget Merkezi</div>
            <div className="widget-subtitle">Ana ekran ve bildirim paneli</div>
          </div>
        </div>
        <span className="chevron">&gt;</span>
      </div>

      {/* Geleneksel Ayraç Motif */}
      <div className="divider">
        <div className="divider-line"></div>
        <div className="divider-motif">❖</div>
        <div className="divider-line"></div>
      </div>

      {/* Bize Yaz Kartı */}
      <div className="feedback-card">
        <span className="feedback-tag">BİZE YAZ</span>
        <div className="feedback-title">Bize söylemek istediğin bir şey var mı?</div>

        <div className="feedback-bottom">
          <div className="tag-group">
            {['Hata', 'Özellik', 'İçerik'].map((tag) => (
              <button
                key={tag}
                className={`tag-btn ${selectedTag === tag ? 'active' : ''}`}
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
          <button className="submit-btn">→</button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackAndWidget;