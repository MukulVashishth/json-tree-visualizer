import React, { useState } from "react";
import { jsonToTree } from "../utils/jsonToTree";

export default function JsonInput({ onVisualize }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleVisualize = () => {
    try {
      const parsed = JSON.parse(text);
      const { nodes, edges } = jsonToTree(parsed);
      onVisualize(parsed, nodes, edges);
      setError("");
    } catch (err) {
      setError("Invalid JSON");
    }
  };

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full h-64 p-2 border border-gray-300 dark:border-gray-600 rounded resize-none 
                   bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        placeholder="Paste your JSON here..."
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      <button
        onClick={handleVisualize}
        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Visualize
      </button>
    </div>
  );
}
