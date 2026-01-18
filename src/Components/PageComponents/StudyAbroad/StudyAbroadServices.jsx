"use client";
import React, { useEffect, useState } from "react";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";

const STORAGE_KEY = "STUDY_SERVICES_V1";

const headerSchema = Yup.object().shape({
  title: Yup.string().required("Main title required"),
  subtitle: Yup.string().required("Subtitle required"),
});

const serviceSchema = Yup.object().shape({
  title: Yup.string().required("Service title required"),
  description: Yup.string().required("Description required"),
  iconLetter: Yup.string()
    .required("Icon letter required")
    .max(1, "Single letter"),
});

export default function StudyAbroadServices() {
  const [store, setStore] = useState({
    title: "Our Study Abroad Support Services",
    subtitle:
      "We provide end-to-end support to help you prepare, apply, and succeed in studying abroad.",
    services: [
      {
        id: Date.now() + 1,
        iconLetter: "U",
        title: "University Selection",
        description:
          "Get guidance to choose the best universities matching your profile and goals.",
      },
      {
        id: Date.now() + 2,
        iconLetter: "V",
        title: "Visa Assistance",
        description:
          "Complete support throughout the visa application and approval process.",
      },
    ],
    brochure: null,
  });

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setStore(JSON.parse(raw));
      } catch (e) {
        console.error("Failed to parse store", e);
      }
    }
  }, []);

  const save = (next) => {
    const nextStore = typeof next === "function" ? next(store) : next;
    setStore(nextStore);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextStore));
      toast.success("Saved");
    } catch (e) {
      toast.error("Unable to save");
    }
  };

  const addService = (values, { resetForm }) => {
    save((s) => ({
      ...s,
      services: [...s.services, { id: Date.now(), ...values }],
    }));
    resetForm();
  };

  const updateService = (id, values) => {
    save((s) => ({
      ...s,
      services: s.services.map((it) =>
        it.id === id ? { ...it, ...values } : it,
      ),
    }));
  };

  const deleteService = (id) => {
    save((s) => ({ ...s, services: s.services.filter((it) => it.id !== id) }));
    toast.success("Deleted");
  };

  const handleBrochureUpload = (file) => {
    if (!file) return;
    if (file.type !== "application/pdf") {
      toast.error("Only PDF accepted");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      save((s) => ({
        ...s,
        brochure: { name: file.name, dataUrl: reader.result },
      }));
    };
    reader.onerror = () => toast.error("Failed to read file");
    reader.readAsDataURL(file);
  };

  const removeBrochure = () => {
    save((s) => ({ ...s, brochure: null }));
    toast.success("Brochure removed");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">
        Study Abroad — Services (Admin)
      </h2>

      {/* Header Editor */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <Formik
          enableReinitialize
          initialValues={{
            title: store.title || "",
            subtitle: store.subtitle || "",
          }}
          validationSchema={headerSchema}
          onSubmit={(values, { setSubmitting }) => {
            save((s) => ({
              ...s,
              title: values.title,
              subtitle: values.subtitle,
            }));
            setSubmitting(false);
            toast.success("Header saved");
          }}
        >
          {({ isSubmitting }) => (
            <Form className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Main Title
                </label>
                <Field
                  name="title"
                  className="w-full border px-3 py-2 rounded"
                />
                <ErrorMessage
                  name="title"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Subtitle
                </label>
                <Field
                  name="subtitle"
                  as="textarea"
                  rows="2"
                  className="w-full border px-3 py-2 rounded"
                />
                <ErrorMessage
                  name="subtitle"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div className="md:col-span-2 flex gap-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-900 text-white px-4 py-2 rounded"
                >
                  Save Header
                </button>
                <button
                  type="button"
                  className="bg-white border px-4 py-2 rounded"
                  onClick={() =>
                    save((s) => ({
                      ...s,
                      title: "Our Study Abroad Support Services",
                      subtitle:
                        "We provide end-to-end support to help you prepare, apply, and succeed in studying abroad.",
                    }))
                  }
                >
                  Reset default
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>

      {/* Services Editor */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h3 className="font-semibold mb-3">Add New Service</h3>
        <Formik
          initialValues={{ iconLetter: "", title: "", description: "" }}
          validationSchema={serviceSchema}
          onSubmit={addService}
        >
          {() => (
            <Form className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
              <div>
                <label className="text-sm">Icon Letter</label>
                <Field
                  name="iconLetter"
                  className="w-full border px-3 py-2 rounded"
                  placeholder="U"
                />
                <ErrorMessage
                  name="iconLetter"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>
              <div>
                <label className="text-sm">Title</label>
                <Field
                  name="title"
                  className="w-full border px-3 py-2 rounded"
                  placeholder="University Selection"
                />
                <ErrorMessage
                  name="title"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm">Description</label>
                <Field
                  name="description"
                  className="w-full border px-3 py-2 rounded"
                  placeholder="Short description..."
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>
              <div className="md:col-span-4 flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-900 text-white px-4 py-2 rounded"
                >
                  Add Service
                </button>
              </div>
            </Form>
          )}
        </Formik>

        <div className="mt-6">
          <h4 className="font-medium mb-2">Existing Services</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {store.services.map((s) => (
              <div key={s.id} className="p-4 border rounded relative group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-700 font-bold">
                    {s.iconLetter}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{s.title}</div>
                    <div className="text-sm text-gray-600 mt-1">
                      {s.description}
                    </div>
                  </div>
                </div>

                <div className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition flex gap-2">
                  <ServiceEditButton
                    service={s}
                    onSave={(vals) => updateService(s.id, vals)}
                    onDelete={() => deleteService(s.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Brochure Manager */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-semibold mb-3">Brochure</h3>
        <p className="text-sm text-gray-600 mb-2">
          Upload a PDF brochure that appears on the public page
          (preview/download).
        </p>

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => {
            const f = e.target.files && e.target.files[0];
            if (f) handleBrochureUpload(f);
            e.target.value = "";
          }}
        />

        {store.brochure && (
          <div className="mt-3 flex items-center gap-3">
            <div>
              <div className="font-semibold">{store.brochure.name}</div>
              <div className="text-xs text-gray-500">Uploaded</div>
            </div>
            <div className="flex gap-2">
              <a
                href={store.brochure.dataUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 border rounded"
              >
                Preview
              </a>
              <a
                href={store.brochure.dataUrl}
                download={store.brochure.name}
                className="px-3 py-2 bg-blue-900 text-white rounded"
              >
                Download
              </a>
              <button
                onClick={removeBrochure}
                className="px-3 py-2 border rounded"
              >
                Remove
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Inline small component used for editing a service card in place.
 * Renders an "Edit" button that toggles a small form.
 */
function ServiceEditButton({ service, onSave, onDelete }) {
  const [editing, setEditing] = useState(false);

  return (
    <div>
      {!editing ? (
        <>
          <button
            onClick={() => setEditing(true)}
            className="bg-white px-3 py-1 rounded"
          >
            Edit
          </button>
          <button onClick={onDelete} className="bg-white p-2 rounded ml-1">
            <MdDelete />
          </button>
        </>
      ) : (
        <Formik
          initialValues={{
            iconLetter: service.iconLetter || "",
            title: service.title || "",
            description: service.description || "",
          }}
          onSubmit={(vals, { setSubmitting }) => {
            onSave(vals);
            setSubmitting(false);
            setEditing(false);
          }}
        >
          {() => (
            <Form className="bg-white p-3 rounded shadow-md w-72">
              <div className="mb-2">
                <Field
                  name="iconLetter"
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div className="mb-2">
                <Field
                  name="title"
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div className="mb-2">
                <Field
                  name="description"
                  className="w-full border px-2 py-1 rounded"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-900 text-white px-3 py-1 rounded"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-3 py-1 border rounded"
                >
                  Cancel
                </button>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </div>
  );
}
