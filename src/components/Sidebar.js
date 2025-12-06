import React from 'react';
import './Sidebar.css';

function Sidebar({ onSelectPlayer }) {
  const musicPlayers = [
    { id: 1, name: 'Player 1' },
    { id: 2, name: 'Player 2' },
    { id: 3, name: 'Player 3' },
  ];

  return (
    <div className="sidebar">
      <h2>Music Players</h2>
      <ul>
        {musicPlayers.map((player) => (
          <li key={player.id} onClick={() => onSelectPlayer(player)}>
            {player.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;