import React, { useMemo } from "react";
import usePagination from "../hooks/usePagination";

export const PaginationDemo: React.FC = () => {
  // 🔹 Create 123 items (this matches your screenshot)
  const items = useMemo(
    () => Array.from({ length: 123 }, (_, i) => `Item ${i + 1}`),
    []
  );

  const totalItems = items.length;

  // 🔹 Use your custom hook
  const {
    currentPage,
    totalPage,
    startIndex,
    endIndex,
    itemsOnCurrentPage,
    setPage,
    nextPage,
    prevPage,
    canNextPage,
    canPrevPage,
  } = usePagination(totalItems, 10, 1);

  // 🔹 Slice the items using startIndex/endIndex
  const itemsForCurrentPage = items.slice(
    startIndex,
    endIndex + 1
  );

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center" }}>Pagination Demo</h2>

      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <strong>Items per page:</strong> 10
        </div>
        <div>
          <strong>Total Items:</strong> {totalItems}
        </div>
      </div>

      {/* Items */}
      <ul style={{ marginTop: "20px" }}>
        {itemsForCurrentPage.map((item, index) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {/* Pagination Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "20px",
        }}
      >
        <button onClick={prevPage} disabled={!canPrevPage}>
          Previous
        </button>

        <div>
          Page {currentPage} of {totalPage}
        </div>

        <button onClick={nextPage} disabled={!canNextPage}>
          Next
        </button>
      </div>

      {/* Page Number Buttons */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <div style={{ marginBottom: "10px" }}>
          Showing items {startIndex + 1} - {endIndex + 1} (Total on this page:{" "}
          {itemsOnCurrentPage})
        </div>

        {Array.from({ length: totalPage }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setPage(page)}
            style={{
              margin: "2px",
              padding: "6px 12px",
              borderRadius: "5px",
              border:
                currentPage === page ? "2px solid #0066ff" : "1px solid #eb6666ff",
              background: currentPage === page ? "#20a94bff" : "#ffffffff",
              fontWeight: currentPage === page ? "bold" : "normal",
              color : "blue"
            }}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
};