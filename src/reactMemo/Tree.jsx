import React from "react";
import TreeChild from "./TreeChild";

const Tree = ({ data, onUpdate }) => {
  return (
    <ul>
      {data.map((node) => (
        <TreeChild key={node.id} node={node} onUpdate={onUpdate} />
      ))}
    </ul>
  );
};

export default Tree;
