import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import LeaderboardCard from '../components/LeaderboardCard';
import './GamificationPage.css';

const GamificationPage = () => {
  const { currentStreak, badges, totalPoints } = useContext(AppContext);

  const breedLeaderboard = [
    { id: 1, name: 'Golden Retrievers', detail: 'Breed Average', score: 86 },
    { id: 2, name: 'Labrador Retrievers', detail: 'Breed Average', score: 84 },
    { id: 3, name: 'German Shepherds', detail: 'Breed Average', score: 82 },
    { id: 4, name: 'Poodles', detail: 'Breed Average', score: 81 },
    { id: 5, name: 'Bulldogs', detail: 'Breed Average', score: 75 }
  ];

  const localLeaderboard = [
    { id: 1, name: 'Max (Golden Retriever)', detail: '45 uploads', score: 92 },
    { id: 2, name: 'Luna (Labrador)', detail: '38 uploads', score: 88 },
    { id: 3, name: 'Charlie (German Shepherd)', detail: '32 uploads', score: 85 },
    { id: 4, name: 'Bella (Poodle)', detail: '28 uploads', score: 83 },
    { id: 5, name: 'Rocky (Mixed)', detail: '25 uploads', score: 80 }
  ];

  const allBadges = [
    { name: 'First Upload', icon: '🎬', rarity: 'Common' },
    { name: 'Week Warrior', icon: '🔥', rarity: 'Uncommon' },
    { name: 'Health Hero', icon: '💪', rarity: 'Rare' },
    { name: 'Leaderboard Leader', icon: '👑', rarity: 'Epic' },
    { name: 'Milestone Maker', icon: '⭐', rarity: 'Rare' },
    { name: 'Consistency King', icon: '🏆', rarity: 'Epic' }
  ];

  return (
    <div className="gamification-page">
      <div className="container">
        <div className="gamification-header">
          <h1>🎮 Gamification Hub</h1>
          <p>Compete, achieve, and unlock rewards</p>
        </div>

        {/* Streak Section */}
        <section className="streak-section">
          <div className="streak-card">
            <div className="streak-icon">🔥</div>
            <div className="streak-content">
              <h2>Current Streak</h2>
              <p className="streak-number">{currentStreak} days</p>
              <p className="streak-message">
                {currentStreak >= 7
                  ? '🎉 Amazing streak! Keep it up!'
                  : currentStreak >= 3
                  ? '⭐ Great job! Keep uploading daily.'
                  : 'Start uploading daily to build a streak.'}
              </p>
            </div>
          </div>

          <div className="milestone-cards">
            <div className={`milestone ${currentStreak >= 7 ? 'unlocked' : ''}`}>
              <div className="milestone-icon">🥇</div>
              <p>7 Day</p>
              <p className="milestone-status">{currentStreak >= 7 ? '✅' : '🔒'}</p>
            </div>
            <div className={`milestone ${currentStreak >= 14 ? 'unlocked' : ''}`}>
              <div className="milestone-icon">⭐</div>
              <p>14 Day</p>
              <p className="milestone-status">{currentStreak >= 14 ? '✅' : '🔒'}</p>
            </div>
            <div className={`milestone ${currentStreak >= 30 ? 'unlocked' : ''}`}>
              <div className="milestone-icon">👑</div>
              <p>30 Day</p>
              <p className="milestone-status">{currentStreak >= 30 ? '✅' : '🔒'}</p>
            </div>
            <div className={`milestone ${currentStreak >= 100 ? 'unlocked' : ''}`}>
              <div className="milestone-icon">💎</div>
              <p>100 Day</p>
              <p className="milestone-status">{currentStreak >= 100 ? '✅' : '🔒'}</p>
            </div>
          </div>
        </section>

        {/* Badge Showcase */}
        <section className="badge-showcase">
          <h2>🏅 Badge Collection</h2>
          <p className="badge-subtitle">You have earned {badges.length} badges</p>
          <div className="badge-display">
            {allBadges.map((badge, idx) => (
              <div
                key={idx}
                className={`badge-item ${badges.includes(badge.name) ? 'earned' : 'locked'}`}
              >
                <div className="badge-icon-large">{badge.icon}</div>
                <p className="badge-title">{badge.name}</p>
                <p className="badge-rarity">{badge.rarity}</p>
                <p className="badge-earned">
                  {badges.includes(badge.name) ? '🎉' : '🔒'}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Leaderboards */}
        <section className="leaderboards-section">
          <h2>🏆 Leaderboards</h2>
          <div className="leaderboards-grid">
            <LeaderboardCard leaderboardData={breedLeaderboard} title="Breed Leaderboard" />
            <LeaderboardCard leaderboardData={localLeaderboard} title="Local Leaderboard" />
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <h2>📊 Your Stats</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-icon">⭐</span>
              <div>
                <p className="stat-label">Total Points</p>
                <p className="stat-value">{totalPoints}</p>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🎬</span>
              <div>
                <p className="stat-label">Uploads</p>
                <p className="stat-value">5</p>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">📈</span>
              <div>
                <p className="stat-label">Avg. Score</p>
                <p className="stat-value">84</p>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🏅</span>
              <div>
                <p className="stat-label">Badges</p>
                <p className="stat-value">{badges.length}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GamificationPage;
