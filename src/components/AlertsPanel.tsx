import React from 'react';
import './AlertsPanel.css';

interface Alert {
  id: string;
  type: string;
  crop?: string;
  message: string;
  severity: string;
  timestamp: string;
}

interface AlertsPanelProps {
  data: Alert[];
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({ data }) => {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'price_surge': return '📈';
      case 'price_drop': return '📉';
      case 'weather_warning': return '⚠️';
      case 'crop_disease': return '🦠';
      case 'market_opportunity': return '💰';
      default: return '📢';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'high-severity';
      case 'medium': return 'medium-severity';
      case 'low': return 'low-severity';
      default: return 'info-severity';
    }
  };

  return (
    <div className="alerts-panel">
      <h2>🚨 Market Alerts</h2>
      
      {data.length === 0 ? (
        <div className="no-alerts">
          <span className="no-alerts-icon">✅</span>
          <p>No active alerts</p>
        </div>
      ) : (
        <div className="alerts-list">
          {data.map((alert) => (
            <div key={alert.id} className={`alert-item ${getSeverityColor(alert.severity)}`}>
              <div className="alert-header">
                <span className="alert-icon">{getAlertIcon(alert.type)}</span>
                <span className="alert-time">
                  {new Date(alert.timestamp).toLocaleTimeString()}
                </span>
              </div>
              
              <div className="alert-content">
                <p className="alert-message">{alert.message}</p>
                {alert.crop && (
                  <span className="alert-crop">Crop: {alert.crop}</span>
                )}
              </div>
              
              <div className="alert-severity">
                <span className={`severity-badge ${alert.severity}`}>
                  {alert.severity.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="alerts-footer">
        <small>Updates every 5 minutes</small>
      </div>
    </div>
  );
};

export default AlertsPanel;