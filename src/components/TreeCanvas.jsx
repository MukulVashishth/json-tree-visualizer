import React, { useMemo, useRef } from "react";
import ReactFlow, { MiniMap, Controls, Background } from "reactflow";
import "reactflow/dist/style.css";
import NodeRenderer from "./NodeRenderer";

export default function TreeCanvas({ nodes, edges }) {
  const nodeTypes = useMemo(() => ({ customNode: NodeRenderer }), []);
  const reactFlowWrapper = useRef(null);

  return (
    <div className="h-full w-full" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Background />
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}
