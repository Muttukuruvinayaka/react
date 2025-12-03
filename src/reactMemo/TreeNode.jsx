import React, { useState } from "react";
import Tree from "./Tree";

const TreeNode = () => {
  const [treeData, setTreeData] = useState([
    {
      id: 1,
      label: "Parent 1",
      children: [
        { id: 2, label: "Child 1.1", children: [] },
        { id: 3, label: "Child 1.2", children: [] },
      ],
    },
    {
      id: 4,
      label: "Parent 2",
      children: [
        { id: 5, label: "Child 2.1", children: [] },
        { id: 6, label: "Child 2.2", children: [] },
      ],
    },
  ]);

  const updateNode = (id) => {
    const updateTree = (nodes) =>
      nodes.map((node) =>
        node.id === id
          ? { ...node, label: node.label + " ✅" } // only update this node
          : { ...node, children: updateTree(node.children || []) }
      );
    setTreeData(updateTree(treeData));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Tree with Memoized Nodes</h2>
      <Tree data={treeData} onUpdate={updateNode} />
    </div>
  );
};

export default TreeNode;
