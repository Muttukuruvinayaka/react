import React from 'react'

const Pagination = ({currentPage, totalPages, onPageChange }) => {
     console.log("Rendering Pagination"); // to test re-renders

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }
  return (
    <div>
       {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          style={{
            margin: "0 4px",
            backgroundColor: page === currentPage ? "#007bff" : "#fff",
            color: page === currentPage ? "#fff" : "#000",
            padding: "6px 12px",
            border: "1px solid #ccc",
            cursor: "pointer",
          }}
        >
          {page}
        </button>
      ))}
    </div>
  )
}

export default Pagination
