import React, { useState } from "react";
import ListItem from "./ListItem";
const LargeList = () => {
  const [count, setCount] = useState(0);

  const items = Array.from({ length: 1000 }, (_, i) => ({
    id: i + 1,
    text: `Item ${i + 1}`,
  }));

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setCount((c) => c + 1)}>Increase Count</button>
      <span> Count: {count}</span>
      <ul>
        {items.map((item) => (
          <ListItem key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
};

export default LargeList;
