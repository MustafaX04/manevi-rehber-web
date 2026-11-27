import React, { useState } from 'react';
import './JourneysAndTasks.css';

const JourneysAndTasks = () => {
  const [customTasks, setCustomTasks] = useState([]);
  const [recommended, setRecommended] = useState([
    { id: 1, title: 'Mülk sûresi', subtitle: 'Her gece · 67. sûre', icon: '📖' },
    { id: 2, title: 'Sabah Zikirleri', subtitle: 'Her sabah · 13 zikir', icon: '📿' },
  ]);

  const addCustomTask = () => {
    const taskName = prompt('Görev adı giriniz:');
    if (taskName) {
      setCustomTasks([...customTasks, { id: Date.now(), title: taskName, completed: false }]);
    }
  };

  const addRecommended = (item) => {
    setCustomTasks([...customTasks, { id: Date.now(), title: item.title, completed: false }]);
    setRecommended(recommended.filter((r) => r.id !== item.id));
  };

  const removeRecommended = (id) => {
    setRecommended(recommended.filter((r) => r.id !== id));
  };

  return (
    <div className="journeys-tasks-container">
      {/* Yolculuklar Bölümü */}
      <div className="section-title-large">Yolculuklar</div>
      <div className="journeys-list">
        <div className="journey-card">
          <div className="journey-thumb">🌴</div>
          <div className="journey-info">
            <div className="journey-title">Öfke ve Sükûnet Yolculuğu</div>
            <div className="journey-sub">1. gün · 7 günlük</div>
          </div>
          <div className="checkbox"></div>
        </div>

        <div className="journey-card">
          <div className="journey-thumb">🤍</div>
          <div className="journey-info">
            <div className="journey-title">Kalp Temizliği: Kıyas ve Hasetten Arınma</div>
            <div className="journey-sub">1. gün · 7 günlük</div>
          </div>
          <div className="checkbox"></div>
        </div>
      </div>

      {/* Kendi Görevlerim Bölümü */}
      <div className="section-title-large mt-20">Kendi görevlerim</div>
      
      {customTasks.map((task) => (
        <div key={task.id} className="custom-task-item">
          <span>{task.title}</span>
          <div className="checkbox"></div>
        </div>
      ))}

      <button className="add-task-btn" onClick={addCustomTask}>
        <span className="plus-icon">+</span> Görev ekle
      </button>

      {/* Önerilen Bölümü */}
      {recommended.length > 0 && (
        <div className="recommended-box">
          <div className="recommended-tag">ÖNERİLEN</div>
          {recommended.map((item) => (
            <div key={item.id} className="recommended-item">
              <div className="rec-left">
                <span className="rec-icon">{item.icon}</span>
                <div>
                  <div className="rec-title">{item.title}</div>
                  <div className="rec-sub">{item.subtitle}</div>
                </div>
              </div>
              <div className="rec-actions">
                <button className="rec-btn add" onClick={() => addRecommended(item)}>+</button>
                <button className="rec-btn remove" onClick={() => removeRecommended(item.id)}>×</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Geleneksel Ayraç Motif */}
      <div className="divider">
        <div className="divider-line"></div>
        <div className="divider-motif">❖</div>
        <div className="divider-line"></div>
      </div>
    </div>
  );
};

export default JourneysAndTasks;