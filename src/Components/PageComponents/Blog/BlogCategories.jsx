import React, { useEffect, useState } from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";

const STORAGE_KEY = "blog_categories";

const schema = Yup.object().shape({
  status: Yup.string().required("Status is required"),
});

export default function BlogCategories() {
  const [data, setData] = useState([]);
  const [editItem, setEditItem] = useState(null);

  useEffect(() => {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
      setData(JSON.parse(storedData));
    }
  }, []);

  const saveToStorage = (items) => {
    setData(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  const handleDelete = (id) => {
    const filteredData = data.filter((item) => item.id !== id);
    saveToStorage(filteredData);
    toast.success("Category deleted successfully!");
  };

  const handleSubmit = (values, resetForm) => {
    if (editItem) {
      const updatedData = data.map((item) =>
        item.id === editItem.id ? { ...item, status: values.status } : item,
      );
      saveToStorage(updatedData);
      toast.success("Category updated successfully!");
      setEditItem(null);
    } else {
      const newItem = {
        id: Date.now(),
        status: values.status,
      };
      saveToStorage([...data, newItem]);
      toast.success("Category added successfully!");
    }

    resetForm();
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Left Info */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Blog Categories
          </h3>
          <p className="text-sm text-gray-600">
            Add, edit, or delete blog categories for organizing your blog posts.
          </p>
        </div>

        {/* Right Content */}
        <div className="w-[75%]">
          <div className="w-full bg-white rounded-xl shadow-xl p-6 flex flex-col gap-6">
            <Formik
              enableReinitialize
              initialValues={{
                status: editItem ? editItem.status : "",
              }}
              validationSchema={schema}
              onSubmit={(values, { resetForm }) =>
                handleSubmit(values, resetForm)
              }
            >
              {({ handleSubmit }) => (
                <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Status *
                    </label>
                    <Field
                      name="status"
                      type="text"
                      placeholder="Enter blog category name"
                      className="border border-gray-300 px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-900"
                    />
                    <ErrorMessage
                      name="status"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="bg-blue-900 hover:bg-blue-800 transition text-white text-sm font-semibold py-2.5 px-10 rounded-full"
                    >
                      {editItem ? "Update" : "Submit"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => setEditItem(null)}
                        className="bg-blue-700 hover:bg-blue-600 transition text-white text-sm font-semibold py-2.5 px-6 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>

                  {/* Category List */}
                  <div className="grid grid-cols-4 gap-5 mt-6">
                    {data.map((val) => (
                      <div
                        key={val.id}
                        className="bg-gray-100 group relative overflow-hidden 
                        w-full rounded-md shadow-md flex flex-col items-center justify-center py-10"
                      >
                        <div className="text-base font-semibold text-gray-700">
                          {val.status}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-5 absolute -bottom-10 group-hover:bottom-3 transition-all duration-500">
                          <div
                            onClick={() => handleDelete(val.id)}
                            className="h-10 w-10 cursor-pointer text-blue-900 bg-white flex items-center justify-center rounded"
                          >
                            <MdDelete />
                          </div>

                          <div
                            onClick={() => setEditItem(val)}
                            className="h-10 w-16 cursor-pointer text-gray-700 bg-white flex items-center justify-center font-medium rounded"
                          >
                            Edit
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
