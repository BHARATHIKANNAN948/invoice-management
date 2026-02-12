import React from "react";
import "./index.css";
 
const PaginationComponent = ({
  currentPage,
  totalPages,
  onPageChange,
  pageRange = 2,
}) => {
 
  const generatePages = () => {
    const pages = [];
 
    const start = Math.max(2, currentPage - pageRange);
    const end = Math.min(totalPages - 1, currentPage + pageRange);
 
    pages.push(1);
 
    if (start > 2) pages.push("...");
 
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
 
    if (end < totalPages - 1) pages.push("...");
 
    if (totalPages > 1) pages.push(totalPages);
 
    return pages;
  };
 
  return (
    <div className="modern-pagination">
      {/* First */}
      <button
        className="modern-page-button"
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
      >
        &laquo;
      </button>
 
      {/* Prev */}
      <button
        className="modern-page-button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        &lt;
      </button>
 
      {/* Pages */}
      {generatePages().map((page, index) => (
        <button
          key={index}
          className={`modern-page-button ${
            currentPage === page ? "active" : ""
          } ${page === "..." ? "dots" : ""}`}
          onClick={() => typeof page === "number" && onPageChange(page)}
          disabled={page === "..."}
        >
          {page}
        </button>
      ))}
 
      {/* Next */}
      <button
        className="modern-page-button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        &gt;
      </button>
 
      {/* Last */}
      <button
        className="modern-page-button"
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
      >
        &raquo;
      </button>
    </div>
  );
};
 
export default PaginationComponent;