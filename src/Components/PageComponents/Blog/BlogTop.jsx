import React, { useState, useEffect } from "react";

const STORAGE_KEY = "blogCategories";
const BACKGROUND_IMAGE_KEY = "blogCategoriesBackground";

const defaultCategories = [
  { id: 1, name: "Admission Tips", count: 12 },
  { id: 2, name: "Student Stories", count: 8 },
  { id: 3, name: "Country Guides", count: 15 },
  { id: 4, name: "Scholarships", count: 20 },
  { id: 5, name: "Visa Advice", count: 10 },
];

const defaultBackground = {
  imageUrl: "/blog-header-bg.jpg",
  title: "Study Abroad Insights",
  subtitle: "Student stories, visa guidance & global education trends.",
};

const BlogTop = () => {
  const [categories, setCategories] = useState([]);
  const [background, setBackground] = useState(defaultBackground);
  const [form, setForm] = useState({
    id: null,
    name: "",
    count: 0,
  });

  // Load data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    const savedBackground = localStorage.getItem(BACKGROUND_IMAGE_KEY);

    if (savedData) {
      setCategories(JSON.parse(savedData));
    } else {
      setCategories(defaultCategories);
    }

    if (savedBackground) {
      setBackground(JSON.parse(savedBackground));
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(BACKGROUND_IMAGE_KEY, JSON.stringify(background));
  }, [background]);

  // Background image handlers
  const handleBackgroundChange = (key, value) => {
    setBackground((prev) => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        handleBackgroundChange("imageUrl", event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetBackground = () => {
    setBackground(defaultBackground);
  };

  // Category handlers
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      alert("Category name is required!");
      return;
    }

    if (form.id) {
      setCategories(
        categories.map((cat) => (cat.id === form.id ? { ...form } : cat)),
      );
    } else {
      const newCat = {
        ...form,
        id: Date.now(),
        count: parseInt(form.count) || 0,
      };
      setCategories([...categories, newCat]);
    }
    resetForm();
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this category? This won't delete blog posts.")) {
      setCategories(categories.filter((cat) => cat.id !== id));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm({ id: null, name: "", count: 0 });
  };

  const updatePostCount = (id, increment = true) => {
    setCategories(
      categories.map((cat) =>
        cat.id === id
          ? {
              ...cat,
              count: increment ? cat.count + 1 : Math.max(0, cat.count - 1),
            }
          : cat,
      ),
    );
  };

  return (
    <div className="space-y-8">
      {/* Background Image Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Blog Header Section
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Preview */}
          <div>
            <h4 className="text-lg font-medium text-gray-700 mb-4">Preview</h4>
            <div
              className="relative rounded-xl overflow-hidden shadow-lg h-64"
              style={{
                backgroundImage: `url(${background.imageUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-50" />
              <div className="relative z-10 h-full flex flex-col justify-center items-center text-center p-8">
                <h2 className="text-3xl font-bold text-white mb-4">
                  {background.title}
                </h2>
                <p className="text-lg text-gray-200">{background.subtitle}</p>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div>
            <h4 className="text-lg font-medium text-gray-700 mb-4">
              Header Settings
            </h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={background.title}
                  onChange={(e) =>
                    handleBackgroundChange("title", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  placeholder="Enter title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subtitle
                </label>
                <textarea
                  value={background.subtitle}
                  onChange={(e) =>
                    handleBackgroundChange("subtitle", e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  rows="2"
                  placeholder="Enter subtitle"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Background Image
                </label>
                <div className="space-y-3">
                  <div className="flex items-center space-x-4">
                    <input
                      type="text"
                      value={background.imageUrl}
                      onChange={(e) =>
                        handleBackgroundChange("imageUrl", e.target.value)
                      }
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                      placeholder="Enter image URL or upload below"
                    />
                  </div>

                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <label className="cursor-pointer">
                      <div className="flex flex-col items-center">
                        <svg
                          className="w-12 h-12 text-gray-400 mb-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        <span className="text-sm text-gray-600 mb-2">
                          Click to upload background image
                        </span>
                        <span className="text-xs text-gray-500">
                          PNG, JPG, WebP up to 5MB
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={resetBackground}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Reset to Default
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Management Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Manage Blog Categories
        </h3>

        {/* Add/Edit Form */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category Name *
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Admission Tips"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Post Count
              </label>
              <input
                type="number"
                name="count"
                value={form.count}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                min="0"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {form.id ? "Update Category" : "Add Category"}
              </button>
              {form.id && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="ml-2 px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>

        {/* Categories List */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Posts
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-900">
                        {cat.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                        {cat.count} posts
                      </span>
                      <button
                        onClick={() => updatePostCount(cat.id, true)}
                        className="p-1 text-green-600 hover:text-green-800"
                        title="Add post"
                      >
                        +
                      </button>
                      <button
                        onClick={() => updatePostCount(cat.id, false)}
                        className="p-1 text-red-600 hover:text-red-800"
                        title="Remove post"
                      >
                        -
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-3">
                      <button
                        onClick={() => setForm(cat)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {categories.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No categories added yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogTop;
