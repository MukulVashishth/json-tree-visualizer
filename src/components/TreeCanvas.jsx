import React, {
  forwardRef,
  useImperativeHandle,
  useCallback,
  useState,
  useEffect,
  useRef,
} from "react";
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  ConnectionLineType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import NodeRenderer from "./NodeRenderer";
import * as htmlToImage from "html-to-image";

const TreeCanvas = forwardRef(
  ({ nodes: externalNodes, edges: externalEdges, highlightedNode }, ref) => {
    const [nodes, setNodes, onNodesChange] = useNodesState(externalNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(externalEdges);
    const [flowInstance, setFlowInstance] = useState(null);
    const flowWrapperRef = useRef(null);

    const onInit = useCallback((instance) => setFlowInstance(instance), []);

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

      downloadAsImage: () => {
        if (!flowWrapperRef.current) return;
        const isDark = document.documentElement.classList.contains("dark");
        const bgColor = isDark ? "#0f172a" : "#ffffff";

        htmlToImage
          .toPng(flowWrapperRef.current, {
            backgroundColor: bgColor,
            pixelRatio: 2, // high resolution
            quality: 1.0,
          })
          .then((dataUrl) => {
            const link = document.createElement("a");
            link.download = "json-tree.png";
            link.href = dataUrl;
            link.click();
          })
          .catch((err) => console.error("Error exporting image:", err));
      },
    }));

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
      <div ref={flowWrapperRef} className="w-full h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={{ default: NodeRenderer }}
          onInit={onInit}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          connectionLineType={ConnectionLineType.SmoothStep}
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
