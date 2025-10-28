import React, {
  forwardRef,
  useImperativeHandle,
  useCallback,
  useState,
  useEffect,
} from "react";
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import NodeRenderer from "./NodeRenderer";

const TreeCanvas = forwardRef(
  ({ nodes: externalNodes, edges: externalEdges, highlightedNode }, ref) => {
    const [nodes, setNodes, onNodesChange] = useNodesState(externalNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(externalEdges);
    const [flowInstance, setFlowInstance] = useState(null);

    const onInit = useCallback((instance) => setFlowInstance(instance), []);

    // Expose functions to parent
    useImperativeHandle(ref, () => ({
      focusNode: (id) => {
        const node = nodes.find((n) => n.id === id);
        if (node && flowInstance) {
          flowInstance.setCenter(node.position.x, node.position.y, {
            zoom: 1.5,
            duration: 800,
          });
        }
      },
    }));

    // Highlight node by border/glow
    useEffect(() => {
      setNodes((prev) =>
        prev.map((n) => ({
          ...n,
          style: {
            ...n.style,
            border:
              highlightedNode === n.id
                ? "3px solid #3b82f6"
                : "1px solid rgba(255,255,255,0.2)",
            boxShadow:
              highlightedNode === n.id
                ? "0 0 15px #3b82f6"
                : "0 0 0 transparent",
          },
        }))
      );
    }, [highlightedNode]);

    useEffect(() => {
      setNodes(externalNodes);
      setEdges(externalEdges);
    }, [externalNodes, externalEdges]);

    return (
      <div className="w-full h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={{ default: NodeRenderer }}
          onInit={onInit}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          panOnDrag={true}
          zoomOnPinch={true}
          zoomOnScroll={true}
          zoomOnDoubleClick={false}
          panOnScroll={true}
          selectionOnDrag={false}
          nodesDraggable={false}
        >
          <Background variant="dots" gap={16} size={1} />
          <Controls />
        </ReactFlow>
      </div>
    );
  }
);

export default TreeCanvas;
