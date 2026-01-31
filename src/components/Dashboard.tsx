import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MarketRates from './MarketRates';
import CropHealth from './CropHealth';
import AlertsPanel from './AlertsPanel';
import TopDistricts from './TopDistricts';
import TamilNaduCrops from './TamilNaduCrops';
import './Dashboard.css';

interface DashboardProps {
  onNavigateToPredictions: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigateToPredictions }) => {
  const [marketRates, setMarketRates] = useState([]);
  const [cropHealth, setCropHealth] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTopDistricts, setShowTopDistricts] = useState(false);
  const [showTamilNaduCrops, setShowTamilNaduCrops] = useState(false);

  const API_BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [marketRes, healthRes, alertsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/api/dashboard/market-rates`),
        axios.get(`${API_BASE_URL}/api/dashboard/crop-health`),
        axios.get(`${API_BASE_URL}/api/dashboard/alerts`)
      ]);

      setMarketRates(marketRes.data.market_rates);
      setCropHealth(healthRes.data.crop_health);
      setAlerts(alertsRes.data.alerts);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Loading Dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>🌾 Farm Dashboard</h1>
        <p>Real-time monitoring and market insights</p>
        <div className="header-buttons">
          <button 
            className="predictions-button"
            onClick={onNavigateToPredictions}
          >
            📊 View Crop Predictions
          </button>
          <button 
            className="top-districts-button"
            onClick={() => setShowTopDistricts(true)}
          >
            🏆 Top Districts by Price
          </button>
          <button 
            className="tn-crops-button"
            onClick={() => setShowTamilNaduCrops(true)}
          >
            🌾 Tamil Nadu Crops
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section market-section">
          <MarketRates data={marketRates} />
        </div>

        <div className="dashboard-section health-section">
          <CropHealth data={cropHealth} />
        </div>

        <div className="dashboard-section alerts-section">
          <AlertsPanel data={alerts} />
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Active Crops</h3>
          <span className="stat-value">{cropHealth.length}</span>
        </div>
        <div className="stat-card">
          <h3>Market Updates</h3>
          <span className="stat-value">{marketRates.length}</span>
        </div>
        <div className="stat-card">
          <h3>Active Alerts</h3>
          <span className="stat-value">{alerts.length}</span>
        </div>
      </div>
      
      {showTopDistricts && (
        <TopDistricts onClose={() => setShowTopDistricts(false)} />
      )}
      
      {showTamilNaduCrops && (
        <TamilNaduCrops onClose={() => setShowTamilNaduCrops(false)} />
      )}
    </div>
  );
};

export default Dashboard;