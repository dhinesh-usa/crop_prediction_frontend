import React, { useState, useEffect } from 'react';
import './CropForm.css';

interface CropFormProps {
  onSubmit: (state: string, district: string, city: string, crop: string) => void;
  loading: boolean;
}

const CropForm: React.FC<CropFormProps> = ({ onSubmit, loading }) => {
  const [state, setState] = useState('');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [crop, setCrop] = useState('');
  const [districts, setDistricts] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);

  const states = [
    'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'Uttar Pradesh',
    'West Bengal', 'Rajasthan', 'Punjab', 'Haryana', 'Kerala'
  ];

  const stateDistricts: { [key: string]: string[] } = {
    'Maharashtra': ['Mumbai', 'Pune', 'Nashik', 'Nagpur', 'Aurangabad'],
    'Karnataka': ['Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Erode'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Allahabad'],
    'West Bengal': ['Kolkata', 'Howrah', 'Darjeeling', 'Malda', 'Siliguri'],
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Bikaner'],
    'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda'],
    'Haryana': ['Gurgaon', 'Faridabad', 'Panipat', 'Ambala', 'Hisar'],
    'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam']
  };

  const districtCities: { [key: string]: string[] } = {
    'Mumbai': ['Mumbai City', 'Thane', 'Kalyan', 'Navi Mumbai', 'Vasai'],
    'Chennai': ['Chennai City', 'Tambaram', 'Avadi', 'Chrompet', 'Pallavaram'],
    'Bangalore': ['Bangalore City', 'Whitefield', 'Electronic City', 'Koramangala', 'Indiranagar']
  };

  const crops = ['wheat', 'rice', 'corn', 'cotton', 'sugarcane', 'soybean'];

  useEffect(() => {
    if (state) {
      setDistricts(stateDistricts[state] || []);
      setDistrict('');
      setCity('');
    }
  }, [state]);

  useEffect(() => {
    if (district) {
      setCities(districtCities[district] || [district + ' City']);
      setCity('');
    }
  }, [district]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (state && district && city && crop) {
      onSubmit(state, district, city, crop);
    }
  };

  return (
    <div className="crop-form">
      <h2>Get Crop Predictions</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="state">State:</label>
          <select
            id="state"
            value={state}
            onChange={(e) => setState(e.target.value)}
            required
          >
            <option value="">Select State</option>
            {states.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="district">District:</label>
          <select
            id="district"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            required
            disabled={!state}
          >
            <option value="">Select District</option>
            {districts.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="city">City:</label>
          <select
            id="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            disabled={!district}
          >
            <option value="">Select City</option>
            {cities.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="crop">Crop:</label>
          <select
            id="crop"
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            required
          >
            <option value="">Select Crop</option>
            {crops.map(c => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
        </div>

        <button type="submit" disabled={loading || !state || !district || !city || !crop}>
          {loading ? 'Loading...' : 'Get Predictions'}
        </button>
      </form>
    </div>
  );
};

export default CropForm;