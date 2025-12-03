import React, { useState } from "react";
import UseDebounce from "./UseDebounce";

const SearchBox = () => {
  const [query, setQuery] = useState("");

  // Debounced search
  const debouncedSearch = UseDebounce(
    (value) => {
      console.log("Searching for:", value);
    },
    500,
    []
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };
  return (
    <div>
      <h2>Debounced Search</h2>
      <input
        type="text"
        value={query}
        placeholder="Search..."
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBox;
