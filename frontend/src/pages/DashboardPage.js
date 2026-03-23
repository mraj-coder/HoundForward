import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import './DashboardPage.css';

const DashboardPage = () => {
  const { totalPoints, currentStreak, uploads } = useContext(AppContext);
  const [filterBreed, setFilterBreed] = useState('all');

  // Mock data for charts
  const healthTrends = [
    { date: 'Mon', score: 78 },
    { date: 'Tue', score: 80 },
    { date: 'Wed', score: 82 },
    { date: 'Thu', score: 85 },
    { date: 'Fri', score: 88 },
    { date: 'Sat', score: 90 },
    { date: 'Sun', score: 88 }
  ];

  const breedComparison = [
    { breed: 'Your Dog', score: 88 },
    { breed: 'Breed Avg', score: 85 },
    { breed: 'Age Group', score: 83 },
    { breed: 'Global Avg', score: 80 }
  ];

  const activityInsights = [
    { label: 'Total Uploads', value: uploads.length, icon: '📹' },
    { label: 'Avg Score', value: '84', icon: '📊' },
    { label: 'Best Score', value: '92', icon: '⭐' },
    { label: 'Days Active', value: '12', icon: '🔥' }
  ];

  const SimpleLineChart = ({ data }) => {
    const maxScore = 100;
    const minScore = 0;
    const range = maxScore - minScore;

    const points = data.map((item, idx) => {
      const x = (idx / (data.length - 1)) * 100;
      const y = 100 - ((item.score - minScore) / range) * 100;
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg viewBox="0 0 500 200" className="line-chart">
        {/* Grid */}
        <line x1="0" y1="150" x2="500" y2="150" stroke="#e5e7eb" strokeWidth="1" />
        <line x1="0" y1="100" x2="500" y2="100" stroke="#e5e7eb" strokeWidth="1" />
        <line x1="0" y1="50" x2="500" y2="50" stroke="#e5e7eb" strokeWidth="1" />

        {/* Axis */}
        <line x1="0" y1="0" x2="0" y2="160" stroke="#1f2937" strokeWidth="2" />
        <line x1="0" y1="160" x2="500" y2="160" stroke="#1f2937" strokeWidth="2" />

        {/* Line */}
        <polyline
          points={points}
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />

        {/* Data Points */}
        {data.map((item, idx) => {
          const x = (idx / (data.length - 1)) * 500;
          const y = 160 - ((item.score - minScore) / range) * 160;
          return (
            <circle key={idx} cx={x} cy={y} r="4" fill="#10b981" />
          );
        })}

        {/* Labels */}
        {data.map((item, idx) => {
          const x = (idx / (data.length - 1)) * 500;
          return (
            <text key={`label-${idx}`} x={x} y="180" textAnchor="middle" fontSize="12" fill="#6b7280">
              {item.date}
            </text>
          );
        })}
      </svg>
    );
  };

  const SimpleBarChart = ({ data }) => {
    const maxScore = 100;
    const barWidth = 100;
    const barSpacing = 20;

    return (
      <svg viewBox="0 0 500 250" className="bar-chart">
        {/* Grid */}
        <line x1="0" y1="200" x2="500" y2="200" stroke="#e5e7eb" strokeWidth="1" />
        <line x1="0" y1="100" x2="500" y2="100" stroke="#e5e7eb" strokeWidth="1" />

        {/* Axis */}
        <line x1="0" y1="0" x2="0" y2="210" stroke="#1f2937" strokeWidth="2" />
        <line x1="0" y1="210" x2="500" y2="210" stroke="#1f2937" strokeWidth="2" />

        {/* Bars */}
        {data.map((item, idx) => {
          const x = idx * (barWidth + barSpacing) + 20;
          const height = (item.score / maxScore) * 180;
          const y = 200 - height;

          const colors = ['#10b981', '#06b6d4', '#f59e0b', '#ef4444'];

          return (
            <g key={idx}>
              <rect x={x} y={y} width={barWidth} height={height} fill={colors[idx]} rx="4" />
              <text
                x={x + barWidth / 2}
                y={y - 10}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#1f2937"
              >
                {item.score}
              </text>
              <text
                x={x + barWidth / 2}
                y="230"
                textAnchor="middle"
                fontSize="11"
                fill="#6b7280"
              >
                {item.breed.substring(0, 8)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <h1>📊 Dashboard</h1>
          <p>Your dog's health overview and insights</p>
        </div>

        {/* Quick Stats */}
        <section className="quick-stats">
          <div className="stat-card quick-stat">
            <span className="stat-icon">⭐</span>
            <div className="stat-info">
              <p className="stat-label">Total Points</p>
              <p className="stat-value">{totalPoints}</p>
            </div>
          </div>
          <div className="stat-card quick-stat">
            <span className="stat-icon">🔥</span>
            <div className="stat-info">
              <p className="stat-label">Current Streak</p>
              <p className="stat-value">{currentStreak} days</p>
            </div>
          </div>
          <div className="stat-card quick-stat">
            <span className="stat-icon">📹</span>
            <div className="stat-info">
              <p className="stat-label">Uploads</p>
              <p className="stat-value">{uploads.length}</p>
            </div>
          </div>
          <div className="stat-card quick-stat">
            <span className="stat-icon">📈</span>
            <div className="stat-info">
              <p className="stat-label">Avg Score</p>
              <p className="stat-value">84</p>
            </div>
          </div>
        </section>

        {/* Activity Insights */}
        <section className="activity-section">
          <h2>🎯 Activity Insights</h2>
          <div className="insights-grid">
            {activityInsights.map((insight, idx) => (
              <div key={idx} className="insight-card">
                <span className="insight-icon">{insight.icon}</span>
                <p className="insight-label">{insight.label}</p>
                <p className="insight-value">{insight.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Charts Section */}
        <section className="charts-section">
          <div className="chart-card">
            <h3 className="chart-title">📈 Health Score Trends (7 Days)</h3>
            <SimpleLineChart data={healthTrends} />
          </div>

          <div className="chart-card">
            <h3 className="chart-title">📊 Breed Comparison</h3>
            <SimpleBarChart data={breedComparison} />
          </div>
        </section>

        {/* Filters and Recent Activity */}
        <section className="activity-list-section">
          <div className="section-header">
            <h2>🚀 Recent Uploads</h2>
            <div className="filters">
              <select
                value={filterBreed}
                onChange={(e) => setFilterBreed(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Breeds</option>
                <option value="golden">Golden Retriever</option>
                <option value="lab">Labrador</option>
              </select>
            </div>
          </div>

          {uploads.length > 0 ? (
            <div className="uploads-grid">
              {uploads.map((upload, idx) => (
                <div key={idx} className="upload-card">
                  <div className="upload-date">
                    {new Date(upload.date).toLocaleDateString()}
                  </div>
                  <div className="upload-score">
                    <span className="score-number">{upload.healthScore}</span>
                    <span className="score-max">/100</span>
                  </div>
                  <div className="upload-trend">{upload.trend}</div>
                  <div className="upload-details">
                    Status: <strong>{upload.breedMatch ? '✅ Verified' : '⚠️ Review'}</strong>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No uploads yet. Start by uploading your first video!</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default DashboardPage;
