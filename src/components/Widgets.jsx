import React, { useState } from 'react';
import './Widgets.css';

const Widgets = () => {
  const [counter, setCounter] = useState(0);
  const target = 100;

  const handleZikirClick = () => {
    if (counter < target) {
      setCounter((prev) => prev + 1);
    }
  };

  // SVG daire yay uzunluğu hesabı (radius: 40)
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (counter / target) * circumference;

  return (
    <div className="widgets-container">
      {/* Namaz Takibi Kartı */}
      <div className="widget-card namaz-card">
        <div className="widget-info">
          <span className="widget-icon">🕌</span>
          <div>
            <div className="widget-title">Namaz Takibi</div>
            <div className="widget-subtitle">Vakitler, takip ve kaza</div>
          </div>
        </div>
        <button className="start-btn">BAŞLAT</button>
      </div>

      {/* Kıble Pusulası Kartı */}
      <div className="widget-card qibla-card">
        <div className="widget-info">
          <span className="widget-icon compass-icon">🧭</span>
          <div>
            <div className="widget-title">Kıble Pusulası</div>
            <div className="widget-subtitle">
              Bulunduğun yerden kıble yönünü göster
            </div>
          </div>
        </div>
        <span className="chevron">&gt;</span>
      </div>

      {/* Zikirmatik Banner/Widget */}
      <div className="zikir-widget-banner" onClick={handleZikirClick}>
        <div className="zikir-circle-container">
          <svg className="zikir-svg" width="90" height="90">
            <circle
              className="zikir-circle-bg"
              cx="45"
              cy="45"
              r={radius}
            />
            <circle
              className="zikir-circle-progress"
              cx="45"
              cy="45"
              r={radius}
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: strokeDashoffset,
              }}
            />
          </svg>
          <div className="counter-text">
            <span className="count">{counter}</span>
            <span className="target">/ {target}</span>
          </div>
        </div>

        <div className="zikir-details">
          <span className="zikir-tag">🔍 Günün zikri</span>
          <div className="zikir-name">Kelime-i Şehadet</div>
          <div className="zikir-meaning">
            Şahitlik ederim ki Allah'tan başka ilah yoktur...
          </div>
        </div>
      </div>
    </div>
  );
};

export default Widgets;