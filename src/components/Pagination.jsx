const Pagination = ({ page, total, onPageChange }) => {
  const pageCount = Math.max(1, Math.ceil(total / 100));

  return (
    <div className="pagination">
      <button
        type="button"
        className="button button-dark"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </button>

      <span>
        Page {page} of {pageCount}
      </span>

      <button
        type="button"
        className="button button-dark"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
