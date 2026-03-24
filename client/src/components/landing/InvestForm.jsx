import { useState } from 'react';

const InvestForm = () => {
  const [amount, setAmount] = useState('');

  const handleStart = () => {
    if (amount) {
      console.log(`Starting investment: ${amount}`);
    }
  };

  return (
    <div className="invest-form-section">
      <div className="invest-form">
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
          step="0.01"
          className="invest-input"
        />
        <button
          className="btn-invest"
          onClick={handleStart}
          disabled={!amount}
        >
          Start →
        </button>
      </div>

      <h3 className="invest-tagline">Better investments with equitum</h3>
    </div>
  );
};

export default InvestForm;
