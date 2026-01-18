import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";

const STORAGE_KEY = "service_cta";

const schema = Yup.object().shape({
  heading: Yup.string().required("Heading is required"),
  description: Yup.string().required("Description is required"),
  buttonText: Yup.string().required("Button text is required"),
  buttonLink: Yup.string().required("Button link is required"),
});

export default function ServiceCTA() {
  const [data, setData] = useState([]);
  const [editItem, setEditItem] = useState(null);

  // Load data
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setData(JSON.parse(stored));
  }, []);

  // Save helper
  const saveData = (items) => {
    setData(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  // Delete CTA
  const handleDelete = (id) => {
    saveData(data.filter((item) => item.id !== id));
    toast.success("CTA deleted successfully");
  };

  // Add / Update
  const handleSubmit = (values, resetForm) => {
    if (editItem) {
      const updated = data.map((item) =>
        item.id === editItem.id ? { ...item, ...values } : item,
      );
      saveData(updated);
      toast.success("CTA updated successfully");
      setEditItem(null);
    } else {
      saveData([...data, { id: Date.now(), ...values }]);
      toast.success("CTA added successfully");
    }
    resetForm();
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Left Info */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Service CTA
          </h3>
          <p className="text-sm text-gray-600">
            Manage service page call-to-action section
          </p>
        </div>

        {/* Right Content */}
        <div className="w-[75%] bg-white rounded-xl shadow-xl p-6">
          <Formik
            enableReinitialize
            initialValues={{
              heading: editItem?.heading || "",
              description: editItem?.description || "",
              buttonText: editItem?.buttonText || "",
              buttonLink: editItem?.buttonLink || "",
            }}
            validationSchema={schema}
            onSubmit={(values, { resetForm }) =>
              handleSubmit(values, resetForm)
            }
          >
            <Form className="flex flex-col gap-5">
              {/* Heading */}
              <div>
                <label className="text-sm font-medium">Heading *</label>
                <Field
                  name="heading"
                  className="w-full border px-4 py-2 rounded-md"
                  placeholder="Start Your Visa Journey Today"
                />
                <ErrorMessage
                  name="heading"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-sm font-medium">Description *</label>
                <Field
                  as="textarea"
                  rows="3"
                  name="description"
                  className="w-full border px-4 py-2 rounded-md"
                  placeholder="Our experts will guide you through every step..."
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Button Text */}
              <div>
                <label className="text-sm font-medium">Button Text *</label>
                <Field
                  name="buttonText"
                  className="w-full border px-4 py-2 rounded-md"
                  placeholder="Schedule Free Consultation"
                />
                <ErrorMessage
                  name="buttonText"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Button Link */}
              <div>
                <label className="text-sm font-medium">Button Link *</label>
                <Field
                  name="buttonLink"
                  className="w-full border px-4 py-2 rounded-md"
                  placeholder="/contact"
                />
                <ErrorMessage
                  name="buttonLink"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-blue-900 text-white px-10 py-2.5 rounded-full"
                >
                  {editItem ? "Update" : "Submit"}
                </button>

                {editItem && (
                  <button
                    type="button"
                    onClick={() => setEditItem(null)}
                    className="bg-blue-700 text-white px-6 py-2.5 rounded-full"
                  >
                    Cancel
                  </button>
                )}
              </div>

              {/* CTA List */}
              <div className="grid grid-cols-2 gap-5 mt-6">
                {data.map((item) => (
                  <div
                    key={item.id}
                    className="bg-gray-100 p-5 rounded-md relative group"
                  >
                    <h4 className="font-semibold text-gray-800">
                      {item.heading}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {item.description}
                    </p>
                    <div className="text-sm mt-2">
                      <span className="font-medium">Button:</span>{" "}
                      {item.buttonText}
                    </div>

                    <div className="absolute right-3 top-3 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                      <button
                        onClick={() => setEditItem(item)}
                        className="bg-white px-3 py-1 rounded text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-white p-2 rounded"
                      >
                        <MdDelete />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
}
