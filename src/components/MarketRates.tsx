import React from 'react';
import './MarketRates.css';

interface MarketRate {
  crop: string;
  current_price: number;
  price_change: number;
  trend: string;
  market: string;
  last_updated: string;
}

interface MarketRatesProps {
  data: MarketRate[];
}

const MarketRates: React.FC<MarketRatesProps> = ({ data }) => {
  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? '📈' : '📉';
  };

  const getTrendColor = (change: number) => {
    return change > 0 ? 'positive' : 'negative';
  };

  return (
    <div className="market-rates">
      <h2>🏪 Live Market Rates</h2>
      <div className="rates-grid">
        {data.map((rate, index) => (
          <div key={index} className="rate-card">
            <div className="rate-header">
              <h3>{rate.crop.charAt(0).toUpperCase() + rate.crop.slice(1)}</h3>
              <span className="trend-icon">{getTrendIcon(rate.trend)}</span>
            </div>
            <div className="rate-price">
              <span className="current-price">₹{rate.current_price}/kg</span>
              <span className={`price-change ${getTrendColor(rate.price_change)}`}>
                {rate.price_change > 0 ? '+' : ''}{rate.price_change.toFixed(2)}%
              </span>
            </div>
            <div className="rate-info">
              <small>{rate.market}</small>
              <small>{new Date(rate.last_updated).toLocaleTimeString()}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketRates;