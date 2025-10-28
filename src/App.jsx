import React, { useEffect, useState } from 'react'
import JsonInput from './components/JsonInput'
import TreeCanvas from './components/TreeCanvas'
import Toolbar from './components/Toolbar'

export default function App() {
  const [nodes, setNodes] = useState([])
  const [edges, setEdges] = useState([])
  const [rawJson, setRawJson] = useState(null)
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('darkMode') === 'true'
  )

  useEffect(() => {
    const html = document.documentElement
    if (darkMode) html.classList.add('dark')
    else html.classList.remove('dark')
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-xl font-bold text-center sm:text-left">
          JSON Tree Visualizer
        </h1>
        <Toolbar darkMode={darkMode} setDarkMode={setDarkMode} />
      </header>

      {/* Main content area */}
      <main className="flex flex-col md:flex-row flex-1 h-[calc(100vh-4rem)] overflow-hidden">
        {/* JSON Input Section */}
        <aside className="w-full md:w-1/3 lg:w-1/4 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700 p-4 overflow-auto bg-gray-50 dark:bg-gray-800">
          <JsonInput
            onVisualize={(parsed, generatedNodes, generatedEdges) => {
              setRawJson(parsed)
              setNodes(generatedNodes)
              setEdges(generatedEdges)
            }}
          />
        </aside>

        {/* Tree Canvas Section */}
        <section className="flex-1 min-h-[400px] md:min-h-0 overflow-auto bg-white dark:bg-gray-900">
          <TreeCanvas
            nodes={nodes}
            edges={edges}
            rawJson={rawJson}
            setNodes={setNodes}
            setEdges={setEdges}
          />
        </section>
      </main>
    </div>
  )
}
