import React, { useEffect, useState } from "react";

const STORAGE_KEY = "blog_posts";

export default function BlogSection() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [editPost, setEditPost] = useState(null);

  const emptyForm = {
    id: null,
    title: "",
    excerpt: "",
    content: "",
    tags: "",
    author: "",
    date: new Date().toISOString().split("T")[0],
    readTime: "5 min read",
    imageUrl: "",
  };

  const [form, setForm] = useState(emptyForm);

  /* ---------- LOAD FROM LOCAL STORAGE ---------- */
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setPosts(JSON.parse(stored));
    } else {
      const defaultPost = [
        {
          id: Date.now(),
          title: "Top Tips for Studying Abroad Successfully",
          excerpt:
            "Discover essential tips for adjusting to a new academic environment.",
          content: "Write your blog content here...",
          tags: ["Study Tips", "Student Life"],
          author: "Admin",
          date: "October 12, 2025",
          readTime: "5 min read",
          imageUrl: "/blogs/study-abroad.jpg",
        },
      ];
      setPosts(defaultPost);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPost));
    }
  }, []);

  const savePosts = (items) => {
    setPosts(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  /* ---------- FORM HANDLERS ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()),
    };

    if (editPost) {
      savePosts(posts.map((p) => (p.id === editPost.id ? payload : p)));
      setEditPost(null);
    } else {
      savePosts([...posts, { ...payload, id: Date.now() }]);
    }

    setForm(emptyForm);
    setIsAdmin(false);
  };

  const handleEdit = (post) => {
    setEditPost(post);
    setForm({ ...post, tags: post.tags.join(", ") });
    setIsAdmin(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this blog?")) {
      savePosts(posts.filter((p) => p.id !== id));
    }
  };

  /* ---------- ADMIN FORM ---------- */
  if (isAdmin) {
    return (
      <div className="max-w-4xl mx-auto py-10">
        <h2 className="text-2xl font-bold mb-6">
          {editPost ? "Edit Blog" : "Create Blog"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-white p-6 rounded-xl shadow"
        >
          {[
            { label: "Title", name: "title" },
            { label: "Excerpt", name: "excerpt" },
            { label: "Author", name: "author" },
            { label: "Image URL", name: "imageUrl" },
            { label: "Tags (comma separated)", name: "tags" },
            { label: "Read Time", name: "readTime" },
          ].map((f) => (
            <div key={f.name}>
              <label className="text-sm font-medium">{f.label}</label>
              <input
                name={f.name}
                value={form[f.name]}
                onChange={handleChange}
                className="w-full border px-4 py-2 rounded"
                required={f.name === "title"}
              />
            </div>
          ))}

          <div>
            <label className="text-sm font-medium">Content</label>
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              rows="6"
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-blue-900 text-white px-6 py-2 rounded"
            >
              {editPost ? "Update" : "Publish"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAdmin(false);
                setEditPost(null);
                setForm(emptyForm);
              }}
              className="bg-gray-300 px-6 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  /* ---------- BLOG LIST ---------- */
  if (!selectedPost) {
    return (
      <div className="max-w-5xl mx-auto py-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Our Blogs</h2>
          <button
            onClick={() => setIsAdmin(true)}
            className="bg-blue-900 text-white px-5 py-2 rounded"
          >
            + Add Blog
          </button>
        </div>

        <div className="grid gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white border rounded-xl p-6 hover:shadow transition"
            >
              <h3
                onClick={() => setSelectedPost(post)}
                className="cursor-pointer text-2xl font-semibold"
              >
                {post.title}
              </h3>

              <p className="text-gray-600 mt-2">{post.excerpt}</p>

              <div className="flex justify-between items-center mt-4">
                <div className="text-sm text-gray-500">
                  {post.author} • {post.date}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(post)}
                    className="text-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ---------- SINGLE BLOG VIEW ---------- */
  return (
    <div className="max-w-3xl mx-auto py-10">
      <button
        onClick={() => setSelectedPost(null)}
        className="text-blue-700 mb-4"
      >
        ← Back to Blog
      </button>

      <div className="flex gap-2 mb-4">
        {selectedPost.tags.map((tag) => (
          <span
            key={tag}
            className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <h1 className="text-4xl font-bold mb-3">{selectedPost.title}</h1>
      <p className="text-gray-600 mb-6">{selectedPost.excerpt}</p>

      <div className="text-sm text-gray-500 mb-6">
        {selectedPost.author} • {selectedPost.date} • {selectedPost.readTime}
      </div>

      {selectedPost.imageUrl && (
        <img src={selectedPost.imageUrl} alt="" className="rounded-xl mb-8" />
      )}

      <div className="prose whitespace-pre-line">{selectedPost.content}</div>
    </div>
  );
}
