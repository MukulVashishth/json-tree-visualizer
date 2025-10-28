import dagre from "dagre";

let idCounter = 0;
function makeId() {
  return `n_${++idCounter}`;
}

function getType(v) {
  if (v === null) return "null";
  if (Array.isArray(v)) return "array";
  return typeof v === "object" ? "object" : "primitive";
}

function pathToId(path) {
  return path.replace(/[^a-zA-Z0-9_\-]/g, "_");
}

export function convertJsonToFlow(json) {
  idCounter = 0;
  const nodes = [];
  const edges = [];

  function traverse(value, path, parentId = null) {
    const id = pathToId(path) || makeId();
    const type = getType(value);
    const label = path === "$" ? "$" : path.split(".").slice(-1)[0];

    nodes.push({
      id,
      data: { label, path, type, value },
      position: { x: 0, y: 0 },
      width: 180,
    });
    if (parentId) {
      edges.push({ id: `${parentId}-${id}`, source: parentId, target: id });
    }

    if (type === "object") {
      for (const key of Object.keys(value)) {
        traverse(value[key], `${path}.${key}`, id);
      }
    } else if (type === "array") {
      value.forEach((el, idx) => traverse(el, `${path}[${idx}]`, id));
    }
  }

  traverse(json, "$", null);

  // layout via dagre
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: "TB", nodesep: 20, ranksep: 40 });

  for (const n of nodes) {
    g.setNode(n.id, { width: 180, height: 60 });
  }
  for (const e of edges) {
    g.setEdge(e.source, e.target);
  }

  dagre.layout(g);

  const positioned = nodes.map((n) => {
    const nodeWithPos = g.node(n.id);
    if (nodeWithPos) {
      return {
        ...n,
        position: {
          x: nodeWithPos.x - nodeWithPos.width / 2,
          y: nodeWithPos.y - nodeWithPos.height / 2,
        },
      };
    }
    return n;
  });

  return { nodes: positioned, edges };
}
