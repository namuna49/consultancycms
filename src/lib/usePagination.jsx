import { useState, useEffect } from "react";

const usePagination = (initialData = [], initialItemsPerPage = 5) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);
  const [filteredData, setFilteredData] = useState(initialData);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // Calculate pagination values
  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentItems = filteredData.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, itemsPerPage]);

  // Filter data based on search and category
  useEffect(() => {
    let result = initialData;

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (item) =>
          item.title?.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query) ||
          item.category?.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (selectedCategory) {
      result = result.filter((item) => item.category === selectedCategory);
    }

    setFilteredData(result);
  }, [initialData, searchQuery, selectedCategory]);

  // Handle page change
  const handlePageChange = (page) => {
    const newPage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(newPage);
  };

  // Handle items per page change
  const handleItemsPerPageChange = (e) => {
    const value = parseInt(e.target.value);
    setItemsPerPage(value);
  };

  // Get unique categories from data
  const getUniqueCategories = () => {
    const categories = new Set(initialData.map((item) => item.category));
    return Array.from(categories).filter(Boolean);
  };

  // Search handler
  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  // Category filter handler
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setCurrentPage(1);
  };

  return {
    // State
    currentPage,
    itemsPerPage,
    searchQuery,
    selectedCategory,
    filteredData,

    // Computed values
    currentItems,
    totalItems,
    totalPages,
    startIndex,
    endIndex,

    // Handlers
    handlePageChange,
    handleItemsPerPageChange,
    handleSearch: (e) => handleSearch(e.target.value),
    handleCategoryChange: (e) => handleCategoryChange(e.target.value),
    clearFilters,

    // Utilities
    getUniqueCategories,
    hasFilters: searchQuery || selectedCategory,
  };
};

export default usePagination;
