"use client";
import React, { useEffect, useState } from "react";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";

const STORAGE_KEY = "service_steps_v2";

const mainSchema = Yup.object().shape({
  mainTitle: Yup.string().required("Main title is required"),
  subTitle: Yup.string().required("Subtitle is required"),
});

const stepSchema = Yup.object().shape({
  title: Yup.string().required("Step title is required"),
  description: Yup.string().required("Step description is required"),
  details: Yup.array()
    .of(Yup.string().required("Detail cannot be empty"))
    .min(1, "Add at least one detail"),
});

export default function ServiceSteps() {
  const [store, setStore] = useState({
    mainTitle: "Three Steps to Your International Education",
    subTitle:
      "A structured, transparent process designed for success at every stage of your study abroad journey.",
    steps: [],
    brochure: null,
  });

  const [editItem, setEditItem] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setStore((s) => ({ ...s, ...parsed }));
      }
    } catch (e) {
      console.error("Failed to parse stored service data", e);
    }
  }, []);

  const saveStore = (next) => {
    const updated = typeof next === "function" ? next(store) : next;
    setStore(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save to localStorage", e);
      toast.error("Unable to save (localStorage error)");
    }
  };

  const handleDelete = (id) => {
    saveStore((s) => ({ ...s, steps: s.steps.filter((it) => it.id !== id) }));
    toast.success("Step deleted successfully");
    if (editItem && editItem.id === id) setEditItem(null);
  };

  const handleStepSubmit = (values, { resetForm }) => {
    if (editItem) {
      saveStore((s) => ({
        ...s,
        steps: s.steps.map((it) =>
          it.id === editItem.id ? { ...it, ...values } : it,
        ),
      }));
      toast.success("Step updated successfully");
      setEditItem(null);
    } else {
      saveStore((s) => ({
        ...s,
        steps: [...s.steps, { id: Date.now(), ...values }],
      }));
      toast.success("Step added successfully");
    }
    resetForm();
  };

  const handleMainSave = (values) => {
    saveStore((s) => ({
      ...s,
      mainTitle: values.mainTitle,
      subTitle: values.subTitle,
    }));
    toast.success("Header updated");
  };

  const handleBrochureUpload = async (file) => {
    if (!file) return;
    const allowed = ["application/pdf"];
    if (!allowed.includes(file.type)) {
      toast.error("Only PDF brochures are allowed");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      saveStore((s) => ({ ...s, brochure: { name: file.name, dataUrl } }));
      toast.success("Brochure uploaded");
    };
    reader.onerror = () => {
      toast.error("Failed to read file");
    };
    reader.readAsDataURL(file);
  };

  const removeBrochure = () => {
    saveStore((s) => ({ ...s, brochure: null }));
    toast.success("Brochure removed");
  };

  const openBrochure = () => {
    if (!store.brochure?.dataUrl) {
      toast.error("No brochure uploaded");
      return;
    }
    const w = window.open();
    if (w) {
      w.document.write(
        `<iframe src="${store.brochure.dataUrl}" style="position:fixed;top:0;left:0;width:100%;height:100%;border:none;"></iframe>`,
      );
    } else {
      toast.error("Popup blocked");
    }
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        <div className="w-[28%]">
          <div className="bg-white rounded-xl shadow p-6 sticky top-6">
            <h3 className="text-lg font-semibold mb-1">Process Overview</h3>
            <p className="text-sm text-gray-600 mb-4">
              Select a step to see details and estimated timings.
            </p>

            <div className="space-y-3">
              {store.steps.length === 0 && (
                <div className="text-sm text-gray-500">
                  No steps yet — add one on the right.
                </div>
              )}

              {store.steps.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setEditItem(item)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:bg-blue-50 text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#E6F5FF] flex items-center justify-center text-[#0066A6] font-semibold">
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  <div className="flex-1">
                    <div className="font-medium text-sm text-slate-900">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {item.description}
                    </div>
                  </div>

                  <div className="text-slate-300">›</div>
                </button>
              ))}
            </div>

            <div className="mt-6 bg-gradient-to-r from-[#0066A6] to-[#0099CC] text-white rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  ✈️
                </div>
                <div>
                  <div className="font-semibold">Getting Started</div>
                  <div className="text-xs opacity-90">
                    Free consultation & eligibility check
                  </div>
                </div>
              </div>
              <div className="mt-3 text-sm">
                <strong>Estimated time:</strong> 2–4 weeks
              </div>
            </div>
          </div>
        </div>

        <div className="w-[72%] bg-white rounded-xl shadow-xl p-6">
          <div className="mb-6 border-b pb-6">
            <h4 className="text-base font-semibold mb-2">Section Header</h4>
            <Formik
              enableReinitialize
              initialValues={{
                mainTitle: store.mainTitle || "",
                subTitle: store.subTitle || "",
              }}
              validationSchema={mainSchema}
              onSubmit={(values, { setSubmitting }) => {
                handleMainSave(values);
                setSubmitting(false);
              }}
            >
              {({ isSubmitting }) => (
                <Form className="grid md:grid-cols-2 gap-4 items-start">
                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Main Title
                    </label>
                    <Field
                      name="mainTitle"
                      className="w-full border px-4 py-2 rounded-md"
                    />
                    <ErrorMessage
                      name="mainTitle"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Subtitle
                    </label>
                    <Field
                      name="subTitle"
                      as="textarea"
                      rows="2"
                      className="w-full border px-4 py-2 rounded-md"
                    />
                    <ErrorMessage
                      name="subTitle"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div className="md:col-span-2 flex gap-3 mt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-blue-900 text-white px-6 py-2 rounded-full"
                    >
                      Save Header
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>

          {/* Step Form */}
          <div className="mb-6">
            <h4 className="text-base font-semibold mb-3">
              {editItem ? "Edit Step" : "Add Step"}
            </h4>

            <Formik
              enableReinitialize
              initialValues={{
                title: editItem?.title || "",
                description: editItem?.description || "",
                details: editItem?.details || [
                  "Comprehensive profile assessment",
                ],
              }}
              validationSchema={stepSchema}
              onSubmit={(values, actions) => handleStepSubmit(values, actions)}
            >
              {({ values }) => (
                <Form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">
                        Step Title *
                      </label>
                      <Field
                        name="title"
                        className="w-full border px-4 py-2 rounded-md"
                        placeholder="Personalized Counseling"
                      />
                      <ErrorMessage
                        name="title"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium">
                        Short Description *
                      </label>
                      <Field
                        name="description"
                        className="w-full border px-4 py-2 rounded-md"
                        placeholder="We analyze your academic profile..."
                      />
                      <ErrorMessage
                        name="description"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>
                  </div>

                  {/* Details list (FieldArray) */}
                  <div>
                    <label className="text-sm font-medium">
                      Details (bullet items) *
                    </label>

                    <FieldArray name="details">
                      {({ push, remove }) => (
                        <div className="space-y-2 mt-2">
                          {values.details && values.details.length > 0 ? (
                            values.details.map((d, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-2"
                              >
                                <Field
                                  name={`details.${idx}`}
                                  className="flex-1 border px-3 py-2 rounded-md"
                                  placeholder={`Detail ${idx + 1}`}
                                />
                                <button
                                  type="button"
                                  onClick={() => remove(idx)}
                                  className="p-2 rounded-md bg-white border"
                                  title="Remove detail"
                                >
                                  <MdDelete />
                                </button>
                              </div>
                            ))
                          ) : (
                            <div className="text-sm text-gray-500">
                              No details yet
                            </div>
                          )}

                          <div>
                            <button
                              type="button"
                              onClick={() => push("")}
                              className="mt-2 px-3 py-1 bg-white border rounded-md"
                            >
                              + Add detail
                            </button>
                          </div>
                          <ErrorMessage
                            name="details"
                            component="div"
                            className="text-red-500 text-sm"
                          />
                        </div>
                      )}
                    </FieldArray>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="bg-blue-900 text-white px-8 py-2 rounded-full"
                    >
                      {editItem ? "Update Step" : "Add Step"}
                    </button>

                    {editItem && (
                      <button
                        type="button"
                        onClick={() => setEditItem(null)}
                        className="bg-white border px-4 py-2 rounded-full"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </Form>
              )}
            </Formik>
          </div>

          {/* Steps Grid with edit / delete controls */}
          <div className="mb-6">
            <h4 className="text-base font-semibold mb-3">All Steps</h4>
            {store.steps.length === 0 ? (
              <div className="text-sm text-gray-500">No steps added yet.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {store.steps.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-4 border rounded-lg relative group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#EAF6FF] flex items-center justify-center text-[#0066A6] font-semibold">
                        {String(idx + 1).padStart(2, "0")}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="font-semibold text-slate-900">
                            {item.title}
                          </h5>
                          <div className="text-sm text-slate-500">Progress</div>
                        </div>
                        <p className="text-sm text-slate-600 mt-2">
                          {item.description}
                        </p>

                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {(item.details || []).map((d, i) => (
                            <div
                              key={i}
                              className="p-3 bg-slate-50 rounded-md text-sm text-slate-700 flex items-center gap-2"
                            >
                              <div className="w-2.5 h-2.5 bg-[#0066A6] rounded-full" />
                              <div>{d}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition">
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
            )}
          </div>

          {/* Brochure upload */}
          <div>
            <h4 className="text-base font-semibold mb-3">Brochure</h4>

            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <p className="text-sm text-gray-600 mb-2">
                  Upload a PDF brochure that users can preview or download.
                </p>

                <input
                  id="brochureUpload"
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => {
                    const file = e.target.files && e.target.files[0];
                    if (file) handleBrochureUpload(file);
                    // reset input value so same file can be re-uploaded if needed
                    e.target.value = "";
                  }}
                  className="block"
                />

                {store.brochure && (
                  <div className="mt-3 flex items-center gap-3">
                    <div className="p-3 bg-slate-50 rounded-md">
                      <div className="font-semibold text-slate-800">
                        {store.brochure.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        Uploaded brochure
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={openBrochure}
                        className="px-4 py-2 border rounded-md text-sm"
                      >
                        Preview
                      </button>
                      <a
                        href={store.brochure.dataUrl}
                        download={store.brochure.name}
                        className="px-4 py-2 bg-blue-900 text-white rounded-md text-sm"
                      >
                        Download PDF
                      </a>
                      <button
                        onClick={removeBrochure}
                        className="px-3 py-2 border rounded-md text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Small brochure stats card */}
              <div className="w-[320px] p-4 bg-slate-50 rounded-lg">
                <div className="text-sm font-semibold mb-2">
                  Brochure preview
                </div>
                {store.brochure ? (
                  <div className="h-28 overflow-hidden rounded-md border">
                    <iframe
                      title="brochure-thumb"
                      src={store.brochure.dataUrl}
                      className="w-full h-full"
                    />
                  </div>
                ) : (
                  <div className="h-28 flex items-center justify-center text-sm text-slate-500">
                    No brochure uploaded
                  </div>
                )}

                <div className="mt-3 grid grid-cols-1 gap-2 text-sm">
                  <div>
                    <strong>Partnerships:</strong> Top universities across UK,
                    CAN, USA, AUS
                  </div>
                  <div>
                    <strong>Success rate:</strong> 98% application success
                  </div>
                  <div>
                    <strong>Support:</strong> Visa, accommodation &
                    pre-departure
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
      {/* end main flex */}
    </div>
  );
}
