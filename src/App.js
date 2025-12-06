import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import FloatingMusicPlayer from './components/FloatingMusicPlayer';
import './App.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const openMusicPlayer = (player) => {
    setSelectedPlayer(player);
  };

  const closeMusicPlayer = () => {
    setSelectedPlayer(null);
  };

  return (
    <div className="app">
      <button className="sidebar-toggle" onClick={toggleSidebar}>Toggle Sidebar</button>
      {isSidebarOpen && <Sidebar onSelectPlayer={openMusicPlayer} />}
      {selectedPlayer && (
        <FloatingMusicPlayer
          player={selectedPlayer}
          onClose={closeMusicPlayer}
        />
      )}
    </div>
  );
}

export default App;