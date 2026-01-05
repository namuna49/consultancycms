"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import { useRef, useState, useEffect } from "react";

const STORAGE_KEY = "intro_section";

/* ---------------- VALIDATION ---------------- */
const getSchema = (hasImage) =>
  Yup.object().shape({
    title: Yup.string().required("Title is required"),
    subtitle: Yup.string().required("Subtitle is required"),
    description: Yup.string().required("Description is required"),
    imageid: hasImage
      ? Yup.mixed().nullable()
      : Yup.mixed().required("Image is required"),
  });

export default function Intro() {
  const editor = useRef(null);
  const [introItem, setIntroItem] = useState(null);
  const [showUpdateForm, setShowUpdateForm] = useState(false);

  /* ---------------- LOAD ---------------- */
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setIntroItem(JSON.parse(saved));
  }, []);

  /* ---------------- SAVE ---------------- */
  const handleUpdate = (values, { resetForm }) => {
    const payload = {
      title: values.title,
      subtitle: values.subtitle,
      description: values.description,
      imageid: values.imageid,
      imageUrl: values.imageUrl,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    setIntroItem(payload);
    setShowUpdateForm(false);
    resetForm({ values: payload });
    toast.success("Intro section saved successfully!");
  };

  /* ---------------- IMAGE ---------------- */
  const handleFileUpload = (file, setFieldValue) => {
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setFieldValue("imageid", Date.now());
    setFieldValue("imageUrl", imageUrl);
    toast.success("Image selected!");
  };

  return (
    <div className="w-full py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-10">
        {/* LEFT INFO */}
        <div className="col-span-4">
          <h3 className="text-xl font-semibold text-blue-900 mb-3">
            Intro Section
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Edit intro content shown below the banner including image, title,
            subtitle, and description.
          </p>
        </div>

        {/* RIGHT CONTENT */}
        <div className="col-span-8 space-y-6">
          {/* PREVIEW */}
          {introItem && !showUpdateForm && (
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden relative">
              <div className="grid grid-cols-2 gap-8 p-8 items-center">
                <img
                  src={introItem.imageUrl}
                  alt="Intro"
                  className="w-full h-[240px] object-cover rounded-xl"
                />

                <div>
                  <h2 className="text-2xl font-bold text-blue-900">
                    {introItem.title}
                  </h2>
                  <p className="text-gray-600 mt-2">{introItem.subtitle}</p>

                  <div
                    className="text-sm text-gray-600 mt-4 line-clamp-4"
                    dangerouslySetInnerHTML={{
                      __html: introItem.description,
                    }}
                  />
                </div>
              </div>

              <button
                onClick={() => setShowUpdateForm(true)}
                className="absolute top-5 right-5 bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-800"
              >
                Edit Intro
              </button>
            </div>
          )}

          {/* FORM */}
          {(!introItem || showUpdateForm) && (
            <div className="bg-white rounded-2xl shadow-xl border border-blue-100 p-8">
              <Formik
                enableReinitialize
                initialValues={{
                  title: introItem?.title || "",
                  subtitle: introItem?.subtitle || "",
                  description: introItem?.description || "",
                  imageid: introItem?.imageid || "",
                  imageUrl: introItem?.imageUrl || "",
                }}
                validationSchema={getSchema(!!introItem?.imageUrl)}
                onSubmit={handleUpdate}
              >
                {({ values, setFieldValue }) => (
                  <Form className="space-y-6">
                    {/* IMAGE */}
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Intro Image *
                      </label>

                      <label
                        htmlFor="intro-image"
                        className="mt-2 flex items-center justify-center w-full h-[220px] border-2 border-dashed border-blue-200 rounded-xl cursor-pointer bg-blue-50 hover:border-blue-900 transition"
                      >
                        {values.imageUrl ? (
                          <img
                            src={values.imageUrl}
                            alt="preview"
                            className="w-full h-full object-cover rounded-xl"
                          />
                        ) : (
                          <div className="text-center">
                            <BsImages className="text-6xl text-blue-400 mx-auto mb-2" />
                            <p className="text-blue-600 text-sm">
                              Click to upload intro image
                            </p>
                          </div>
                        )}
                      </label>

                      <input
                        type="file"
                        accept="image/*"
                        id="intro-image"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e.target.files[0], setFieldValue)
                        }
                      />

                      <ErrorMessage
                        name="imageid"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>

                    {/* TITLE */}
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Title *
                      </label>
                      <Field
                        name="title"
                        className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-200"
                      />
                      <ErrorMessage
                        name="title"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    {/* SUBTITLE */}
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Subtitle *
                      </label>
                      <Field
                        name="subtitle"
                        className="w-full border px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-200"
                      />
                      <ErrorMessage
                        name="subtitle"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    {/* DESCRIPTION */}
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Description *
                      </label>
                      <JoditEditor
                        ref={editor}
                        value={values.description}
                        onBlur={(content) =>
                          setFieldValue("description", content)
                        }
                      />
                      <ErrorMessage
                        name="description"
                        component="div"
                        className="text-red-500 text-sm"
                      />
                    </div>

                    {/* ACTIONS */}
                    <div className="flex gap-4 pt-4">
                      <button
                        type="submit"
                        className="bg-blue-900 text-white px-10 py-3 rounded-lg hover:bg-blue-800"
                      >
                        Save Intro
                      </button>

                      {introItem && (
                        <button
                          type="button"
                          onClick={() => setShowUpdateForm(false)}
                          className="bg-gray-400 text-white px-8 py-3 rounded-lg"
                        >
                          Cancel
                        </button>
                      )}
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
