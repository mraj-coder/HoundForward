import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import PointsDisplay from '../components/PointsDisplay';
import './RewardSystemPage.css';

const RewardSystemPage = () => {
  const { totalPoints, currentStreak, badges } = useContext(AppContext);

  const rewards = [
    { id: 1, name: 'Premium Dog Food Discount', points: 500, emoji: '🍖' },
    { id: 2, name: 'Vet Check-up Coupon', points: 750, emoji: '🏥' },
    { id: 3, name: 'Dog Toy Bundle', points: 300, emoji: '🎾' },
    { id: 4, name: 'Health Insurance Discount', points: 1000, emoji: '💳' },
    { id: 5, name: 'Training Session', points: 400, emoji: '🎓' },
    { id: 6, name: 'Pet Grooming Service', points: 600, emoji: '✨' }
  ];

  const availableBadges = [
    { name: 'First Upload', description: 'Upload your first video', earned: badges.includes('First Upload'), icon: '🎬' },
    { name: 'Week Warrior', description: '7-day upload streak', earned: badges.includes('Week Warrior'), icon: '🔥' },
    { name: 'Health Hero', description: 'Reach 85+ health score', earned: badges.includes('Health Hero'), icon: '💪' },
    { name: 'Leaderboard Leader', description: 'Top 10% contributor', earned: badges.includes('Leaderboard Leader'), icon: '👑' },
    { name: 'Milestone Maker', description: '50 uploads', earned: badges.includes('Milestone Maker'), icon: '⭐' },
    { name: 'Consistency King', description: '30-day streak', earned: badges.includes('Consistency King'), icon: '🏆' }
  ];

  const bonusPoints = [
    { title: 'Profile Completion Bonus', points: 50, completed: true },
    { title: '7-Day Streak Bonus', points: 100, completed: currentStreak >= 7 },
    { title: '10 Uploads Milestone', points: 150, completed: false }
  ];

  return (
    <div className="reward-system-page">
      <div className="container">
        <div className="reward-header">
          <h1>🎁 Reward System</h1>
          <p>Earn points and unlock amazing rewards</p>
        </div>

        {/* Points Overview */}
        <PointsDisplay points={totalPoints} streak={currentStreak} badges={badges} />

        {/* Bonus Points */}
        <section className="bonus-section">
          <h2>🌟 Bonus Points Opportunities</h2>
          <div className="bonus-grid">
            {bonusPoints.map((bonus, idx) => (
              <div key={idx} className={`bonus-card ${bonus.completed ? 'completed' : 'pending'}`}>
                <div className="bonus-status">
                  {bonus.completed ? '✅' : '🔒'}
                </div>
                <div className="bonus-content">
                  <h3>{bonus.title}</h3>
                  <p>+{bonus.points} points</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Badges Section */}
        <section className="badges-section">
          <h2>🏅 Achievements & Badges</h2>
          <div className="badges-grid">
            {availableBadges.map((badge, idx) => (
              <div key={idx} className={`badge-card ${badge.earned ? 'earned' : 'locked'}`}>
                <div className="badge-icon">{badge.icon}</div>
                <h3 className="badge-name">{badge.name}</h3>
                <p className="badge-description">{badge.description}</p>
                <div className="badge-status">
                  {badge.earned ? '🎉 Earned' : '🔒 Locked'}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rewards Marketplace */}
        <section className="marketplace-section">
          <h2>🛍️ Rewards Marketplace</h2>
          <div className="marketplace-note">
            <p>Redeem your points for amazing rewards and discounts</p>
          </div>
          <div className="rewards-grid">
            {rewards.map((reward) => (
              <div key={reward.id} className={`reward-card ${totalPoints >= reward.points ? 'available' : 'unavailable'}`}>
                <div className="reward-emoji">{reward.emoji}</div>
                <h4 className="reward-name">{reward.name}</h4>
                <div className="reward-points">
                  <span className="points-required">{reward.points} points</span>
                </div>
                <button
                  className="btn btn-small"
                  style={{
                    backgroundColor: totalPoints >= reward.points ? '#10b981' : '#d1d5db',
                    color: totalPoints >= reward.points ? 'white' : '#6b7280',
                    cursor: totalPoints >= reward.points ? 'pointer' : 'not-allowed'
                  }}
                  disabled={totalPoints < reward.points}
                >
                  {totalPoints >= reward.points ? 'Redeem' : 'Locked'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Points Earning Guide */}
        <section className="guide-section">
          <h2>💡 How to Earn More Points</h2>
          <div className="guide-grid">
            <div className="guide-card">
              <span className="guide-icon">📹</span>
              <h3>Upload Videos</h3>
              <p>+10 points per upload</p>
            </div>
            <div className="guide-card">
              <span className="guide-icon">🔥</span>
              <h3>Build Streaks</h3>
              <p>Bonus points for daily uploads</p>
            </div>
            <div className="guide-card">
              <span className="guide-icon">🏆</span>
              <h3>Earn Badges</h3>
              <p>Extra points for achievements</p>
            </div>
            <div className="guide-card">
              <span className="guide-icon">🚀</span>
              <h3>Share Results</h3>
              <p>Referral and sharing bonuses</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RewardSystemPage;
