import dagre from "dagre";

let nodeId = 0;

function createNode(label, type, value, parentId = null, path = "$") {
  const id = `node_${nodeId++}`;
  return {
    id,
    type: "default",
    data: { label, type, value, path },
    position: { x: 0, y: 0 },
  };
}

export function jsonToTree(json) {
  const nodes = [];
  const edges = [];

  const buildTree = (key, value, parentId = null, currentPath = "$") => {
    const type = Array.isArray(value)
      ? "array"
      : value === null
      ? "null"
      : typeof value;

    const path =
      key === "root"
        ? "$"
        : Array.isArray(value) || /^\[\d+\]$/.test(key)
        ? `${currentPath}${key}`
        : `${currentPath}.${key}`;

    const node = createNode(key, type, value, parentId, path);
    nodes.push(node);

    if (parentId) {
      edges.push({
        id: `edge_${parentId}_${node.id}`,
        source: parentId,
        target: node.id,
        type: "smoothstep",
        style: { stroke: "#94a3b8", strokeWidth: 1.8 },
      });
    }

    if (type === "object") {
      Object.entries(value).forEach(([childKey, childVal]) =>
        buildTree(childKey, childVal, node.id, path)
      );
    } else if (type === "array") {
      value.forEach((childVal, index) =>
        buildTree(`[${index}]`, childVal, node.id, path)
      );
    }
  };

  nodeId = 0;
  buildTree("root", json);

  const g = new dagre.graphlib.Graph();
  g.setGraph({ rankdir: "TB", nodesep: 60, ranksep: 80 });
  g.setDefaultEdgeLabel(() => ({}));
  nodes.forEach((n) => g.setNode(n.id, { width: 180, height: 60 }));
  edges.forEach((e) => g.setEdge(e.source, e.target));
  dagre.layout(g);
  nodes.forEach((n) => {
    const pos = g.node(n.id);
    n.position = { x: pos.x, y: pos.y };
  });

  return { nodes, edges };
}
