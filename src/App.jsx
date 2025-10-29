import React, { useState, useRef, useEffect } from "react";
import { jsonToTree } from "./utils/jsonToTree";
import TreeCanvas from "./components/TreeCanvas";

export default function App() {
  const [jsonInput, setJsonInput] = useState(`{
  "greeting": "Welcome!",
  "instructions": [
    "Type or paste JSON here",
    "Or choose a sample above",
    "quicktype will generate code in your",
    "chosen language to parse the sample data"
  ]
}`);
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [darkMode, setDarkMode] = useState(
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
  const [searchPath, setSearchPath] = useState("");
  const [highlightedNode, setHighlightedNode] = useState(null);
  const [searchResult, setSearchResult] = useState(null);
  const flowRef = useRef(null);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const handleVisualize = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      const { nodes, edges } = jsonToTree(parsed);
      setNodes(nodes);
      setEdges(edges);
      setHighlightedNode(null);
      setSearchResult(null);
    } catch {
      alert("Invalid JSON!");
    }
  };

  const handleSearch = () => {
    if (!searchPath || !searchPath.trim()) return;

    let normalized = searchPath.trim();

    if (!normalized.startsWith("$")) {
      normalized = "$" + (normalized.startsWith(".") ? "" : ".") + normalized;
    }

    normalized = normalized.replace(/\s+/g, "").replace(/\.$/, "");

    normalized = normalized.replace(/\.?\[\s*(\d+)\s*\]/g, "[$1]");

    let match = nodes.find((n) => n.data.path === normalized);

    if (!match) {
      match = nodes.find(
        (n) => n.data.path && n.data.path.endsWith(normalized)
      );
    }

    if (!match) {
      match = nodes.find(
        (n) =>
          n.data.path && n.data.path.includes(normalized.replace(/^\$\./, ""))
      );
    }

    if (match && flowRef.current) {
      setHighlightedNode(match.id);
      flowRef.current.focusNode(match.id);
      setSearchResult("found");
    } else {
      setSearchResult("notfound");
    }

    setTimeout(() => setSearchResult(null), 3000);
  };

  const handleReset = () => {
    setJsonInput("");
    setNodes([]);
    setEdges([]);
    setHighlightedNode(null);
    setSearchResult(null);
    setSearchPath("");
  };

  return (
    <div className="flex flex-col w-full h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      {/* Header */}
      <header className="flex justify-between items-center p-4 border-b border-gray-300 dark:border-gray-700">
        <h1 className="text-xl font-bold">JSON Tree Visualizer</h1>
        <button
          onClick={() => setDarkMode((prev) => !prev)}
          className="px-3 py-1 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:opacity-80"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      {/* Main content */}
      <div className="flex flex-col md:flex-row flex-1 p-4 gap-4">
        {/* Left Panel */}
        <div className="flex flex-col w-full md:w-1/3">
          <h2 className="text-lg font-semibold mb-2">Input JSON</h2>

          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="flex-1 p-3 border rounded-md bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 font-mono text-sm resize-none"
          />

          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={handleVisualize}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-semibold"
            >
              Visualize
            </button>

            <button
              onClick={handleReset}
              className="flex-1 bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 py-2 px-4 rounded-md font-semibold"
            >
              Clear
            </button>

            <button
              onClick={() => flowRef.current?.downloadAsImage()}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md font-semibold"
            >
              Download Image
            </button>
          </div>
        </div>

        <div className="flex-1 relative rounded-md border border-gray-300 dark:border-gray-700 overflow-hidden">
          <div className="absolute top-3 left-3 z-10 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-2 rounded-md shadow flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <input
                value={searchPath}
                onChange={(e) => setSearchPath(e.target.value)}
                placeholder="Search by JSONPath (e.g. $.instructions[2])"
                className="px-2 py-1 text-sm bg-transparent border rounded-md border-gray-400 dark:border-gray-600 focus:outline-none w-64"
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <button
                onClick={handleSearch}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
              >
                Search
              </button>
            </div>

            {searchResult === "found" && (
              <span className="text-green-600 dark:text-green-400 text-xs font-medium mt-1">
                ✅ Match found
              </span>
            )}
            {searchResult === "notfound" && (
              <span className="text-red-600 dark:text-red-400 text-xs font-medium mt-1">
                ❌ No match found
              </span>
            )}
          </div>

          <TreeCanvas
            ref={flowRef}
            nodes={nodes}
            edges={edges}
            highlightedNode={highlightedNode}
          />
        </div>
      </div>
    </div>
  );
}
