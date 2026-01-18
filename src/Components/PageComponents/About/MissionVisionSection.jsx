import React, { useState, useEffect } from "react";

const STORAGE_KEY = "missionVisionData";

const defaultData = [
  {
    id: 1,
    title: "Our Mission",
    description:
      "To empower students through quality counseling, test preparation, and end-to-end study abroad support — helping them unlock opportunities that shape their academic and professional futures.",
    iconUrl: "/mission.png",
  },
  {
    id: 2,
    title: "Our Vision",
    description:
      "To become Nepal’s most trusted education consultancy, recognized for ethical guidance, excellence in results, and our role in shaping globally competent individuals.",
    iconUrl: "/vision.png",
  },
];

const MissionVisionSection = () => {
  const [sections, setSections] = useState([]);
  const [form, setForm] = useState({
    id: null,
    title: "",
    description: "",
    iconUrl: "",
  });

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      setSections(JSON.parse(savedData));
    } else {
      setSections(defaultData);
    }
  }, []);

  // Save to localStorage whenever sections change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sections));
  }, [sections]);

  // Handle add or edit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.id) {
      // Edit existing
      setSections(
        sections.map((item) => (item.id === form.id ? { ...form } : item)),
      );
    } else {
      // Add new
      const newItem = { ...form, id: Date.now() };
      setSections([...sections, newItem]);
    }
    setForm({ id: null, title: "", description: "", iconUrl: "" });
  };

  // Handle delete
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this section?")) {
      setSections(sections.filter((item) => item.id !== id));
    }
  };

  // Handle edit click
  const handleEdit = (item) => {
    setForm(item);
  };

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">
          Our Mission & Vision
        </h2>
        <p className="text-gray-700 mb-12">
          Manage your mission & vision content below. Changes are saved
          automatically.
        </p>

        {/* Display sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg p-6 flex items-start space-x-4 relative"
            >
              <img
                src={item.iconUrl}
                alt={item.title}
                className="w-16 h-16 object-contain rounded-full"
              />
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
              {/* Admin actions */}
              <div className="absolute top-2 right-2 flex space-x-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="text-blue-600 hover:text-blue-800 font-semibold"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-600 hover:text-red-800 font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
