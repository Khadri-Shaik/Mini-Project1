import { useState } from "react";
import axios from "axios";
import "./CurrencyConverter.css";

function CurrencyConverter() {

  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [result, setResult] = useState("");

  const currencies = [
    "USD",
    "INR",
    "EUR",
    "GBP",
    "JPY",
    "CAD",
    "AUD"
  ];

  const convertCurrency = async () => {
    if (!amount) return;

    try {
      const response = await axios.get(
        `https://open.er-api.com/v6/latest/${fromCurrency}`
      );

      const rate = response.data.rates[toCurrency];
      const converted = (amount * rate).toFixed(2);

      setResult(`${amount} ${fromCurrency} = ${converted} ${toCurrency}`);
    }
    catch (error) {
      console.log(error);
      alert("Failed to fetch exchange rates");
    }
  };

  return (
    <div className="container">

      <div className="card">
        <h1>💱 Currency Converter</h1>

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div className="selectBox">

          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
          >
            {currencies.map((currency) => (
              <option key={currency}>{currency}</option>
            ))}
          </select>

          <span>➡️</span>

          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
          >
            {currencies.map((currency) => (
              <option key={currency}>{currency}</option>
            ))}
          </select>

        </div>

        <button onClick={convertCurrency}>
          Convert
        </button>

        <h2>{result}</h2>

      </div>

    </div>
  );
}

export default CurrencyConverter;