"use client";
import React, { useEffect, useState } from "react";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";

const STORAGE_KEY = "STUDY_DESTINATIONS_V1";

const countrySchema = Yup.object().shape({
  name: Yup.string().required("Country name required"),
  badge: Yup.string().required("Badge text required"),
  description: Yup.string().required("Description required"),
  topUniversities: Yup.array()
    .of(Yup.string().required("University required"))
    .min(1, "Add at least one university"),
});

export default function Destinations() {
  const [store, setStore] = useState({ countries: [] });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setStore(JSON.parse(raw));
      } catch {
        setStore({ countries: [] });
      }
    }
  }, []);

  const save = (next) => {
    const nextStore = typeof next === "function" ? next(store) : next;
    setStore(nextStore);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStore));
      toast.success("Saved");
    } catch {
      toast.error("Save failed");
    }
  };

  const uploadImageAsDataUrl = (file, cb) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => cb(reader.result);
    reader.onerror = () => toast.error("Image read error");
    reader.readAsDataURL(file);
  };

  const handleAdd = (values, { resetForm }) => {
    const newCountry = { id: Date.now(), ...values };
    save((s) => ({ ...s, countries: [...s.countries, newCountry] }));
    resetForm();
  };

  const handleUpdate = (id, values) => {
    save((s) => ({
      ...s,
      countries: s.countries.map((c) =>
        c.id === id ? { ...c, ...values } : c,
      ),
    }));
    setEditing(null);
  };

  const handleDelete = (id) => {
    save((s) => ({ ...s, countries: s.countries.filter((c) => c.id !== id) }));
    toast.success("Deleted country");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">
        Destinations (Countries) — Admin
      </h2>

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h3 className="font-medium mb-3">Add New Country</h3>

        <Formik
          initialValues={{
            name: "",
            badge: "100+ Universities",
            description: "",
            topUniversities: ["University A", "University B"],
            flagDataUrl: null,
          }}
          validationSchema={countrySchema}
          onSubmit={handleAdd}
        >
          {({ values, setFieldValue }) => (
            <Form className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm mb-1">Country Name</label>
                <Field
                  name="name"
                  className="w-full border px-3 py-2 rounded"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm mb-1">
                  Badge (e.g. 250+ Universities)
                </label>
                <Field
                  name="badge"
                  className="w-full border px-3 py-2 rounded"
                />
                <ErrorMessage
                  name="badge"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-1">Description</label>
                <Field
                  as="textarea"
                  name="description"
                  rows="3"
                  className="w-full border px-3 py-2 rounded"
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm mb-1 block">Top Universities</label>
                <FieldArray name="topUniversities">
                  {({ push, remove }) => (
                    <div className="space-y-2">
                      {values.topUniversities.map((u, idx) => (
                        <div key={idx} className="flex gap-2">
                          <Field
                            name={`topUniversities.${idx}`}
                            className="flex-1 border px-3 py-2 rounded"
                          />
                          <button
                            type="button"
                            onClick={() => remove(idx)}
                            className="p-2 bg-white border rounded"
                          >
                            <MdDelete />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => push("")}
                        className="mt-2 px-3 py-1 bg-white border rounded"
                      >
                        + Add university
                      </button>
                    </div>
                  )}
                </FieldArray>
              </div>

              <div>
                <label className="block text-sm mb-1">
                  Flag Image (PNG/JPG)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files && e.target.files[0];
                    if (f)
                      uploadImageAsDataUrl(f, (dataUrl) =>
                        setFieldValue("flagDataUrl", dataUrl),
                      );
                  }}
                />
                {values.flagDataUrl && (
                  <div className="mt-2">
                    <img
                      src={values.flagDataUrl}
                      alt="flag"
                      className="w-20 h-14 object-cover rounded"
                    />
                  </div>
                )}
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="bg-blue-900 text-white px-4 py-2 rounded"
                >
                  Add Country
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>

      {/* Countries List */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-medium mb-3">All Countries</h3>

        {store.countries.length === 0 ? (
          <div className="text-sm text-gray-500">No countries added yet.</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {store.countries.map((c) => (
              <div key={c.id} className="p-4 border rounded relative group">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-md overflow-hidden border">
                    {c.flagDataUrl ? (
                      <img
                        src={c.flagDataUrl}
                        alt={c.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-sm text-gray-500 bg-gray-50">
                        No flag
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-lg">{c.name}</h4>
                        <div className="text-sm text-gray-500">{c.badge}</div>
                      </div>
                      <div className="text-sm text-gray-500">›</div>
                    </div>

                    <p className="text-sm text-gray-600 mt-2">
                      {c.description}
                    </p>

                    <ul className="mt-3 space-y-1 text-sm">
                      {(c.topUniversities || []).slice(0, 3).map((u, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="text-green-600">✓</span>
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition flex gap-2">
                  <button
                    onClick={() => setEditing(c)}
                    className="bg-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="bg-white p-2 rounded"
                  >
                    <MdDelete />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Drawer / Modal (inline) */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-lg w-full max-w-3xl p-6">
            <h3 className="font-semibold mb-3">Edit {editing.name}</h3>
            <Formik
              enableReinitialize
              initialValues={{ ...editing }}
              validationSchema={countrySchema}
              onSubmit={(values) => handleUpdate(editing.id, values)}
            >
              {({ values, setFieldValue }) => (
                <Form className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm">Country Name</label>
                      <Field
                        name="name"
                        className="w-full border px-3 py-2 rounded"
                      />
                    </div>
                    <div>
                      <label className="text-sm">Badge</label>
                      <Field
                        name="badge"
                        className="w-full border px-3 py-2 rounded"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm">Description</label>
                      <Field
                        as="textarea"
                        name="description"
                        rows="3"
                        className="w-full border px-3 py-2 rounded"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm">Top Universities</label>
                    <FieldArray name="topUniversities">
                      {({ push, remove }) => (
                        <div className="space-y-2 mt-2">
                          {values.topUniversities.map((u, idx) => (
                            <div key={idx} className="flex gap-2">
                              <Field
                                name={`topUniversities.${idx}`}
                                className="flex-1 border px-3 py-2 rounded"
                              />
                              <button
                                type="button"
                                onClick={() => remove(idx)}
                                className="p-2 bg-white border rounded"
                              >
                                <MdDelete />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => push("")}
                            className="mt-2 px-3 py-1 bg-white border rounded"
                          >
                            + Add
                          </button>
                        </div>
                      )}
                    </FieldArray>
                  </div>

                  <div>
                    <label className="text-sm">Change Flag</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files && e.target.files[0];
                        if (f)
                          uploadImageAsDataUrl(f, (dataUrl) =>
                            setFieldValue("flagDataUrl", dataUrl),
                          );
                      }}
                    />
                    {values.flagDataUrl && (
                      <img
                        src={values.flagDataUrl}
                        alt="flag"
                        className="w-28 h-16 object-cover mt-2 rounded"
                      />
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="bg-blue-900 text-white px-4 py-2 rounded"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(null)}
                      className="px-4 py-2 border rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}
    </div>
  );
}
