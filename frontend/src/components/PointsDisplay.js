import React from 'react';
import './PointsDisplay.css';

const PointsDisplay = ({ points, streak, badges }) => {
  return (
    <div className="points-display-grid">
      <div className="points-card points-main">
        <div className="card-icon">⭐</div>
        <div className="card-content">
          <div className="card-label">Total Points</div>
          <div className="card-value">{points}</div>
        </div>
      </div>

      <div className="points-card streak-card">
        <div className="card-icon">🔥</div>
        <div className="card-content">
          <div className="card-label">Current Streak</div>
          <div className="card-value">{streak} day{streak !== 1 ? 's' : ''}</div>
        </div>
      </div>

      <div className="points-card badges-card">
        <div className="card-icon">🏆</div>
        <div className="card-content">
          <div className="card-label">Badges Earned</div>
          <div className="card-value">{badges.length}</div>
        </div>
      </div>
    </div>
  );
};

export default PointsDisplay;
