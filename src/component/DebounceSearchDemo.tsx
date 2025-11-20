import React, { useEffect, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";

export const DebounceSearchDemo: React.FC = () => {
  const [inputValue, setInputValue] = useState("");
  const delay = 500;

  // Use the custom hook
  const debouncedValue = useDebounce(inputValue, delay);

  const [simulatedResult, setSimulatedResult] = useState("Type to see results.");

  // Simulate an API call or filtering every time the debounced value changes
  useEffect(() => {
    if (!debouncedValue.trim()) {
      setSimulatedResult("Type to see results.");
      return;
    }

    // Simulated “search”
    console.log("Searching for:", debouncedValue);
    setSimulatedResult(`Searching for: ${debouncedValue}`);
  }, [debouncedValue]);

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "2rem auto",
        padding: "1.5rem",
        border: "1px solid #ddd",
        borderRadius: "8px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>
        Debounce Search Demo
      </h2>

      <p>
        <strong>Debounce Delay (ms):</strong> {delay}
      </p>

      <input
        type="text"
        placeholder="Type to search..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{
          width: "100%",
          padding: "0.75rem",
          margin: "0.75rem 0 1.25rem",
          borderRadius: "4px",
          border: "1px solid #ccc",
          fontSize: "1rem",
        }}
      />

      <p>
        <strong>Current Input:</strong> {inputValue || <em>(empty)</em>}
      </p>

      <p>
        <strong>Debounced Value (after {delay}ms):</strong>{" "}
        {debouncedValue || <em>(waiting…)</em>}
      </p>

      <div style={{ marginTop: "1rem" }}>
        <p>
          <strong>Simulated Search Results:</strong>
        </p>
        <p>{simulatedResult}</p>
      </div>
    </div>
  );
};

export default DebounceSearchDemo;