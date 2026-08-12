import React, { useEffect, useRef, useState } from "react";

const PrevData = () => {
  const [input, setInput] = useState("");
  const [current, setCurrent] = useState("");
  const [history, setHistory] = useState([]);

  const previous = useRef("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    setCurrent(input);
    setHistory([...history, input]);
    setInput("");
  };

  useEffect(() => {
    if (current) {
      previous.current = history[history.length - 2] || "";
    }
  }, [current, history]);

  return (
    <div>
      <h2>Previous Data</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text"
        />

        <button type="submit">Submit</button>
      </form>

      <p>Current: {current}</p>
      <p>Previous: {previous.current || "No previous data"}</p>

      <h3>History:</h3>

      {history.map((item, index) => (
        <p key={index}>
          {index + 1}. {item}
        </p>
      ))}
    </div>
  );
};

export default PrevData;