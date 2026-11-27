import React, { useState } from 'react';
import HeaderCalendar from './components/HeaderCalendar';
import DailySelection from './components/DailySelection';
import JourneysAndTasks from './components/JourneysAndTasks';
import Widgets from './components/Widgets';
import FeedbackAndWidget from './components/FeedbackAndWidget';
import BottomNav from './components/BottomNav';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('today');

  return (
    <div className="app-container">
      <HeaderCalendar />

      {activeTab === 'today' && (
        <main className="dashboard-grid">
          {/* Sol Sütun: Günün Seçkisi & Yolculuklar */}
          <section className="grid-left">
            <DailySelection />
            <JourneysAndTasks />
          </section>

          {/* Sağ Sütun: Araçlar & Zikirmatik & Bize Yaz */}
          <section className="grid-right">
            <Widgets />
            <FeedbackAndWidget />
          </section>
        </main>
      )}

      {activeTab !== 'today' && (
        <div style={{ padding: '60px 20px', textAlign: 'center' }}>
          <h2>{activeTab.toUpperCase()} Sayfası</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Bu sayfa hazırlanıyor...</p>
        </div>
      )}

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;