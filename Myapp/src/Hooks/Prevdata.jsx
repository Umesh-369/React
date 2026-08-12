import React, { useRef, useState } from "react";

const PrevData = () => {
  const [data, setData] = useState("");
  const [currentData, setCurrentData] = useState("");

  // Stores all submitted data
  const history = useRef([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (data.trim() === "") return;

    // Add new data to history
    history.current.push(data);

    // Previous current data becomes previous
    const previousData = currentData;

    // Update current data
    setCurrentData(data);

    // Clear textbox
    setData("");

    console.log("Previous:", previousData);
    console.log("History:", history.current);
  };

  return (
    <div>
      <h2>Previous Entered Data</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={data}
          onChange={(e) => setData(e.target.value)}
          placeholder="Enter text"
        />

        <button type="submit">Submit</button>
      </form>

      <h3>Current Text:</h3>
      <p>{currentData}</p>

      <h3>Previous Text:</h3>
      <p>
        {history.current.length > 1
          ? history.current[history.current.length - 2]
          : "No previous text"}
      </p>

      <h3>Complete History:</h3>

      <ul>
        {history.current.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default PrevData;