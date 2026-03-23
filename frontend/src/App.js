import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import DogProfilePage from './pages/DogProfilePage';
import VideoUploadPage from './pages/VideoUploadPage';
import HealthReportPage from './pages/HealthReportPage';
import RewardSystemPage from './pages/RewardSystemPage';
import GamificationPage from './pages/GamificationPage';
import DashboardPage from './pages/DashboardPage';
import './styles/globals.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/profile" element={<DogProfilePage />} />
          <Route path="/upload" element={<VideoUploadPage />} />
          <Route path="/report" element={<HealthReportPage />} />
          <Route path="/rewards" element={<RewardSystemPage />} />
          <Route path="/gamification" element={<GamificationPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
