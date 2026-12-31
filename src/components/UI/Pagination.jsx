

function Pagination({ currentPage, totalPages, changePage }) {
  return (
    <div className="flex items-center justify-center gap-4 space-x-2 my-10">
      <button
        onClick={() => changePage(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-md px-4 py-2 transition-colors hover:bg-red-600 active:bg-red-500 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 dark:disabled:bg-gray-700"
      >
        Previous
      </button>

      <span className="text-gray-700 dark:text-gray-300">
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={() => changePage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-md px-4 py-2 transition-colors hover:bg-red-600 active:bg-red-500 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 dark:disabled:bg-gray-700"
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;