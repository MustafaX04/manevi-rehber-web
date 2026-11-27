import React, { useState } from 'react';
import UluBilgeModal from './UluBilgeModal';
import './AyetModal.css';

const AyetModal = ({ isOpen, onClose, onComplete }) => {
  const [isBilgeOpen, setIsBilgeOpen] = useState(false);

  if (!isOpen) return null;

  const handleFinish = () => {
    onComplete();
    onClose();
  };

  return (
    <div className="ayet-modal-backdrop" onClick={onClose}>
      <div className="ayet-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="ayet-bg-layer" />
        <div className="ayet-gradient-overlay" />

        <div className="ayet-top-bar">
          <button
            type="button"
            className="ayet-circle-btn"
            aria-label="Ayarlar"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <circle cx="9" cy="7" r="2" fill="#231c12" />
              <line x1="4" y1="17" x2="20" y2="17" />
              <circle cx="15" cy="17" r="2" fill="#231c12" />
            </svg>
          </button>

          <button
            type="button"
            className="ayet-circle-btn"
            aria-label="Kapat"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="ayet-content-body">
          <div className="ayet-kicker">GÜNÜN AYETİ</div>
          <h2 className="ayet-surah-title">Furkân sûresi, 70. ayet</h2>
          <p className="ayet-meal-text">
            “Ancak tevbe ve iman edip iyi davranışta bulunanlar başkadır; Allah onların kötülüklerini iyiliklere çevirir.”
          </p>

          <div className="ayet-pill-actions">
            <button type="button" className="ayet-pill-btn">
              <span>Aşr-ı şerifler listesinden · tamamını oku</span>
              <span className="ayet-arrow">&gt;</span>
            </button>

            <button
              type="button"
              className="ayet-pill-btn"
              onClick={() => setIsBilgeOpen(true)}
            >
              <span className="ayet-sage-avatar">👳‍♂️</span>
              <span>Bu ayeti Ulu Bilge&apos;ye sor</span>
              <span className="ayet-arrow">&gt;</span>
            </button>
          </div>

          <div className="ayet-bottom-actions">
            <button type="button" className="ayet-share-btn">
              <span>⎋</span>
              <span>Paylaş</span>
            </button>

            <button
              type="button"
              className="ayet-confirm-btn"
              onClick={handleFinish}
            >
              Yüce Allah Doğru Söyledi
            </button>
          </div>
        </div>

        <UluBilgeModal
          isOpen={isBilgeOpen}
          onClose={() => setIsBilgeOpen(false)}
          verseContext="Furkân sûresi, 70. ayet"
        />
      </div>
    </div>
  );
};

export default AyetModal;