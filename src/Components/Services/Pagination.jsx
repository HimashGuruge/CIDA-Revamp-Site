import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => (
  <div className="flex justify-center mt-8 space-x-2">
    <button
      onClick={() => onPageChange(currentPage - 1)}
      className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300"
      disabled={currentPage === 1}
    >
      &lt;
    </button>
    {[...Array(totalPages)].map((_, i) => (
      <button
        key={i}
        onClick={() => onPageChange(i + 1)}
        className={`w-8 h-8 flex items-center justify-center rounded-full ${
          currentPage === i + 1
            ? "bg-[#8DC63E] text-white"
            : "bg-gray-200 text-gray-600 hover:bg-gray-300"
        }`}
      >
        {i + 1}
      </button>
    ))}
    <button
      onClick={() => onPageChange(currentPage + 1)}
      className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300"
      disabled={currentPage === totalPages}
    >
      &gt;
    </button>
  </div>
);

export default Pagination;
