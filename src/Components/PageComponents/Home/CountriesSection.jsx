"use client";

import { Formik, Form, Field, FieldArray } from "formik";
import { useEffect, useState } from "react";

const STORAGE_KEY = "cms_global_countries";

export default function CountriesSectionCMS() {
  const [data, setData] = useState(null);
  const [edit, setEdit] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setData(JSON.parse(saved));
    else setEdit(true);
  }, []);

  const initialValues = data || {
    title: "Your Global Education Journey Starts Here",
    subtitle:
      "Explore the top countries and universities to achieve your academic dreams abroad with our expert guidance.",
    countries: [
      { name: "Australia", image: "" },
      { name: "USA", image: "" },
      { name: "UK", image: "" },
      { name: "Canada", image: "" },
      { name: "New Zealand", image: "" },
    ],
  };

  const handleSave = (values) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    setData(values);
    setEdit(false);
  };

  return (
    <div className="w-full py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 px-6">
        {/* LEFT INFO */}
        <div className="lg:col-span-4">
          <h3 className="text-xl font-semibold text-blue-900 mb-3">
            Countries Section
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed max-w-md">
            Manage destination countries shown on your homepage. Upload country
            images and update labels easily.
          </p>
        </div>

        {/* RIGHT CONTENT */}
        <div className="lg:col-span-8 space-y-6">
          {/* PREVIEW */}
          {data && !edit && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-blue-900">
                  {data.title}
                </h2>
                <p className="text-gray-600 mt-2">{data.subtitle}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                {data.countries.map((c, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-blue-100 shadow-md">
                      <img
                        src={c.image || "https://via.placeholder.com/300"}
                        alt={c.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="mt-3 font-medium text-gray-800">{c.name}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end mt-10">
                <button
                  onClick={() => setEdit(true)}
                  className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold"
                >
                  Edit Section
                </button>
              </div>
            </div>
          )}

          {/* EDIT FORM */}
          {edit && (
            <div className="bg-white rounded-2xl shadow-xl border border-blue-100 p-8">
              <Formik initialValues={initialValues} onSubmit={handleSave}>
                {({ values, setFieldValue }) => (
                  <Form className="space-y-6">
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Main Title
                      </label>
                      <Field
                        name="title"
                        className="w-full border px-4 py-3 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Subtitle
                      </label>
                      <Field
                        as="textarea"
                        rows="3"
                        name="subtitle"
                        className="w-full border px-4 py-3 rounded-lg"
                      />
                    </div>

                    <FieldArray name="countries">
                      {({ push, remove }) => (
                        <div className="space-y-4">
                          <h4 className="font-semibold text-blue-900">
                            Countries
                          </h4>

                          {values.countries.map((_, i) => (
                            <div
                              key={i}
                              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                            >
                              <Field
                                name={`countries.${i}.name`}
                                placeholder="Country Name"
                                className="md:col-span-3 border px-3 py-2 rounded-lg"
                              />

                              <input
                                type="file"
                                className="md:col-span-7"
                                onChange={(e) => {
                                  const file = e.target.files[0];
                                  if (file) {
                                    setFieldValue(
                                      `countries.${i}.image`,
                                      URL.createObjectURL(file)
                                    );
                                  }
                                }}
                              />

                              <button
                                type="button"
                                onClick={() => remove(i)}
                                className="md:col-span-2 text-red-600 text-sm"
                              >
                                Remove
                              </button>
                            </div>
                          ))}

                          <button
                            type="button"
                            onClick={() => push({ name: "", image: "" })}
                            className="w-full border-2 border-dashed border-blue-900 text-blue-900 py-3 rounded-lg"
                          >
                            + Add Country
                          </button>
                        </div>
                      )}
                    </FieldArray>

                    <div className="flex gap-4 pt-6">
                      <button
                        type="submit"
                        className="bg-blue-900 text-white px-10 py-3 rounded-lg"
                      >
                        Save Section
                      </button>
                      <button
                        type="button"
                        onClick={() => setEdit(false)}
                        className="bg-gray-400 text-white px-8 py-3 rounded-lg"
                      >
                        Cancel
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
