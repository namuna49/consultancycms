import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { FiUpload } from "react-icons/fi";
import { MdDelete, MdEdit } from "react-icons/md";
import { BsImages } from "react-icons/bs";

const STORAGE_KEY = "successStories";

const defaultStories = [
  {
    id: 1,
    image: "",
    name: "Priya Sharma",
    degree: "Master of IT",
    university: "University of Melbourne • 2023",
    testimonial:
      "Education Tree Global didn't just help me get into my dream university—they guided me through every single step. From IELTS prep to visa interview, I always knew exactly what to do next. Now I'm working part-time while studying and couldn't be happier.",
  },
  {
    id: 2,
    image: "",
    name: "Rohan Thapa",
    degree: "Bachelor of Computer Science",
    university: "University of Toronto • 2022",
    testimonial:
      "I was confused about which country to choose. The counselors took time to understand my budget, career goals, and family situation. Their honest advice led me to Canada, and it was the perfect choice. Already got my PR pathway sorted!",
  },
  {
    id: 3,
    image: "",
    name: "Anita Gurung",
    degree: "Master of Finance",
    university: "King's College London • 2024",
    testimonial:
      "The scholarship guidance was game-changing. I received £8,000 in funding I didn't even know existed. The team celebrated with me when I got my offer letter. That personal touch made all the difference during stressful times.",
  },
  {
    id: 4,
    image: "",
    name: "Sanjay Adhikari",
    degree: "Master of Engineering",
    university: "University of Sydney • 2023",
    testimonial:
      "My visa got rejected twice before I found Education Tree Global. They completely restructured my application, prepared me for the interview, and I got approved within 3 weeks. Professional, patient, and genuinely invested in my success.",
  },
];

