import React, { useState } from "react";
import { convertJsonToFlow } from "../utils/jsonToFlow";

const sample = `{
  "store": {
    "book": [
      { "category": "reference", "author": "Nigel Rees", "title": "Sayings of the Century", "price": 8.95 },
      { "category": "fiction", "author": "Evelyn Waugh", "title": "Sword of Honour", "price": 12.99 }
    ],
    "bicycle": { "color": "red", "price": 19.95 }
  }
}`;

export default function JsonInput({ onVisualize }) {
  const [text, setText] = useState(sample);
  const [error, setError] = useState("");

  function handleVisualize() {
    try {
      const parsed = JSON.parse(text);
      const { nodes, edges } = convertJsonToFlow(parsed);
      setError("");
      onVisualize(parsed, nodes, edges);
    } catch (e) {
      setError("Invalid JSON: " + e.message);
    }
  }

  function handleClear() {
    setText("");
    setError("");
    onVisualize(null, [], []);
  }

  function handleSample() {
    setText(sample);
  }

  return (
    <div>
      <label className="block font-medium mb-2">Paste JSON</label>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full h-64 p-2 border border-gray-300 dark:border-gray-600 rounded resize-none 
             bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        placeholder="Paste JSON here..."
      />

      {error && <div className="text-red-600 mt-2">{error}</div>}

      <div className="flex gap-2 mt-3">
        <button
          onClick={handleVisualize}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Visualize
        </button>
        <button onClick={handleSample} className="px-3 py-1 border rounded">
          Sample
        </button>
        <button onClick={handleClear} className="px-3 py-1 border rounded">
          Clear
        </button>
      </div>

      <hr className="my-4" />
    </div>
  );
}
