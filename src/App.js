import React, { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const handleInputChange = (e) => {
    setNumber(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const n = parseInt(number);

    if (isNaN(n) || n < 0) {
      setResult("Please enter a valid positive number.");
      return;
    }

    const digits = n.toString().split("").map(Number);
    const power = digits.length;
    const sum = digits.reduce((acc, digit) => acc + Math.pow(digit, power), 0);

    if (sum === n) {
      setResult(`${n} is an Armstrong Number ✅`);
    } else {
      setResult(`${n} is NOT an Armstrong Number ❌`);
    }
  };

  return (
    <div className="app">
      <div className="card">
        <h2>Armstrong Number Checker</h2>
        <form onSubmit={handleSubmit} className="form">
          <input
            type="number"
            placeholder="Enter a number"
            value={number}
            onChange={handleInputChange}
          />
          <button type="submit">Check</button>
        </form>

        <div className="result">
          <p>{result}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
