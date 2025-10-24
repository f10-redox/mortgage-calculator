import React, { useState } from "react";

export default function CalculatorForm({ onCalculate }) {
  const [loan, setLoan] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate(loan, rate, years);
  };

  return (
    <form className="calc-form" onSubmit={handleSubmit}>
      <div className="field">
        <label>Loan Amount (£)</label>
        <input
          type="number"
          value={loan}
          onChange={(e) => setLoan(e.target.value)}
          placeholder="200000"
        />
      </div>
      <div className="field">
        <label>Interest Rate (%)</label>
        <input
          type="number"
          step="0.01"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          placeholder="4.5"
        />
      </div>
      <div className="field">
        <label>Term (years)</label>
        <input
          type="number"
          value={years}
          onChange={(e) => setYears(e.target.value)}
          placeholder="25"
        />
      </div>
      <div className="actions">
        <button type="submit">Calculate</button>
      </div>
    </form>
  );
}
