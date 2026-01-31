# Crop Prediction Frontend 🌾

React.js frontend for the AI-based crop demand forecasting and price prediction system with comprehensive dashboard and real-time monitoring capabilities.

## Features

### 🏠 **Dashboard & Real-Time Monitoring**
- **Live Market Rates**: Current prices for 25+ crops across Indian markets
- **Crop Health Summary**: Satellite NDVI analysis with health scores
- **Market Alerts**: Real-time notifications and warnings
- **Auto-refresh**: Updates every 5 minutes

### 🗺️ **Hierarchical Location Selection**
- **State Selection**: 10 major Indian states
- **District Selection**: 80+ districts dynamically loaded
- **City Selection**: 250+ cities based on state-district combination
- **Smart Dropdowns**: Cascading selection with validation

### 📊 **Interactive Predictions**
- **Dual-axis Charts**: Demand and price predictions using Recharts
- **Historical vs Predicted**: Visual distinction with trend indicators
- **Current Month Marker**: Red dashed line showing current position
- **Interactive Tooltips**: Detailed information on hover
- **Manual Adjustments**: Prototype feature for value modifications

### 🌾 **Tamil Nadu Crop Analysis**
- **15 Districts**: Complete crop distribution data
- **Cultivation Percentages**: Visual progress bars for each crop
- **Dominant Crops**: Highlighted major crops per district
- **Real Agricultural Data**: Based on government statistics

### 🏆 **Top Districts by Price**
- **Price Comparison**: Top 5 districts with highest crop prices
- **State-wise Analysis**: Compare across any Indian state
- **Market Volume**: Trading volume and trend indicators
- **Real-time Updates**: Live price data with timestamps

### 🎨 **Modern Design**
- **Crop-themed Background**: Emoji patterns and gradients
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Color-coded Interface**: Intuitive visual indicators
- **Smooth Animations**: Hover effects and transitions

## Project Structure

```
crop_prediction_frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx          # Main dashboard with real-time monitoring
│   │   ├── Dashboard.css
│   │   ├── CropForm.tsx           # Hierarchical location selection form
│   │   ├── CropForm.css
│   │   ├── PredictionChart.tsx    # Interactive demand/price charts
│   │   ├── PredictionChart.css
│   │   ├── MarketRates.tsx        # Live market price display
│   │   ├── MarketRates.css
│   │   ├── CropHealth.tsx         # Satellite crop health monitoring
│   │   ├── CropHealth.css
│   │   ├── TopDistricts.tsx       # Top districts price comparison
│   │   ├── TopDistricts.css
│   │   ├── TamilNaduCrops.tsx     # Tamil Nadu crop distribution
│   │   ├── TamilNaduCrops.css
│   │   ├── AlertsPanel.tsx        # Market alerts and notifications
│   │   ├── AlertsPanel.css
│   │   ├── EventsPanel.tsx        # Events affecting predictions
│   │   ├── EventsPanel.css
│   │   ├── ManualAdjustment.tsx   # Manual value adjustment modal
│   │   └── ManualAdjustment.css
│   ├── App.tsx                # Main app with navigation
│   ├── App.css
│   └── index.tsx
├── package.json
├── tsconfig.json
└── README.md
```

## Quick Start

### Prerequisites
- Node.js 14 or higher
- npm or yarn package manager
- Backend server running on http://localhost:5000

### Installation

1. **Navigate to frontend directory**
   ```bash
   cd crop_prediction_frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

The application will open at `http://localhost:3000`

### Quick Setup (Both Frontend & Backend)

1. **Use the batch file** (Windows):
   ```bash
   cd "c:\Users\Dharshana\OneDrive\Desktop"
   start_app.bat
   ```

2. **Manual setup**:
   ```bash
   # Terminal 1 - Backend
   cd crop_prediction_backend
   python app.py
   
   # Terminal 2 - Frontend
   cd crop_prediction_frontend
   npm start
   ```

## Usage Guide

### 🏠 **Dashboard (Landing Page)**
1. **Overview**: Real-time farm monitoring with at-a-glance status
2. **Live Market Rates**: Current crop prices with trend indicators
3. **Crop Health**: Satellite NDVI analysis with color-coded health scores
4. **Market Alerts**: Important notifications and warnings
5. **Navigation**: Three main action buttons for different features

