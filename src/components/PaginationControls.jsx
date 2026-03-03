import React from "react";

export default function PaginationControls({ page, totalPages, fetchLinks }) {
  return (
    <div className="flex items-center justify-center gap-6 mt-10 pb-10">
      <button
        disabled={page <= 1}
        onClick={() => fetchLinks(page - 1)}
        className="btn-secondary px-5 py-2 inline-flex items-center gap-2 group disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Previous
      </button>

      <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-sm font-medium">
        <span className="text-white">{page}</span>
        <span className="text-text-secondary">/</span>
        <span className="text-text-secondary">{totalPages}</span>
      </div>

      <button
        disabled={page >= totalPages}
        onClick={() => fetchLinks(page + 1)}
        className="btn-secondary px-5 py-2 inline-flex items-center gap-2 group disabled:opacity-30 disabled:cursor-not-allowed"
      >
        Next
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
