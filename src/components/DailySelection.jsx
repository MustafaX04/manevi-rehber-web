import React, { useState } from 'react';
import AyetModal from './AyetModal';
import './DailySelection.css';

const DailySelection = () => {
  const [isAyetModalOpen, setIsAyetModalOpen] = useState(false);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Kur'an'dan bir ayet",
      subtitle: 'Zâriyât sûresi, 58. ayet',
      icon: '✨',
      completed: false,
    },
    {
      id: 2,
      title: 'Kalpten bir dua',
      subtitle: 'Rabbim, susturamadığım sesler v...',
      icon: '🤲',
      completed: false,
    },
    {
      id: 3,
      title: 'Dilinde bir zikir',
      subtitle: 'Kelime-i Şehadet',
      icon: '📿',
      completed: false,
    },
    {
      id: 4,
      title: 'Kıssadan hisse',
      subtitle: 'Günün hikayesini oku',
      icon: '📖',
      completed: false,
    },
  ]);

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleCardClick = (task) => {
    if (task.id === 1) {
      setIsAyetModalOpen(true);
    } else {
      toggleTask(task.id);
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="daily-selection-container">
      <div className="category-scroll">
        <button className="category-btn active-cat">📿 Zikirhane</button>
        <button className="category-btn">📚 Kütüphane</button>
        <button className="category-btn">⏳ Kronometre</button>
        <button className="category-btn">🔖 Kaydedilenler</button>
      </div>

      <div className="section-header">
        <span className="section-title">GÜNÜN ADIMLARI</span>
        <span className="section-count">{completedCount}/10</span>
      </div>
      <div className="progress-bar-bg">
        <div
          className="progress-bar-fill"
          style={{ width: `${(completedCount / 10) * 100}%` }}
        ></div>
      </div>

      <div className="section-header mt-20">
        <span className="section-title-large">Günün seçkisi</span>
        <span className="section-count">{completedCount}/8</span>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task-card ${task.completed ? 'completed' : ''}`}
            onClick={() => handleCardClick(task)}
          >
            <div className="task-left">
              <span className="task-icon">{task.icon}</span>
              <div className="task-info">
                <div className="task-title">{task.title}</div>
                <div className="task-subtitle">{task.subtitle}</div>
              </div>
            </div>
            <div className={`checkbox ${task.completed ? 'checked' : ''}`}>
              {task.completed && '✓'}
            </div>
          </div>
        ))}
      </div>

      <AyetModal
        isOpen={isAyetModalOpen}
        onClose={() => setIsAyetModalOpen(false)}
        onComplete={() => toggleTask(1)}
      />
    </div>
  );
};

export default DailySelection;