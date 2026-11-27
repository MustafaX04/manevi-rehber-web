import React from 'react';
import './UluBilgeModal.css';

const UluBilgeModal = ({ isOpen, onClose, onStart, verseContext }) => {
  if (!isOpen) return null;

  const sampleQuestion = verseContext
    ? `"${verseContext}" hakkında ne düşünebilirim?`
    : 'Dua ederken içimden gelmiyor, ne yapayım?';

  const sampleAnswer = verseContext
    ? 'Samimi bir yöneliş ve güzel amel niyetiyle atılan her adım kalpte yeni bir kapı açar; anlamını tefekkür ederek okumak en sağlam başlangıçtır.'
    : 'Gelmemesi de bir hâldir; onu da söyle. "Ya Rabbi, dilim var gönlüm yok" demek de duadır.';

  return (
    <div className="bilge-backdrop" onClick={onClose}>
      <div className="bilge-sheet" onClick={(e) => e.stopPropagation()}>
        {/* Üst Bilge Sahnesi */}
        <div className="bilge-hero-scene">
          <div className="bilge-sky-glow" />
          <div className="bilge-crescent" aria-hidden="true">☾</div>
          <div className="bilge-tree" aria-hidden="true">🌳</div>

          <div className="bilge-character-wrap">
            <div className="bilge-turban" aria-hidden="true">👳‍♂️</div>
            <div className="bilge-lantern" aria-hidden="true">🏮</div>
          </div>

          <div className="bilge-hero-fade" />
        </div>

        {/* İçerik ve Aksiyonlar */}
        <div className="bilge-body">
          <h2 className="bilge-title">
            Aklına takılanı
            <br />
            Bilge&apos;ye sor
          </h2>

          <p className="bilge-subtitle">
            Ayet, dua, namaz ya da günlük hayat; kendi cümlenle sor. Ulu Bilge
            Premium&apos;la açılır.
          </p>

          <div className="bilge-chat-card">
            <div className="bilge-question-bubble">{sampleQuestion}</div>
            <div className="bilge-answer-label">Ulu Bilge</div>
            <p className="bilge-answer-text">{sampleAnswer}</p>
          </div>

          <p className="bilge-disclaimer">
            Ulu Bilge bir yapay zekâ rehberidir; dini konularda güvenilir
            kaynaklara başvur.
          </p>

          <button
            type="button"
            className="bilge-primary-btn"
            onClick={onStart || onClose}
          >
            Hemen Başla
          </button>

          <button
            type="button"
            className="bilge-skip-btn"
            onClick={onClose}
          >
            Şimdilik geç
          </button>
        </div>
      </div>
    </div>
  );
};

export default UluBilgeModal;