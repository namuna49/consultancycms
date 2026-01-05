import React from "react";
import { Edit, Eye, Trash2, Plus, Image as ImageIcon } from "lucide-react";
import usePagination from "../../../lib/usePagination";
import Pagination from "../../Pagination/Pagination";
import TableControls from "../../Pagination/TableControls";

const CourseTable = ({ courses, onAdd, onEdit, onView, onDelete }) => {
  const {
    currentPage,
    itemsPerPage,
    searchQuery,
    selectedCategory,
    currentItems,
    totalItems,
    totalPages,
    startIndex,
    endIndex,
    handlePageChange,
    handleItemsPerPageChange,
    handleSearch,
    handleCategoryChange,
    clearFilters,
    getUniqueCategories,
    hasFilters,
  } = usePagination(courses, 10);

  const categories = getUniqueCategories();

  const getCourseValue = (course, key) => {
    if (!course || typeof course !== "object") return "N/A";

    if (typeof course[key] === "undefined") {
      if (key === "title" && course["name"]) return course["name"];
      if (key === "description" && course["desc"]) return course["desc"];
      if (key === "category" && course["type"]) return course["type"];
      if (key === "price" && course["amount"]) return course["amount"];
      if (key === "duration" && course["period"]) return course["period"];
      if (key === "status" && course["active"])
        return course["active"] ? "Active" : "Inactive";
      return "N/A";
    }

    const value = course[key];

    if (key === "price" && typeof value === "number") {
      return `₹${value.toLocaleString("en-IN")}`;
    }

    if (key === "status") {
      if (value === true) return "Active";
      if (value === false) return "Inactive";
      return String(value).charAt(0).toUpperCase() + String(value).slice(1);
    }

    return value || "N/A";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Our Courses & Classes Management
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors justify-center text-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
              Clear Filters
            </button>
          )}
          <button
            onClick={onAdd}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition-colors justify-center font-medium text-sm"
          >
            <Plus className="w-4 h-4" />
            Add New Course
          </button>
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
        {/* Table Controls */}
        <TableControls
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={handleItemsPerPageChange}
          startIndex={startIndex}
          endIndex={endIndex}
          totalItems={totalItems}
          searchQuery={searchQuery}
          onSearchChange={handleSearch}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          categories={categories}
        />

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {[
                  "ID",
                  "Image",
                  "Course",
                  "Category",
                  "Price",
                  "Duration",
                  "Status",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 bg-white">
              {currentItems.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    <div className="flex flex-col items-center">
                      <svg
                        className="w-16 h-16 text-gray-400 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <p className="text-lg font-medium text-gray-700 mb-2">
                        No courses found
                      </p>
                      <p className="text-gray-500 mb-4">
                        {hasFilters
                          ? "Try adjusting your search or filters"
                          : "Click 'Add New Course' to create your first course"}
                      </p>
                      {hasFilters && (
                        <button
                          onClick={clearFilters}
                          className="text-blue-600 hover:text-blue-700 font-medium"
                        >
                          Clear all filters
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                currentItems.map((course, index) => (
                  <tr
                    key={course.id || index}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 md:px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">
                      #{course.id || index + 1 + startIndex}
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <div className="w-12 h-12 rounded overflow-hidden border border-gray-200">
                        {course.image ? (
                          <img
                            src={course.image}
                            alt={getCourseValue(course, "title")}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                            <ImageIcon className="w-5 h-5 text-gray-400" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">
                          {getCourseValue(course, "title")}
                        </p>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                          {getCourseValue(course, "description")}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          getCourseValue(course, "category") === "Language"
                            ? "bg-blue-100 text-blue-800"
                            : getCourseValue(course, "category") ===
                              "Entrance Exams"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {getCourseValue(course, "category")}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-gray-900">
                        {getCourseValue(course, "price")}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">
                        {getCourseValue(course, "duration")}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          getCourseValue(course, "status") === "Active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {getCourseValue(course, "status")}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                      <div className="flex gap-1">
                        <button
                          onClick={() => onView(course)}
                          className="p-1.5 hover:bg-blue-50 rounded transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => onEdit(course)}
                          className="p-1.5 hover:bg-yellow-50 rounded transition-colors"
                          title="Edit Course"
                        >
                          <Edit className="w-4 h-4 text-yellow-600" />
                        </button>
                        <button
                          onClick={() => onDelete(course.id)}
                          className="p-1.5 hover:bg-red-50 rounded transition-colors"
                          title="Delete Course"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {currentItems.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
          />
        )}
      </div>

      {/* Additional Info */}
      <div className="text-center text-gray-500 text-sm mt-8">
        <p>
          Manage all your courses from this dashboard. Add new courses, edit
          existing ones, or view detailed information.
        </p>
        {hasFilters && (
          <p className="mt-2 text-blue-600">
            Showing filtered results. {totalItems} courses match your criteria.
          </p>
        )}
      </div>
    </div>
  );
};

export default CourseTable;
