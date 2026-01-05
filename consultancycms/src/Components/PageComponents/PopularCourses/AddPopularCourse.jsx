import React, { useState } from "react";
import { ArrowLeft, Plus, X, Upload, Image as ImageIcon } from "lucide-react";

const AddPopularCourse = ({ onBack, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: "",
    duration: "",
    description: "",
    image: "",
    status: "Active",
    mainDescription: "",
    features: [
      { title: "", description: "" },
      { title: "", description: "" },
    ],
  });

  const [imagePreview, setImagePreview] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setFormData({ ...formData, image: url });
    setImagePreview(url);
  };

  const handleFeatureChange = (index, field, value) => {
    const updatedFeatures = [...formData.features];
    updatedFeatures[index][field] = value;
    setFormData({ ...formData, features: updatedFeatures });
  };

  const addFeature = () => {
    setFormData({
      ...formData,
      features: [...formData.features, { title: "", description: "" }],
    });
  };

  const removeFeature = (index) => {
    if (formData.features.length > 1) {
      const updatedFeatures = formData.features.filter((_, i) => i !== index);
      setFormData({ ...formData, features: updatedFeatures });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Filter out empty features
    const filteredFeatures = formData.features.filter(
      (feature) =>
        feature.title.trim() !== "" || feature.description.trim() !== ""
    );

    const finalData = {
      ...formData,
      features: filteredFeatures.length > 0 ? filteredFeatures : [],
    };

    onSubmit(finalData);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      price: "",
      duration: "",
      description: "",
      image: "",
      status: "Active",
      mainDescription: "",
      features: [
        { title: "", description: "" },
        { title: "", description: "" },
      ],
    });
    setImagePreview("");
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 md:p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">
            Add New Course
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Fill in the details below to create a new course
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Image Upload Section */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700 border-l-4 border-blue-500 pl-3">
            Course Image
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Image Preview */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Image Preview
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {imagePreview || formData.image ? (
                  <div className="space-y-4">
                    <div className="w-full h-48 rounded-lg overflow-hidden">
                      <img
                        src={imagePreview || formData.image}
                        alt="Course preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, image: "" });
                        setImagePreview("");
                      }}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      Remove Image
                    </button>
                  </div>
                ) : (
                  <div className="py-8">
                    <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 mb-2">No image selected</p>
                    <p className="text-gray-400 text-sm">
                      Image will appear here
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Image Upload Options */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Image
                </label>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-3 text-gray-400" />
                      <p className="mb-1 text-sm text-gray-500">
                        <span className="font-medium">Click to upload</span> or
                        drag and drop
                      </p>
                      <p className="text-xs text-gray-500">
                        PNG, JPG, GIF up to 5MB
                      </p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </label>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter Image URL
                </label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={handleImageUrlChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Basic Information Section */}
        <section className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-700 border-l-4 border-blue-500 pl-3">
            Basic Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Course Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., PTE Coaching Course"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              >
                <option value="">Select Category</option>
                <option value="Language">Language</option>
                <option value="Entrance Exams">Entrance Exams</option>
                <option value="Academic">Academic</option>
                <option value="Professional">Professional</option>
                <option value="Test Preparation">Test Preparation</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Price *
              </label>
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g., ₹12,999"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Duration *
              </label>
              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g., 3 Months"
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Short Description *
            </label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description shown in course listings"
              required
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>
        </section>

        {/* Status Section */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700 border-l-4 border-blue-500 pl-3">
            Course Status
          </h3>
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="status"
                value="Active"
                checked={formData.status === "Active"}
                onChange={handleChange}
                className="w-4 h-4 text-blue-600"
              />
              <div>
                <span className="font-medium text-gray-700">Active</span>
                <p className="text-sm text-gray-500">
                  Course will be visible to students
                </p>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="status"
                value="Inactive"
                checked={formData.status === "Inactive"}
                onChange={handleChange}
                className="w-4 h-4 text-blue-600"
              />
              <div>
                <span className="font-medium text-gray-700">Inactive</span>
                <p className="text-sm text-gray-500">
                  Course will be hidden from students
                </p>
              </div>
            </label>
          </div>
        </section>

        {/* Main Description Section */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700 border-l-4 border-blue-500 pl-3">
            Detailed Description
          </h3>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Main Course Description
            </label>
            <textarea
              name="mainDescription"
              value={formData.mainDescription}
              onChange={handleChange}
              placeholder="Detailed description of the course that will appear on the course page..."
              rows="6"
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
            <p className="text-sm text-gray-500">
              This is the detailed description that students will see when they
              click on the course.
            </p>
          </div>
        </section>

        {/* Features Section */}
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-700 border-l-4 border-blue-500 pl-3">
              Course Features
            </h3>
            <button
              type="button"
              onClick={addFeature}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Feature
            </button>
          </div>

          <div className="space-y-4">
            {formData.features.map((feature, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl p-4 md:p-6 bg-gray-50"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-medium text-gray-600">
                    Feature #{index + 1}
                  </span>
                  {formData.features.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeFeature(index)}
                      className="p-1 hover:bg-red-50 rounded transition-colors"
                      title="Remove feature"
                    >
                      <X className="w-4 h-4 text-red-500" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Feature Title
                    </label>
                    <input
                      type="text"
                      value={feature.title}
                      onChange={(e) =>
                        handleFeatureChange(index, "title", e.target.value)
                      }
                      placeholder="e.g., Expert Trainers"
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Feature Description
                    </label>
                    <textarea
                      value={feature.description}
                      onChange={(e) =>
                        handleFeatureChange(
                          index,
                          "description",
                          e.target.value
                        )
                      }
                      placeholder="Description of this feature..."
                      rows="3"
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 pt-8 border-t">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Reset Form
            </button>
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="inline-block w-4 h-4 mr-2" />
            Create Course
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddPopularCourse;
