import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import CropForm from './components/CropForm';
import PredictionChart from './components/PredictionChart';
import EventsPanel from './components/EventsPanel';
import './App.css';

interface PredictionData {
  state: string;
  district: string;
  city: string;
  crop: string;
  year: number;
  current_month: number;
  demand_data: Array<{
    month: number;
    value: number;
    percentage: number;
    is_historical: boolean;
    event: string | null;
  }>;
  price_data: Array<{
    month: number;
    value: number;
    percentage: number;
    is_historical: boolean;
    event: string | null;
  }>;
  base_demand: number;
  base_price: number;
  last_updated: string;
}

interface Event {
  id: string;
  name: string;
  type: string;
  impact: number;
  affected_regions: string[];
  affected_crops: string[];
  description: string;
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard' | 'predictions'>('dashboard');
  const [predictionData, setPredictionData] = useState<PredictionData | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = 'http://localhost:5000';

  const fetchPrediction = async (state: string, district: string, city: string, crop: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/predict`, {
        state,
        district,
        city,
        crop
      });
      setPredictionData(response.data.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch prediction');
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/events`);
      setEvents(response.data.events);
    } catch (err) {
      console.error('Failed to fetch events:', err);
    }
  };

  const handleManualAdjust = async (month: number, demandChange: number, priceChange: number) => {
    if (!predictionData) return;
    
    try {
      const response = await axios.post(`${API_BASE_URL}/api/manual_adjust`, {
        state: predictionData.state,
        district: predictionData.district,
        city: predictionData.city,
        crop: predictionData.crop,
        month,
        demand_change: demandChange,
        price_change: priceChange
      });
      setPredictionData(response.data.data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to apply adjustment');
    }
  };

  useEffect(() => {
    fetchEvents();
    const interval = setInterval(fetchEvents, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      {currentView === 'dashboard' ? (
        <Dashboard onNavigateToPredictions={() => setCurrentView('predictions')} />
      ) : (
        <>
          <header className="App-header">
            <button 
              className="back-button"
              onClick={() => setCurrentView('dashboard')}
            >
              ← Back to Dashboard
            </button>
            <h1>🌾 Crop Prediction Dashboard</h1>
            <p>AI-based crop demand forecasting and price prediction system</p>
          </header>

          <main className="main-content">
            <div className="form-section">
              <CropForm onSubmit={fetchPrediction} loading={loading} />
              {error && <div className="error-message">{error}</div>}
            </div>

            {predictionData && (
              <div className="charts-section">
                <PredictionChart 
                  data={predictionData} 
                  onManualAdjust={handleManualAdjust}
                />
              </div>
            )}

            <div className="events-section">
              <EventsPanel events={events} />
            </div>
          </main>
        </>
      )}
    </div>
  );
};

export default App;