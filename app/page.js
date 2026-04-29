"use client";
import { useState } from "react";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");

  const generate = async () => {
    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ topic }),
    });
    const data = await res.json();
    setResult(data.output);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Clinical Learning Hub 🩺</h1>

      <input
        placeholder="Enter topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <button onClick={generate}>Generate</button>

      <pre>{result}</pre>
    </div>
  );
}
