import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './TamilNaduCrops.css';

interface TamilNaduCropsProps {
  onClose: () => void;
}

const TamilNaduCrops: React.FC<TamilNaduCropsProps> = ({ onClose }) => {
  const [cropData, setCropData] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchTamilNaduData();
  }, []);

  const fetchTamilNaduData = async () => {
    try {
      console.log('Fetching Tamil Nadu crop data...');
      const response = await axios.get(`${API_BASE_URL}/api/dashboard/tamilnadu-crops`);
      console.log('Tamil Nadu response:', response.data);
      setCropData(response.data.tamilnadu_crops);
    } catch (error) {
      console.error('Failed to fetch Tamil Nadu data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCropIcon = (crop: string) => {
    const icons: { [key: string]: string } = {
      'rice': '🌾',
      'cotton': '🌿',
      'sugarcane': '🎋',
      'groundnut': '🥜',
      'turmeric': '🟡',
      'coconut': '🥥',
      'banana': '🍌',
      'chili': '🌶️',
      'onion': '🧅',
      'tapioca': '🍠',
      'mango': '🥭'
    };
    return icons[crop] || '🌱';
  };

  const getPercentageColor = (percentage: number) => {
    if (percentage >= 50) return 'high-percentage';
    if (percentage >= 30) return 'medium-percentage';
    return 'low-percentage';
  };

  if (loading) {
    return (
      <div className="modal-overlay">
        <div className="tn-crops-modal">
          <div className="loading">Loading Tamil Nadu crop data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay">
      <div className="tn-crops-modal">
        <div className="modal-header">
          <h2>🌾 Tamil Nadu - District Crop Distribution</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="tn-crops-content">
          <p className="description">
            Famous crops by district and their cultivation percentage in Tamil Nadu
          </p>

          {cropData.length > 0 ? (
            <div className="districts-grid">
              {cropData.map((district: any, index: number) => (
                <div key={index} className="district-crop-card">
                  <div className="district-header">
                    <h3>{district.district}</h3>
                    <span className="crop-icon">
                      {getCropIcon(district.dominant_crop)}
                    </span>
                  </div>

                  <div className="dominant-crop">
                    <div className="crop-name">
                      {district.dominant_crop.charAt(0).toUpperCase() + district.dominant_crop.slice(1)}
                    </div>
                    <div className={`percentage ${getPercentageColor(district.dominant_percentage)}`}>
                      {district.dominant_percentage}%
                    </div>
                  </div>

                  <div className="crop-breakdown">
                    <h4>Crop Distribution:</h4>
                    {Object.entries(district.crop_distribution).map(([crop, percentage]: [string, any]) => (
                      <div key={crop} className="crop-item">
                        <span className="crop-label">
                          {getCropIcon(crop)} {crop.charAt(0).toUpperCase() + crop.slice(1)}
                        </span>
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${percentage}%` }}
                          ></div>
                          <span className="progress-text">{percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="district-stats">
                    <div className="stat">
                      <span>Area: {(district.total_area / 1000).toFixed(0)}K ha</span>
                    </div>
                    <div className="stat">
                      <span>Productivity: {district.productivity_score}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-data">
              <p>No Tamil Nadu crop data available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TamilNaduCrops;