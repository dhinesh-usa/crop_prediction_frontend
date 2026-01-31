import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './TopDistricts.css';

interface TopDistrictsProps {
  onClose: () => void;
}

const TopDistricts: React.FC<TopDistrictsProps> = ({ onClose }) => {
  const [state, setState] = useState('');
  const [crop, setCrop] = useState('');
  const [topDistricts, setTopDistricts] = useState([]);
  const [loading, setLoading] = useState(false);

  const statesList = [
    'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'Uttar Pradesh',
    'West Bengal', 'Rajasthan', 'Punjab', 'Haryana', 'Kerala',
    'Andhra Pradesh', 'Telangana', 'Madhya Pradesh', 'Bihar', 'Odisha'
  ];
  const crops = [
    'wheat', 'rice', 'corn', 'cotton', 'sugarcane', 'soybean', 'barley', 'bajra', 'jowar',
    'mustard', 'groundnut', 'sesame', 'sunflower', 'safflower', 'castor', 'linseed', 'niger',
    'coconut', 'areca', 'cardamom', 'black_pepper', 'turmeric', 'coriander', 'cumin', 'fennel'
  ];

  const API_BASE_URL = 'http://localhost:5000';

  const fetchTopDistricts = async () => {
    if (!state || !crop) return;
    
    setLoading(true);
    try {
      console.log('Fetching top districts for:', state, crop);
      const response = await axios.get(`${API_BASE_URL}/api/dashboard/top-districts?state=${state}&crop=${crop}`);
      console.log('Top districts response:', response.data);
      setTopDistricts(response.data.top_districts);
    } catch (error) {
      console.error('Failed to fetch top districts:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? '📈' : '📉';
  };

  return (
    <div className="modal-overlay">
      <div className="top-districts-modal">
        <div className="modal-header">
          <h2>🏆 Top Districts by Price</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="selection-form">
          <div className="form-row">
            <select value={state} onChange={(e) => setState(e.target.value)}>
              <option value="">Select State</option>
              {statesList.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            
            <select value={crop} onChange={(e) => setCrop(e.target.value)}>
              <option value="">Select Crop</option>
              {crops.map(c => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
            
            <button onClick={fetchTopDistricts} disabled={!state || !crop || loading}>
              {loading ? 'Loading...' : 'Get Top Districts'}
            </button>
          </div>
        </div>

        {topDistricts.length > 0 ? (
          <div className="districts-results">
            <h3>Top 5 Districts for {crop} in {state}</h3>
            <div className="districts-list">
              {topDistricts.map((district: any, index: number) => (
                <div key={index} className="district-card">
                  <div className="rank-badge">#{index + 1}</div>
                  <div className="district-info">
                    <h4>{district.district}</h4>
                    <div className="price-info">
                      <span className="price">₹{district.current_price}/kg</span>
                      <span className={`change ${district.trend}`}>
                        {getTrendIcon(district.trend)} {district.price_change > 0 ? '+' : ''}{district.price_change}%
                      </span>
                    </div>
                    <div className="market-info">
                      <span>Volume: {district.market_volume} tons</span>
                      <span>Updated: {new Date(district.last_updated).toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          state && crop && !loading && (
            <div className="no-results">
              <p>No data available for {crop} in {state}</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default TopDistricts;