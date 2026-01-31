import React, { useState } from 'react';
import './ManualAdjustment.css';

interface ManualAdjustmentProps {
  onClose: () => void;
  onAdjust: (month: number, demandChange: number, priceChange: number) => void;
  selectedMonth: number | null;
}

const ManualAdjustment: React.FC<ManualAdjustmentProps> = ({ onClose, onAdjust, selectedMonth }) => {
  const [month, setMonth] = useState(selectedMonth || 1);
  const [demandChange, setDemandChange] = useState(0);
  const [priceChange, setPriceChange] = useState(0);

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                     'July', 'August', 'September', 'October', 'November', 'December'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdjust(month, demandChange, priceChange);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="manual-adjustment">
        <div className="modal-header">
          <h3>Manual Adjustment</h3>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="month">Month:</label>
            <select
              id="month"
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
            >
              {monthNames.map((name, index) => (
                <option key={index + 1} value={index + 1}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="demandChange">Demand Change (%):</label>
            <input
              type="number"
              id="demandChange"
              value={demandChange}
              onChange={(e) => setDemandChange(Number(e.target.value))}
              step="0.1"
              placeholder="e.g., 15.5 for +15.5% or -10.2 for -10.2%"
            />
          </div>

          <div className="form-group">
            <label htmlFor="priceChange">Price Change (%):</label>
            <input
              type="number"
              id="priceChange"
              value={priceChange}
              onChange={(e) => setPriceChange(Number(e.target.value))}
              step="0.1"
              placeholder="e.g., -8.2 for -8.2% or 12.5 for +12.5%"
            />
          </div>

          <div className="button-group">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">Apply Adjustment</button>
          </div>
        </form>

        <div className="adjustment-info">
          <p><strong>Note:</strong> This is for prototype demonstration. Changes will be applied to the selected month's predictions.</p>
        </div>
      </div>
    </div>
  );
};

export default ManualAdjustment;