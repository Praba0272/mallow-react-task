/**
 * Calculate skip value from page number and limit
 * @param {number} page - Current page (1-based)
 * @param {number} limit - Items per page
 * @returns {number} Skip value for API
 */
export const calculateSkip = (page, limit) => {
  return (page - 1) * limit;
};

/**
 * Calculate current page from skip and limit
 * @param {number} skip - Skip value from API
 * @param {number} limit - Items per page
 * @returns {number} Current page (1-based)
 */
export const calculateCurrentPage = (skip, limit) => {
  return Math.floor(skip / limit) + 1;
};

/**
 * Calculate total pages from total items and limit
 * @param {number} total - Total number of items
 * @param {number} limit - Items per page
 * @returns {number} Total number of pages
 */
export const calculateTotalPages = (total, limit) => {
  return Math.ceil(total / limit);
};

/**
 * Generate pagination info for display
 * @param {number} skip - Skip value
 * @param {number} limit - Items per page
 * @param {number} total - Total items
 * @returns {Object} Pagination info
 */
export const getPaginationInfo = (skip, limit, total) => {
  const currentPage = calculateCurrentPage(skip, limit);
  const totalPages = calculateTotalPages(total, limit);
  const startItem = skip + 1;
  const endItem = Math.min(skip + limit, total);

  return {
    currentPage,
    totalPages,
    startItem,
    endItem,
    total,
    limit,
    skip
  };
};
