import React from "react";
import "./pagination.css";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  maxVisible?: number;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  maxVisible = 5,
}) => {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;

    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - maxVisible + 1);
    }

    if (start > 1) pages.push(1, "...");
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages) pages.push("...", totalPages);

    return pages;
  };

  return (
    <div className="pagination-number-container">
      <button
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
        className="pagination-number-btn"
        disabled={currentPage === 1}
      >
        Previous
      </button>

      {getPageNumbers().map((num, idx) =>
        typeof num === "number" ? (
          <button
            key={idx}
            onClick={() => onPageChange(num)}
            className={`pagination-number-btn ${
              currentPage === num ? "active-page" : ""
            }`}
          >
            {num}
          </button>
        ) : (
          <span key={idx} className="pagination-ellipsis">
            {num}
          </span>
        )
      )}

      <button
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        className="pagination-number-btn"
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
