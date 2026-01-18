import React, { useState, useEffect } from "react";

const STORAGE_KEY = "expertsData";

const defaultData = [
  {
    id: 1,
    name: "Namuna Acharya",
    designation: "Founder & CEO",
    description: "Leading the vision and strategy of the organization.",
    imageUrl: "/experts/namuna-acharya.jpg",
  },
  {
    id: 2,
    name: "Dikshya Khanal",
    designation: "Academic Counselor",
    description: "Providing personalized academic guidance and counseling.",
    imageUrl: "/experts/dikshya-khanal.jpg",
  },
  {
    id: 3,
    name: "Sadikshya Gyawali",
    designation: "IELTS Instructor",
    description:
      "Expert in IELTS test preparation and English language training.",
    imageUrl: "/experts/sadikshya-gyawali.jpg",
  },
  {
    id: 4,
    name: "Sweta Kharel",
    designation: "Visa Documentation Expert",
    description: "Specialized in visa processing and documentation support.",
    imageUrl: "/experts/sweta-kharel.jpg",
  },
];

const Team = () => {
  const [experts, setExperts] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: "",
    designation: "",
    description: "",
    imageUrl: "",
  });

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      setExperts(JSON.parse(savedData));
    } else {
      setExperts(defaultData);
    }
  }, []);

  // Save to localStorage whenever experts change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(experts));
  }, [experts]);

  // Handle add or edit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.designation) {
      alert("Name and Designation are required!");
      return;
    }

    if (form.id) {
      // Edit existing
      setExperts(
        experts.map((item) => (item.id === form.id ? { ...form } : item)),
      );
    } else {
      // Add new
      const newItem = { ...form, id: Date.now() };
      setExperts([...experts, newItem]);
    }
    resetForm();
  };

  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this expert?")) {
      setExperts(experts.filter((item) => item.id !== id));
    }
  };

  // Handle edit click
  const handleEdit = (expert) => {
    setForm(expert);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Reset form
  const resetForm = () => {
    setForm({
      id: null,
      name: "",
      designation: "",
      description: "",
      imageUrl: "",
    });
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">
            Meet Our Experts
          </h2>
          <p className="text-gray-700 mb-4">
            Our team of passionate professionals is dedicated to providing
            expert counseling, personalized test preparation, and smooth
            study-abroad experiences for every student.
          </p>
          <p className="text-sm text-gray-500">
            Manage your team members below. Changes are saved automatically.
          </p>
        </div>

        {/* Add/Edit Form */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            {form.id ? "Edit Expert" : "Add New Expert"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter full name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Designation *
                </label>
                <input
                  type="text"
                  name="designation"
                  value={form.designation}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., IELTS Instructor"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                rows="3"
                placeholder="Brief description about the expert"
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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., /experts/john-doe.jpg"
              />
              <p className="text-xs text-gray-500 mt-1">
                Leave empty to use default placeholder image
              </p>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              {form.id && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel Edit
                </button>
              )}
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                {form.id ? "Update Expert" : "Add Expert"}
              </button>
            </div>
          </form>
        </div>

        {/* Display Experts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 relative"
            >
              <div className="p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-gray-200 mb-4 overflow-hidden">
                    {expert.imageUrl ? (
                      <img
                        src={expert.imageUrl}
                        alt={expert.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.parentElement.innerHTML = `
                            <div class="w-full h-full flex items-center justify-center bg-blue-100">
                              <span class="text-blue-600 font-bold text-2xl">
                                ${expert.name.charAt(0)}
                              </span>
                            </div>
                          `;
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-blue-100">
                        <span className="text-blue-600 font-bold text-2xl">
                          {expert.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {expert.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-3">
                    {expert.designation}
                  </p>
                  <p className="text-gray-600 text-sm">{expert.description}</p>
                </div>
              </div>

              {/* Admin actions */}
              <div className="absolute top-3 right-3 flex space-x-2">
                <button
                  onClick={() => handleEdit(expert)}
                  className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
                  title="Edit"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
                <button
                  onClick={() => handleDelete(expert.id)}
                  className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
                  title="Delete"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {experts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No team members added yet. Add your first expert using the form
              above.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Team;
