import React from 'react'

const TreeChild = ({ node, onUpdate }) => {
   console.log("Rendered:", node.label);

  return (
    <li>
      <span>
        {node.label}{" "}
        <button onClick={() => onUpdate(node.id)}>Update</button>
      </span>
      {node.children && node.children.length > 0 && (
        <ul>
          {node.children.map((child) => (
            <TreeChild key={child.id} node={child} onUpdate={onUpdate} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default TreeChild
