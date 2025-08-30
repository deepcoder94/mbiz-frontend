"use client";

import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

type PaginationProps = {
  currentPage: number;
  lastPage: number;
  perPage: number;
  onPageChange: (page: number) => void;
  onPerPageChange: (perPage: number) => void;
};

function getPagination(current: number, last: number): (number | "...")[] {
  const delta = 2;
  const range: (number | "...")[] = [];
  const rangeWithDots: (number | "...")[] = [];
  let l: number | undefined;

  for (let i = 1; i <= last; i++) {
    if (i === 1 || i === last || (i >= current - delta && i <= current + delta)) {
      range.push(i);
    }
  }

  for (let i of range) {
    if (l !== undefined) {
      if ((i as number) - l === 2) {
        rangeWithDots.push(l + 1);
      } else if ((i as number) - l > 2) {
        rangeWithDots.push("...");
      }
    }
    rangeWithDots.push(i);
    l = i as number;
  }

  return rangeWithDots;
}

export default function Pagination({
  currentPage,
  lastPage,
  perPage,
  onPageChange,
  onPerPageChange,
}: PaginationProps) {
  const [gotoInput, setGotoInput] = useState("");

  const handleGotoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pageNum = Number(gotoInput);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= lastPage) {
      onPageChange(pageNum);
      setGotoInput("");
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6">
      {/* Page navigation */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
          className="p-2 border rounded disabled:opacity-50"
          aria-label="Previous page"
        >
          <FaChevronLeft />
        </button>

        {getPagination(currentPage, lastPage).map((p, idx) =>
          p === "..." ? (
            <span key={idx} className="px-2 select-none">
              ...
            </span>
          ) : (
            <button
              key={idx}
              onClick={() => onPageChange(p as number)}
              className={`px-3 py-1 border rounded ${
                p === currentPage ? "bg-blue-500 text-white" : ""
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(Math.min(currentPage + 1, lastPage))}
          disabled={currentPage === lastPage}
          className="p-2 border rounded disabled:opacity-50"
          aria-label="Next page"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* Records per page */}
      <div className="flex items-center gap-2">
        <label htmlFor="perPage" className="font-medium">
          Records per page:
        </label>
        <select
          id="perPage"
          value={perPage}
          onChange={(e) => {
            onPerPageChange(Number(e.target.value));
          }}
          className="border rounded px-2 py-1"
        >
          {[5, 10, 20, 50].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
      </div>

      {/* Go to page */}
      <form onSubmit={handleGotoSubmit} className="flex items-center gap-2">
        <label htmlFor="goto" className="font-medium">
          Go to page:
        </label>
        <input
          type="number"
          id="goto"
          min={1}
          max={lastPage}
          value={gotoInput}
          onChange={(e) => setGotoInput(e.target.value)}
          className="w-16 px-2 py-1 border rounded"
          placeholder="Page #"
        />
        <button
          type="submit"
          className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
        >
          Go
        </button>
      </form>
    </div>
  );
}
