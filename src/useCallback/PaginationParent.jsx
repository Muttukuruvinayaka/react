import React, { useState, useCallback } from "react";
import Pagination from "./Pagination";

const PaginationParent = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5;

  // Memoized page change handler
  const handlePageChange = useCallback((page) => {
    console.log("Changing to page:", page);
    setCurrentPage(page);
  }, []);
  return (
    <div>
      <h2>Pagination Example</h2>
      <p>Current Page: {currentPage}</p>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default PaginationParent;