### 📊 **Crop Predictions**
1. **Location Selection**:
   - Select **State** from 10 major Indian states
   - Choose **District** (dynamically loaded based on state)
   - Pick **City** (filtered by state-district combination)
   - Select **Crop** from available options

2. **View Predictions**:
   - Interactive dual-axis charts (demand + price)
   - Historical data vs future predictions
   - Current month indicator (red dashed line)
   - Hover for detailed tooltips

3. **Manual Adjustments**:
   - Click "Manual Adjustment" button
   - Select month and enter percentage changes
   - Apply to see updated predictions

### 🏆 **Top Districts by Price**
1. **State Selection**: Choose from dropdown list
2. **Crop Selection**: Pick from 25+ available crops
3. **View Results**: Top 5 districts with highest prices
4. **Analysis**: Compare prices, trends, and market volumes

### 🌾 **Tamil Nadu Crop Analysis**
1. **District Overview**: 15 districts with crop distribution
2. **Dominant Crops**: Highlighted major crop per district
3. **Cultivation Percentages**: Visual progress bars
4. **Agricultural Stats**: Area and productivity scores

## Component Details

### Dashboard Components
- **MarketRates**: Live price monitoring with trend indicators
- **CropHealth**: NDVI satellite data with health scoring
- **AlertsPanel**: Real-time market notifications

### Prediction Components
- **CropForm**: Hierarchical location selection with validation
- **PredictionChart**: Interactive Recharts with dual-axis display
- **ManualAdjustment**: Modal for prototype value modifications

### Analysis Components
- **TopDistricts**: Price comparison across districts
- **TamilNaduCrops**: Comprehensive crop distribution analysis

## API Integration

The frontend connects to the backend API endpoints:

### Dashboard APIs
- `GET /api/dashboard/market-rates` - Live market prices
- `GET /api/dashboard/crop-health` - Satellite crop health data
- `GET /api/dashboard/alerts` - Market alerts and notifications
- `GET /api/dashboard/top-districts` - Top districts by price
- `GET /api/dashboard/tamilnadu-crops` - Tamil Nadu crop distribution

### Location APIs
- `GET /api/locations/states` - Indian states list
- `GET /api/locations/districts/{state}` - Districts by state
- `GET /api/locations/cities/{state}/{district}` - Cities by district

### Prediction APIs
- `POST /api/predict` - Get crop predictions
- `POST /api/manual_adjust` - Apply manual adjustments
- `GET /api/events` - Current events affecting predictions

## Technologies Used

- **React 18** with TypeScript for type safety
- **Recharts** for interactive data visualization
- **Axios** for HTTP requests and API integration
- **CSS3** with modern features (gradients, animations, flexbox/grid)
- **Responsive Design** principles for mobile compatibility

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `build` folder ready for deployment.

## Development

### Adding New Components
1. Create component file in `src/components/`
2. Add corresponding CSS file
3. Import and use in parent components
4. Follow existing patterns for API integration

### Styling Guidelines
- Use CSS modules or component-specific CSS files
- Follow existing color scheme and design patterns
- Ensure responsive design for all screen sizes
- Use semantic HTML and accessibility best practices

## Troubleshooting

### Common Issues

1. **Backend Connection Error**
   - Ensure backend is running on http://localhost:5000
   - Check CORS configuration
   - Verify API endpoints are accessible

2. **State Selection Not Working**
   - Check browser console for JavaScript errors
   - Verify hardcoded state data in components
   - Ensure proper component state management

3. **Charts Not Displaying**
   - Verify Recharts installation: `npm install recharts`
   - Check data format matches expected structure
   - Ensure proper responsive container setup

4. **Data Not Loading**
   - Check network tab for failed API requests
   - Verify backend endpoints are returning data
   - Check console logs for debugging information

## Performance Optimization

- **Lazy Loading**: Components loaded on demand
- **Memoization**: React.memo for expensive components
- **Debounced API Calls**: Prevent excessive requests
- **Optimized Re-renders**: Proper dependency arrays in useEffect

## Deployment

For production deployment:
1. Build the application: `npm run build`
2. Deploy to web server (Nginx, Apache, or cloud platforms)
3. Configure environment variables for API endpoints
4. Set up proper routing for single-page application
5. Enable HTTPS and security headers