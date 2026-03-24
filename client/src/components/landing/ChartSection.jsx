import { useState } from 'react';

const ChartSection = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('1M');

  return (
    <div className="chart-section">
      <div className="chart-container">
        <svg viewBox="0 0 300 120" className="chart-svg">
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#00d9ff', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#ff006e', stopOpacity: 1 }} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          <line x1="30" y1="100" x2="280" y2="100" stroke="rgba(0, 217, 255, 0.1)" strokeWidth="1" />

          <path
            d="M 30 80 Q 80 40 130 60 T 280 50"
            stroke="url(#chartGradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
          />

          <circle cx="80" cy="65" r="4" fill="#00d9ff" filter="url(#glow)" />
          <circle cx="160" cy="55" r="4" fill="#00d9ff" filter="url(#glow)" />
          <circle cx="240" cy="50" r="4" fill="#ff006e" filter="url(#glow)" />
        </svg>
      </div>

      <div className="chart-labels">
        {['1D', '1W', '1M', '6M', '1Y', '5Y', 'max'].map((period) => (
          <button
            key={period}
            className={`chart-label ${selectedPeriod === period ? 'active' : ''}`}
            onClick={() => setSelectedPeriod(period)}
          >
            {period}
          </button>
        ))}
      </div>

      <div className="chart-value">
        <span className="chart-price">$2,433.25</span>
        <span className="chart-change">+12.5%</span>
      </div>
    </div>
  );
};

export default ChartSection;
