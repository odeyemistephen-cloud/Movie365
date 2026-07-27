

function Pagination({ currentPage, totalPages, changePage }) {
  return (
    <div className="flex items-center justify-center gap-4 space-x-2 my-10">
      <button
        onClick={() => changePage(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-md disabled:background-gray-300 disabled:text-gray-500 transition-colors active:bg-red-500 hover:bg-red-600"
      >
        Previous
      </button>

      <span className="text-gray-700">Page {currentPage} 
      </span>

      <button
        onClick={() => changePage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-md disabled:background-gray-300 disabled:text-gray-500 transition-colors active:bg-red-500 hover:bg-red-600"
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;