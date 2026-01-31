import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import ManualAdjustment from './ManualAdjustment';
import './PredictionChart.css';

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

interface PredictionChartProps {
  data: PredictionData;
  onManualAdjust: (month: number, demandChange: number, priceChange: number) => void;
}

const PredictionChart: React.FC<PredictionChartProps> = ({ data, onManualAdjust }) => {
  const [showAdjustment, setShowAdjustment] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Combine demand and price data for chart
  const chartData = data.demand_data.map((demand, index) => ({
    month: monthNames[demand.month - 1],
    monthNumber: demand.month,
    demand: demand.value,
    demandPercentage: demand.percentage,
    price: data.price_data[index]?.value || 0,
    pricePercentage: data.price_data[index]?.percentage || 0,
    isHistorical: demand.is_historical,
    event: demand.event || data.price_data[index]?.event
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <p className="label">{`Month: ${label}`}</p>
          <p className="demand">{`Demand: ${payload[0].value.toFixed(2)} (${data.demandPercentage.toFixed(1)}%)`}</p>
          <p className="price">{`Price: ₹${payload[1].value.toFixed(2)} (${data.pricePercentage.toFixed(1)}%)`}</p>
          <p className="type">{data.isHistorical ? 'Historical' : 'Predicted'}</p>
          {data.event && <p className="event">Event: {data.event}</p>}
        </div>
      );
    }
    return null;
  };

  const handleChartClick = (data: any) => {
    if (data && data.activePayload) {
      setSelectedMonth(data.activePayload[0].payload.monthNumber);
      setShowAdjustment(true);
    }
  };

  return (
    <div className="prediction-chart">
      <div className="chart-header">
        <h2>Crop Predictions: {data.crop} in {data.city}, {data.district}, {data.state}</h2>
        <div className="chart-info">
          <span>Base Demand: {data.base_demand}</span>
          <span>Base Price: ₹{data.base_price}</span>
          <span>Last Updated: {new Date(data.last_updated).toLocaleString()}</span>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={400}>
          <LineChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            onClick={handleChartClick}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="demand" orientation="left" />
            <YAxis yAxisId="price" orientation="right" />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            {/* Reference line for current month */}
            <ReferenceLine 
              x={monthNames[data.current_month - 1]} 
              stroke="red" 
              strokeDasharray="5 5"
              label="Current Month"
            />
            
            <Line
              yAxisId="demand"
              type="monotone"
              dataKey="demand"
              stroke="#8884d8"
              strokeWidth={2}
              dot={{ fill: '#8884d8', strokeWidth: 2, r: 4 }}
              name="Demand"
            />
            <Line
              yAxisId="price"
              type="monotone"
              dataKey="price"
              stroke="#82ca9d"
              strokeWidth={2}
              dot={{ fill: '#82ca9d', strokeWidth: 2, r: 4 }}
              name="Price (₹)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-legend">
        <div className="legend-item">
          <span className="legend-color historical"></span>
          <span>Historical Data</span>
        </div>
        <div className="legend-item">
          <span className="legend-color predicted"></span>
          <span>Predicted Data</span>
        </div>
        <div className="legend-item">
          <span className="legend-color event"></span>
          <span>Event Affected</span>
        </div>
      </div>

      <button 
        className="adjust-button"
        onClick={() => setShowAdjustment(true)}
      >
        Manual Adjustment
      </button>

      {showAdjustment && (
        <ManualAdjustment
          onClose={() => setShowAdjustment(false)}
          onAdjust={onManualAdjust}
          selectedMonth={selectedMonth}
        />
      )}
    </div>
  );
};

export default PredictionChart;