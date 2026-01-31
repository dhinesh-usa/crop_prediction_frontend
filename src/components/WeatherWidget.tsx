import React from 'react';
import './WeatherWidget.css';

interface WeatherData {
  current: {
    temperature: number;
    humidity: number;
    rainfall_today: number;
    wind_speed: number;
    condition: string;
    last_updated: string;
  };
  forecast: Array<{
    date: string;
    day: string;
    max_temp: number;
    min_temp: number;
    rainfall_chance: number;
    condition: string;
  }>;
  location: string;
}

interface WeatherWidgetProps {
  data: WeatherData | null;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ data }) => {
  console.log('Weather data received:', data); // Debug log
  
  if (!data || !data.current) {
    return (
      <div className="weather-widget">
        <h2>🌤️ Weather Conditions</h2>
        <div className="weather-loading">Loading weather data...</div>
      </div>
    );
  }

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'Sunny': return '☀️';
      case 'Partly Cloudy': return '⛅';
      case 'Cloudy': return '☁️';
      case 'Light Rain': 
      case 'Rain': return '🌧️';
      case 'Thunderstorm': return '⛈️';
      default: return '🌤️';
    }
  };

  return (
    <div className="weather-widget">
      <h2>🌤️ Weather Conditions</h2>
      <p className="weather-location">{data.location}</p>
      
      <div className="current-weather">
        <div className="current-main">
          <span className="weather-icon">{getWeatherIcon(data.current.condition)}</span>
          <div className="temperature">
            <span className="temp-value">{data.current.temperature}°C</span>
            <span className="condition">{data.current.condition}</span>
          </div>
        </div>
        
        <div className="weather-details">
          <div className="detail-item">
            <span className="detail-icon">💧</span>
            <span>Humidity: {data.current.humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">🌧️</span>
            <span>Rainfall: {data.current.rainfall_today}mm</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">💨</span>
            <span>Wind: {data.current.wind_speed} km/h</span>
          </div>
        </div>
      </div>
      
      <div className="weather-forecast">
        <h3>7-Day Forecast</h3>
        <div className="forecast-grid">
          {data.forecast.slice(0, 7).map((day, index) => (
            <div key={index} className="forecast-day">
              <span className="day-name">{day.day.slice(0, 3)}</span>
              <span className="forecast-icon">{getWeatherIcon(day.condition)}</span>
              <div className="temp-range">
                <span className="max-temp">{day.max_temp}°</span>
                <span className="min-temp">{day.min_temp}°</span>
              </div>
              <span className="rain-chance">{day.rainfall_chance}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;