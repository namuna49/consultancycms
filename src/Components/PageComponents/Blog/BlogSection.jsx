import React, { useState, useEffect } from "react";

const STORAGE_KEY = "blogPosts";

const defaultPosts = [
  {
    id: 1,
    title: "CHOOSING THE RIGHT COLLEGE",
    excerpt:
      "A comprehensive guide to selecting the perfect college for your study abroad journey.",
    content: "Full article content here...",
    category: "Admission Tips",
    tags: ["Rankings", "Location", "Programs", "Cost"],
    author: "Admin",
    date: "2025-09-28",
    readTime: "5 min read",
    imageUrl: "/blogs/college-guide.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Visa Application Tips",
    excerpt: "Essential tips for a successful student visa application.",
    content: "Full article content here...",
    category: "Visa Advice",
    tags: ["Visa", "Documentation"],
    author: "Sweta Kharel",
    date: "2025-08-30",
    readTime: "4 min read",
    imageUrl: "/blogs/visa-tips.jpg",
    featured: false,
  },
];

const BlogSection = () => {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({
    id: null,
    title: "",
    excerpt: "",
    content: "",
    category: "",
    tags: [],
    author: "",
    date: new Date().toISOString().split("T")[0],
    readTime: "5 min read",
    imageUrl: "",
    featured: false,
  });
  const [tagInput, setTagInput] = useState("");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const savedPosts = localStorage.getItem(STORAGE_KEY);
    const savedCats = localStorage.getItem("blogCategories");

    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      setPosts(defaultPosts);
    }

    if (savedCats) {
      setCategories(JSON.parse(savedCats));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.category) {
      alert("Title and category are required!");
      return;
    }

    if (form.id) {
      setPosts(posts.map((post) => (post.id === form.id ? { ...form } : post)));
    } else {
      const newPost = {
        ...form,
        id: Date.now(),
        date: form.date || new Date().toISOString().split("T")[0],
      };
      setPosts([...posts, newPost]);
    }
    resetForm();
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this blog post?")) {
      setPosts(posts.filter((post) => post.id !== id));
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm((prev) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const resetForm = () => {
    setForm({
      id: null,
      title: "",
      excerpt: "",
      content: "",
      category: "",
      tags: [],
      author: "",
      date: new Date().toISOString().split("T")[0],
      readTime: "5 min read",
      imageUrl: "",
      featured: false,
    });
    setTagInput("");
  };

  const toggleFeatured = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, featured: !post.featured } : post,
      ),
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-800">
          Manage Blog Posts ({posts.length} articles)
        </h3>
        <div className="text-sm text-gray-600">
          Featured: {posts.filter((p) => p.featured).length} posts
        </div>
      </div>

      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} className="mb-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title *
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Blog post title"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Excerpt
              </label>
              <textarea
                name="excerpt"
                value={form.excerpt}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                rows="2"
                placeholder="Short description"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Author
              </label>
              <input
                type="text"
                name="author"
                value={form.author}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Author name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image URL
              </label>
              <input
                type="text"
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="/blogs/image.jpg"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tags
          </label>
          <div className="flex items-center space-x-2 mb-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Add a tag"
              onKeyPress={(e) =>
                e.key === "Enter" && (e.preventDefault(), handleAddTag())
              }
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="ml-2 text-blue-600 hover:text-blue-900"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Content
          </label>
          <textarea
            name="content"
            value={form.content}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            rows="6"
            placeholder="Full blog post content..."
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={handleInputChange}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">Featured Post</span>
          </label>

          <div className="flex space-x-3">
            {form.id && (
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {form.id ? "Update Post" : "Create Post"}
            </button>
          </div>
        </div>
      </form>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="font-medium text-gray-900">{post.title}</h4>
                  {post.featured && (
                    <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>{post.category}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.author}</span>
                </div>
                <p className="text-sm text-gray-600 mt-2">{post.excerpt}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex space-x-2 ml-4">
                <button
                  onClick={() => toggleFeatured(post.id)}
                  className={`px-3 py-1 text-sm rounded ${
                    post.featured
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {post.featured ? "Unfeature" : "Feature"}
                </button>
                <button
                  onClick={() => setForm(post)}
                  className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No blog posts yet. Create your first post!
        </div>
      )}
    </div>
  );
};

export default BlogSection;
