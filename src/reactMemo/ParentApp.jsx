import React, { useState } from "react";
import SearchResults from "./SearchResults";

const ParentApp = () => {
  const [query, setQuery] = useState("");
  const [count, setCount] = useState(0);

  // Sample search data
  const results = [
    { id: 1, title: "React Basics", description: "Learn components and props" },
    { id: 2, title: "React.memo", description: "Optimize rendering" },
    { id: 3, title: "useCallback", description: "Memoize functions" },
    { id: 4, title: "useMemo", description: "Memoize values" },
  ].filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <div style={{ padding: 20 }}>
        <h2>Search App</h2>

        {/* Search input */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
        />

        {/* Unrelated state */}
        <button onClick={() => setCount((c) => c + 1)}>
          Increase unrelated count
        </button>
        <p>Count: {count}</p>

        {/* Search results */}
        <SearchResults results={results} />
      </div>
    </>
  );
};

export default ParentApp;
