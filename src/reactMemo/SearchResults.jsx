import React from "react";
import SearchResultItem from "./SearchResultItem";

// Renders a list of results
const SearchResults = ({ results }) => {
  return (
    <div>
      {results.map((res) => (
        <SearchResultItem key={res.id} result={res} />
      ))}
    </div>
  );
};
export default SearchResults;
