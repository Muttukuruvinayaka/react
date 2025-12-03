import React from "react";

// Memoized child
const SearchResultItem = React.memo(({ result }) => {
  console.log("Rendered:", result.title);
  return (
    <div style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>
      <h4>{result.title}</h4>
      <p>{result.description}</p>
    </div>
  );
});

export default SearchResultItem;
