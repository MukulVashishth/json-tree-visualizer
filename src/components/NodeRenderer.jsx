import React from "react";

export default function NodeRenderer({ data }) {
  const { label, type, value } = data;

  const isPrimitive = ["string", "number", "boolean", "null"].includes(type);

  // Choose colors by node type
  let bgColor = "";
  if (type === "object") bgColor = "bg-indigo-500 dark:bg-indigo-600";
  else if (type === "array") bgColor = "bg-green-500 dark:bg-green-600";
  else if (isPrimitive) bgColor = "bg-amber-500 dark:bg-amber-600";
  else bgColor = "bg-gray-500 dark:bg-gray-600";

  return (
    <div
      className={`p-3 rounded-md shadow border-2 
                  text-white font-semibold text-sm 
                  ${bgColor} border-white/20 
                  min-w-[150px] text-center`}
    >
      <div>{label}</div>
      <div className="text-xs font-normal mt-1 opacity-80">
        {type === "object" && <span>Object</span>}
        {type === "array" && <span>Array</span>}
        {isPrimitive && (
          <span>
            {String(value)} <span className="opacity-60">({type})</span>
          </span>
        )}
      </div>
    </div>
  );
}
