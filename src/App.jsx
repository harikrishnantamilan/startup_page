import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Roadmap from './components/Roadmap';
import Checklist from './components/Checklist';
import Dashboard from './components/Dashboard';
import AIAssistant from './components/AIAssistant';
import { checklistData } from './data/checklist_data';

function App() {
  const [currentPhaseId, setCurrentPhaseId] = useState(checklistData[0].id);
  const [completedItems, setCompletedItems] = useState({});
  const [showHero, setShowHero] = useState(true);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('startupos-progress');
    if (saved) {
      setCompletedItems(JSON.parse(saved));
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('startupos-progress', JSON.stringify(completedItems));
  }, [completedItems]);

  const toggleItem = (id) => {
    setCompletedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleStart = () => {
    setShowHero(false);
    // Smooth scroll to roadmap
    const el = document.getElementById('roadmap');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      <Navbar />

      {showHero && <Hero onStart={handleStart} />}

      <main style={{ paddingBottom: '100px' }}>
        <Roadmap
          currentPhaseId={currentPhaseId}
          onSelectPhase={setCurrentPhaseId}
          completedItems={completedItems}
        />

        <Checklist
          activePhaseId={currentPhaseId}
          completedItems={completedItems}
          toggleItem={toggleItem}
        />

        <Dashboard completedItems={completedItems} />
      </main>

      <AIAssistant />
    </div>
  );
}

export default App;
