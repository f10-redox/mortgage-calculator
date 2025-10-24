import React, { useState } from "react";
import CalculatorForm from "./components/CalculatorForm";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);

  const calculateMortgage = (loanAmount, interestRate, years) => {
    const principal = parseFloat(loanAmount);
    const monthlyRate = parseFloat(interestRate) / 100 / 12;
    const n = parseFloat(years) * 12;

    if (!principal || !monthlyRate || !n) return null;

    const monthly =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) /
      (Math.pow(1 + monthlyRate, n) - 1);

    setResult(monthly.toFixed(2));
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Mortgage Calculator</h1>
        <p>Calculate your monthly payments easily.</p>
      </header>
      <main className="container">
        <section className="calculator">
          <CalculatorForm onCalculate={calculateMortgage} />
          {result && (
            <div className="result">
              <h2>Estimated Monthly Payment</h2>
              <p>£{result}</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
