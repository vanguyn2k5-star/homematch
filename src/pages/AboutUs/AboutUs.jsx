import React, { useState, useEffect } from 'react';
import { aboutService } from '../../services/aboutService';
import AboutHero from './components/AboutHero';
import AboutStory from './components/AboutStory';
import AboutStats from './components/AboutStats';
import AboutFeatures from './components/AboutFeatures';
import AboutTeam from './components/AboutTeam';
import './AboutUs.css';

const AboutUs = () => {
  const [stats, setStats] = useState({
    users: 0,
    designs: 0,
    architects: 0,
    cities: 0,
    satisfactionRate: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await aboutService.getStats();
      setStats(data);
    } catch (err) {
      console.error("Failed to fetch stats:", err);
      setError('Không thể tải số liệu thống kê.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchStats();
  }, []);

  return (
    <div className="about-page">
      <AboutHero stats={stats} loading={loading} />
      <AboutStory />
      <AboutStats stats={stats} loading={loading} error={error} onRetry={fetchStats} />
      <div className="about-features-container">
        <AboutFeatures />
      </div>
      <AboutTeam />
    </div>
  );
};

export default AboutUs;
