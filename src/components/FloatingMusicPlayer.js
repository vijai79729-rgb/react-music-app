import React, { useState } from 'react';
import './FloatingMusicPlayer.css';

function FloatingMusicPlayer({ player, onClose }) {
  const [position, setPosition] = useState({ x: 100, y: 100 });
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const startDrag = (e) => {
    setDragging(true);
    setOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const onDrag = (e) => {
    if (dragging) {
      setPosition({
        x: e.clientX - offset.x,
        y: e.clientY - offset.y,
      });
    }
  };

  const endDrag = () => {
    setDragging(false);
  };

  return (
    <div
      className="floating-music-player"
      style={{ top: position.y, left: position.x }}
      onMouseMove={onDrag}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
    >
      <div className="drag-handle" onMouseDown={startDrag}></div>
      <div className="player-content">
        <h3>{player.name}</h3>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default FloatingMusicPlayer;