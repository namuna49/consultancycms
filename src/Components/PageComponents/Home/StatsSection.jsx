"use client";

import { Formik, Form, Field, FieldArray } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";

/* ================= VALIDATION ================= */
const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  subtitle: Yup.string().required("Subtitle is required"),
  stats: Yup.array()
    .of(
      Yup.object().shape({
        label: Yup.string().required("Required"),
        value: Yup.string().required("Required"),
        suffix: Yup.string(),
      })
    )
    .min(1)
    .max(4),
});

const STORAGE_KEY = "cms_stats_section";

export default function StatsSection() {
  const [data, setData] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setData(JSON.parse(saved));
    else setShowForm(true);
  }, []);

  const handleSubmit = (values) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    setData(values);
    toast.success("Stats section saved");
    setShowForm(false);
  };

  const defaultValues = {
    title: "Our Achievements",
    subtitle: "What we have accomplished so far",
    stats: [
      { value: "12+", label: "Years Of Experience", suffix: "" },
      { value: "700+", label: "Total Courses", suffix: "" },
      { value: "1k+", label: "Satisfied Students", suffix: "" },
      { value: "100+", label: "Awards & Certificates", suffix: "" },
    ],
  };

  return (
    <div className="w-full py-6">
      <div className="grid grid-cols-12 gap-10">
        {/* LEFT INFO */}
        <div className="col-span-4">
          <h3 className="text-xl font-semibold text-blue-900 mb-3">
            Milestone Section
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Manage milestone numbers displayed on your website such as
            experience, students, courses, and achievements.
          </p>
        </div>

        {/* RIGHT CONTENT */}
        <div className="col-span-8 space-y-6">
          {data && !showForm && (
            <div className="bg-white rounded-2xl shadow-lg p-8 relative">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-blue-900">
                  {data.title}
                </h2>
                <p className="text-gray-600 mt-2">{data.subtitle}</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {data.stats.map((s, i) => (
                  <div
                    key={i}
                    className="bg-blue-50 border border-blue-100 rounded-xl py-10 text-center shadow-sm"
                  >
                    <div className="text-3xl font-extrabold text-blue-900">
                      {s.value}
                    </div>
                    <div className="text-gray-700 font-medium mt-2 text-sm">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowForm(true)}
                className="absolute top-6 right-6 bg-blue-900 hover:bg-blue-800 text-white px-6 py-2 rounded-lg"
              >
                Edit Section
              </button>
            </div>
          )}

          {showForm && (
            <div className="bg-white rounded-2xl shadow-xl border border-blue-100 p-8">
              <Formik
                enableReinitialize
                initialValues={data || defaultValues}
                validationSchema={schema}
                onSubmit={handleSubmit}
              >
                {({ values }) => (
                  <Form className="space-y-6">
                    {/* TITLE */}
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Title *
                      </label>
                      <Field
                        name="title"
                        className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-900"
                      />
                    </div>

                    {/* SUBTITLE */}
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Subtitle *
                      </label>
                      <Field
                        name="subtitle"
                        className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-200 focus:border-blue-900"
                      />
                    </div>

                    {/* STATS */}
                    <FieldArray name="stats">
                      {({ push, remove }) => (
                        <div className="space-y-4">
                          <h4 className="font-semibold text-blue-900">
                            Milestones
                          </h4>

                          {values.stats.map((_, i) => (
                            <div
                              key={i}
                              className="grid grid-cols-12 gap-4 items-center"
                            >
                              <Field
                                name={`stats.${i}.value`}
                                placeholder="12+"
                                className="col-span-3 border px-3 py-2 rounded-lg"
                              />
                              <Field
                                name={`stats.${i}.label`}
                                placeholder="Label"
                                className="col-span-7 border px-3 py-2 rounded-lg"
                              />
                              <button
                                type="button"
                                onClick={() => remove(i)}
                                className="col-span-2 text-red-600 text-sm"
                              >
                                Remove
                              </button>
                            </div>
                          ))}

                          {values.stats.length < 4 && (
                            <button
                              type="button"
                              onClick={() =>
                                push({ value: "", label: "", suffix: "" })
                              }
                              className="w-full border-2 border-dashed border-blue-900 text-blue-900 py-3 rounded-lg font-medium hover:bg-blue-50"
                            >
                              + Add Milestone
                            </button>
                          )}
                        </div>
                      )}
                    </FieldArray>

                    {/* ACTIONS */}
                    <div className="flex gap-4 pt-6">
                      <button
                        type="submit"
                        className="bg-blue-900 hover:bg-blue-800 text-white px-10 py-3 rounded-lg"
                      >
                        Save Section
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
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
