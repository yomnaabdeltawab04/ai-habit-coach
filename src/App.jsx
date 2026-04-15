import "./App.css";
import { useState } from "react";

export default function App() {
  const [habits, setHabits] = useState([]);
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const addHabit = () => {
    if (!input.trim()) return;
    setHabits([...habits, input]);
    setInput("");
  };

  const getAI = async () => {
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ habits })
      });

      const data = await res.json();
      console.log("AI RESPONSE:", data);

      if (!res.ok) {
        setResult("Error: " + (data.error || "API failed"));
      } else {
        setResult(data.feedback || "No response from AI");
      }

    } catch (err) {
      console.error("Frontend error:", err);
      setResult("Something went wrong connecting to AI");
    }

    setLoading(false);
  };

  return (
    <div className="container">

      <h1>AI Habit Coach</h1>

      <div style={{ marginBottom: "15px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add habit"
        />

        <button onClick={addHabit} style={{ marginLeft: "8px" }}>
          Add
        </button>
      </div>

      <ul>
        {habits.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>

      <button onClick={getAI} style={{ marginTop: "20px" }}>
        {loading ? "Thinking..." : "Get AI Feedback"}
      </button>

      {result && (
        <div className="result">
          <h3>AI Response</h3>
          <p>{result}</p>
        </div>
      )}

    </div>
  );
}