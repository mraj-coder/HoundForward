import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const steps = [
    {
      number: '1',
      title: 'Create Dog Profile',
      description: 'Set up your dog\'s profile with breed, age, and health information',
      icon: '🐕'
    },
    {
      number: '2',
      title: 'Upload Video',
      description: 'Record and upload a video of your dog walking naturally',
      icon: '📹'
    },
    {
      number: '3',
      title: 'Get Insights',
      description: 'Receive a comprehensive health analysis and recommendations',
      icon: '📊'
    },
    {
      number: '4',
      title: 'Track Progress',
      description: 'Monitor trends, earn rewards, and compete on leaderboards',
      icon: '🎯'
    }
  ];

  const features = [
    {
      title: 'Gait Health Score',
      description: 'AI-powered analysis of your dog\'s walking pattern for early detection of health issues',
      emoji: '⭐'
    },
    {
      title: 'Smart Reports',
      description: 'Detailed health insights you can share with your veterinarian',
      emoji: '📄'
    },
    {
      title: 'Gamification',
      description: 'Earn points, badges, and compete globally with other dog owners',
      emoji: '🏆'
    },
    {
      title: 'Real-time Monitoring',
      description: 'Track your dog\'s health trends over time with visual dashboards',
      emoji: '📈'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">🐕 Hound Forward</h1>
          <p className="hero-subtitle">
            Canine Health Intelligence Platform
          </p>
          <p className="hero-description">
            Monitor your dog's health through advanced gait analysis. Get insights,
            earn rewards, and keep your furry friend healthy.
          </p>
          <Link to="/profile" className="btn btn-primary btn-large">
            🚀 Start Upload
          </Link>
        </div>
        <div className="hero-illustration">
          <div className="illustration-circle">🐕‍🦺</div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-grid">
            {steps.map((step) => (
              <div key={step.number} className="step-card">
                <div className="step-icon">{step.icon}</div>
                <div className="step-number">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Key Features</h2>
          <div className="features-grid">
            {features.map((feature, idx) => (
              <div key={idx} className="feature-card">
                <div className="feature-icon">{feature.emoji}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gait Health Score Section */}
      <section className="score-section">
        <div className="container">
          <div className="score-content">
            <div className="score-visual">
              <div className="score-example">
                <div className="score-display">85</div>
                <div className="score-label">Gait Health Score</div>
              </div>
            </div>
            <div className="score-text">
              <h2>What is Gait Health Score?</h2>
              <p>
                Our proprietary algorithm analyzes your dog's walking pattern to identify
                potential joint, muscle, or neurological issues early. A higher score
                indicates better overall gait health.
              </p>
              <ul className="score-benefits">
                <li>✅ Early detection of health issues</li>
                <li>✅ Track improvements over time</li>
                <li>✅ Shareable reports for veterinarians</li>
                <li>✅ Personalized recommendations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Take the first step toward monitoring your dog's health today.</p>
          <Link to="/profile" className="btn btn-primary btn-large">
            Create Dog Profile
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
