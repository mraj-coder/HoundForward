import React from 'react';
import './LeaderboardCard.css';

const LeaderboardCard = ({ leaderboardData, title }) => {
  return (
    <div className="leaderboard-card">
      <div className="leaderboard-header">
        <h3 className="leaderboard-title">🏅 {title}</h3>
      </div>

      <div className="leaderboard-list">
        {leaderboardData.map((entry, index) => (
          <div key={entry.id} className={`leaderboard-row ${index < 3 ? 'top-rank' : ''}`}>
            <div className="rank">
              {index === 0 && '🥇'}
              {index === 1 && '🥈'}
              {index === 2 && '🥉'}
              {index >= 3 && `#${index + 1}`}
            </div>
            <div className="entry-info">
              <div className="entry-name">{entry.name}</div>
              <div className="entry-detail">{entry.detail}</div>
            </div>
            <div className="entry-score">{entry.score}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeaderboardCard;
