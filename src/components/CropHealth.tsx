import React from 'react';
import './CropHealth.css';

interface CropHealthData {
  crop: string;
  ndvi_score: number;
  health_score: number;
  status: string;
  color: string;
  area_hectares: number;
  last_satellite_pass: string;
}

interface CropHealthProps {
  data: CropHealthData[];
}

const CropHealth: React.FC<CropHealthProps> = ({ data }) => {
  const getHealthIcon = (status: string) => {
    switch (status) {
      case 'Excellent': return '🟢';
      case 'Good': return '🟡';
      case 'Fair': return '🟠';
      case 'Poor': return '🔴';
      default: return '⚪';
    }
  };

  return (
    <div className="crop-health">
      <h2>🛰️ Crop Health Summary</h2>
      <p className="health-subtitle">Satellite NDVI Analysis</p>
      
      <div className="health-grid">
        {data.map((crop, index) => (
          <div key={index} className="health-card">
            <div className="health-header">
              <h3>{crop.crop.charAt(0).toUpperCase() + crop.crop.slice(1)}</h3>
              <span className="health-icon">{getHealthIcon(crop.status)}</span>
            </div>
            
            <div className="health-score">
              <div className="score-circle" style={{ borderColor: crop.color }}>
                <span className="score-value">{crop.health_score}</span>
                <span className="score-label">Health Score</span>
              </div>
            </div>
            
            <div className="health-details">
              <div className="detail-row">
                <span>NDVI:</span>
                <span>{crop.ndvi_score}</span>
              </div>
              <div className="detail-row">
                <span>Status:</span>
                <span className={`status ${crop.status.toLowerCase()}`}>{crop.status}</span>
              </div>
              <div className="detail-row">
                <span>Area:</span>
                <span>{crop.area_hectares} ha</span>
              </div>
            </div>
            
            <div className="satellite-info">
              <small>Last satellite pass: {new Date(crop.last_satellite_pass).toLocaleDateString()}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CropHealth;