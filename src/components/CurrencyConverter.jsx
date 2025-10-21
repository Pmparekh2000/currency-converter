import React, { useEffect, useRef, useState } from "react";
import useFetchData from "../hooks/useFetchData";

const CURRENCY_OPTIONS = ["USD", "EUR", "GBP", "CNY"];

const CurrencyConverter = () => {
  const [amount, setAmount] = useState(0);
  const [currency, setCurrency] = useState(CURRENCY_OPTIONS[0].toLowerCase());
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [prevConvertedAmount, setPrevConvertedAmount] = useState(0);
  const [conversionRate, setConversionRate] = useState(0);

  const data = useFetchData(
    `https://api.frontendeval.com/fake/crypto/${currency.toLowerCase()}`,
    currency
  );

  useEffect(() => {
    setConversionRate(data?.value);
  }, [data]);

  useEffect(() => {
    setPrevConvertedAmount(convertedAmount);
    setConvertedAmount(amount * conversionRate);
  }, [conversionRate]);

  return (
    <div>
      <label htmlFor="amountToConvert">
        Amount to convert:
        <input
          type="number"
          id="amountToConvert"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </label>
      <label htmlFor="currency">
        Currency:
        <select id="currency" onChange={(e) => setCurrency(e.target.value)}>
          {CURRENCY_OPTIONS?.map((option, index) => {
            return (
              <option key={index} value={option}>
                {option}
              </option>
            );
          })}
        </select>
      </label>
      <p>WUC Crypto Equivalent: {convertedAmount.toFixed(4)}</p>
      <p
        aria-live="assertive"
        style={{
          color: `${
            convertedAmount - prevConvertedAmount < 0 ? "red" : "green"
          }`,
        }}
      >
        Change: {convertedAmount - prevConvertedAmount < 0 ? "⬇" : "⬆"}{" "}
        {conversionRate.toFixed(4)}
      </p>
    </div>
  );
};

export default CurrencyConverter;