export default function StudentTestinomial() {
  const [storiesData, setStoriesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Load stories from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setStoriesData(parsed.stories || parsed || defaultStories);
      } catch (e) {
        console.error("Error parsing success stories:", e);
        setStoriesData(defaultStories);
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ stories: defaultStories }),
        );
      }
    } else {
      setStoriesData(defaultStories);
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ stories: defaultStories }),
      );
    }
    setLoading(false);
  }, []);

  // Save to localStorage
  const saveStories = (stories) => {
    setStoriesData(stories);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ stories }));
  };

  // Add new story
  const handleCreate = (values, { resetForm }) => {
    const newStory = {
      id: Date.now(),
      image: values.image,
      name: values.name,
      degree: values.degree,
      university: values.university,
      testimonial: values.testimonial,
    };
    const updated = [...storiesData, newStory];
    saveStories(updated);
    toast.success("Success story added successfully");
    setShowForm(false);
    setPreviewUrl("");
    setUploadedFile(null);
    resetForm();
  };

  // Update existing story
  const handleUpdate = (values, { resetForm }) => {
    const updated = storiesData.map((story) =>
      story.id === editItem.id ? { ...story, ...values } : story,
    );
    saveStories(updated);
    toast.success("Success story updated successfully");
    setEditItem(null);
    setShowForm(false);
    setPreviewUrl("");
    setUploadedFile(null);
    resetForm();
  };

  // Delete story
  const confirmDelete = (id) => {
    const updated = storiesData.filter((story) => story.id !== id);
    saveStories(updated);
    toast.success("Success story deleted successfully");
    setDeleteTarget(null);
  };

  // Handle image upload
  const handleFileUpload = (e, setFieldValue) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error("File size must be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      setPreviewUrl(base64String);
      setUploadedFile(file);
      setFieldValue("image", base64String);
      toast.success("Image uploaded successfully");
    };
    reader.onerror = () => toast.error("Error reading file");
    reader.readAsDataURL(file);
  };

  const handleRemoveFile = (setFieldValue) => {
    setUploadedFile(null);
    setPreviewUrl("");
    setFieldValue("image", "");
  };

  // Simple Delete Modal
  const DeleteModal = ({
    open,
    title,
    description,
    label,
    onCancel,
    onConfirm,
  }) => {
    if (!open) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 animate-fadeIn">
        <div className="bg-white rounded-lg shadow-lg p-6 w-80 animate-slideIn">
          <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
          <p className="text-sm text-gray-600 mb-2">{description}</p>
          {label && <p className="text-xs text-gray-500 mb-4">"{label}"</p>}
          <div className="flex justify-end gap-2">
            <button
              onClick={onCancel}
              className="px-3 py-1 text-gray-700 bg-gray-200 rounded hover:bg-gray-300 text-xs"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-3 py-1 text-white bg-red-600 rounded hover:bg-red-700 text-xs"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="w-full py-10">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-4 text-gray-900 underline">
              Success Stories
            </h3>
            <p className="text-base text-gray-600 leading-loose">
              Manage success stories. Each story includes student photo, name,
              degree, university, and testimonial.
            </p>
          </div>

          <div className="lg:col-span-3">
            <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
              {!showForm && !editItem ? (
                <>
                  <div className="p-5 space-y-6">
                    <div>
                      <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3 block">
                        Success Stories ({storiesData.length})
                      </label>

                      {storiesData.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                          {storiesData.map((story) => (
                            <div
                              key={story.id}
                              className="border border-gray-200 rounded-lg overflow-hidden bg-gray-50 group relative hover:shadow-md transition-all"
                            >
                              <div className="relative w-full h-48 bg-gray-100 rounded-t-lg">
                                <img
                                  src={story.image || ""}
                                  alt={story.name}
                                  className={
                                    story.image
                                      ? "w-full h-full object-cover"
                                      : "hidden"
                                  }
                                />
                                {!story.image && (
                                  <div className="w-full h-full flex items-center justify-center p-4">
                                    <BsImages className="text-gray-300 text-5xl" />
                                  </div>
                                )}
                              </div>

                              <div className="p-5">
                                <h4 className="text-base font-bold text-gray-900 mb-1">
                                  {story.name}
                                </h4>
                                <p className="text-sm text-gray-600 mb-1 font-medium">
                                  {story.degree}
                                </p>
                                <p className="text-xs text-gray-500 mb-4">
                                  {story.university}
                                </p>
                                <p className="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3">
                                  "{story.testimonial}"
                                </p>

                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                  <button
                                    onClick={() => {
                                      setEditItem(story);
                                      setShowForm(true);
                                      setPreviewUrl(story.image || "");
                                      setUploadedFile(null);
                                    }}
                                    className="flex-1 flex items-center justify-center gap-1 text-blue-600 hover:text-blue-700 text-xs font-medium px-2 py-1.5 border border-blue-200 rounded hover:bg-blue-50 transition-all"
                                  >
                                    <MdEdit className="text-sm" />
                                    Edit
                                  </button>
                                  <button
                                    onClick={() =>
                                      setDeleteTarget({
                                        id: story.id,
                                        title: story.name,
                                      })
                                    }
                                    className="flex-1 flex items-center justify-center gap-1 text-red-600 hover:text-red-700 text-xs font-medium px-2 py-1.5 border border-red-200 rounded hover:bg-red-50 transition-all"
                                  >
                                    <MdDelete className="text-sm" />
                                    Delete
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                          <BsImages className="text-gray-300 text-5xl mx-auto mb-3" />
                          <p className="text-sm font-medium text-gray-600">
                            No success stories found
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Add your first success story using the button below
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-3 bg-gray-50 border-t border-gray-200 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(true);
                        setEditItem(null);
                        setPreviewUrl("");
                        setUploadedFile(null);
                      }}
                      className="bg-[#110053] hover:bg-[#1a0070] transition-all text-white text-xs font-semibold py-2 px-5 rounded-lg shadow-sm"
                    >
                      Add New Success Story
                    </button>
                  </div>
                </>
              ) : (
                <Formik
                  enableReinitialize
                  initialValues={{
                    image: editItem ? editItem.image : "",
                    name: editItem ? editItem.name : "",
                    degree: editItem ? editItem.degree : "",
                    university: editItem ? editItem.university : "",
                    testimonial: editItem ? editItem.testimonial : "",
                  }}
                  validationSchema={Yup.object({
                    image: Yup.string().nullable(),
                    name: Yup.string()
                      .required("Student name is required")
                      .min(2),
                    degree: Yup.string().required("Degree is required").min(3),
                    university: Yup.string()
                      .required("University is required")
                      .min(5),
                    testimonial: Yup.string()
                      .required("Testimonial is required")
                      .min(10),
                  })}
                  onSubmit={editItem ? handleUpdate : handleCreate}
                >
                  {({ handleSubmit, resetForm, setFieldValue }) => (
                    <Form onSubmit={handleSubmit}>
                      {/* Form content here ... */}
                      {/* Keep your existing form JSX */}
                    </Form>
                  )}
                </Formik>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <DeleteModal
        open={!!deleteTarget}
        title="Delete success story"
        description="Are you sure you want to delete this success story?"
        label={deleteTarget?.title}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && confirmDelete(deleteTarget.id)}
      />
    </div>
  );
}
