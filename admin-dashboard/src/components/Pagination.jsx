export const Pagination = ({ page, setPage, totalPages }) => {
  return (
    <div className="flex justify-center gap-2 items-center mt-6">
      <button
        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        disabled={page === 1}
        className="btn-secondary"
      >
        Prev
      </button>

      <span>
        Page {page} of {totalPages || 1}
      </span>

      <button
        onClick={() => setPage((prev) => (prev < totalPages ? prev + 1 : prev))}
        disabled={page === totalPages}
        className="btn-secondary"
      >
        Next
      </button>
    </div>
  );
};
