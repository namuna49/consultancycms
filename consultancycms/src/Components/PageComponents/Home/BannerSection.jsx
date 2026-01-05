"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";
import toast from "react-hot-toast";
import JoditEditor from "jodit-react";
import { useRef, useState, useEffect } from "react";

const STORAGE_KEY = "banner_section";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  subtitle: Yup.string().required("Subtitle is required"),
  description: Yup.string().required("Description is required"),
  imageid: Yup.mixed().required("Image is required"),
});

export default function BannerSection() {
  const editor = useRef(null);
  const [bannerItem, setBannerItem] = useState(null);
  const [showUpdateForm, setShowUpdateForm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setBannerItem(JSON.parse(saved));
  }, []);

  const handleUpdate = (values, { resetForm }) => {
    const payload = {
      title: values.title,
      subtitle: values.subtitle,
      description: values.description,
      imageid: values.imageid,
      imageUrl: values.imageUrl,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    setBannerItem(payload);
    setShowUpdateForm(false);
    resetForm({ values: payload });
    toast.success("Banner saved successfully!");
  };

  const handleFileUpload = (file, setFieldValue) => {
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setFieldValue("imageid", Date.now());
    setFieldValue("imageUrl", imageUrl);
    toast.success("Image selected!");
  };

  return (
    <div className="w-full py-6">
      <div className="grid grid-cols-12 gap-10">
        {/* LEFT INFO */}
        <div className="col-span-4">
          <h3 className="text-xl font-semibold text-blue-900 mb-3">
            Banner Section
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Manage your homepage banner including image, title, subtitle and
            description. This section appears at the very top of your website.
          </p>
        </div>

        {/* RIGHT CONTENT */}
        <div className="col-span-8 space-y-6">
          {bannerItem && !showUpdateForm && (
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src={bannerItem.imageUrl}
                alt="Banner"
                className="w-full h-[260px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-700/40 flex flex-col justify-center px-10">
                <h2 className="text-3xl font-extrabold text-white">
                  {bannerItem.title}
                </h2>
                <p className="text-blue-100 mt-2 max-w-xl">
                  {bannerItem.subtitle}
                </p>
              </div>

              <button
                onClick={() => setShowUpdateForm(true)}
                className="absolute top-5 right-5 bg-white/20 backdrop-blur text-white px-6 py-2 rounded-lg hover:bg-white/30"
              >
                Edit Banner
              </button>
            </div>
          )}

          {(!bannerItem || showUpdateForm) && (
            <div className="bg-white rounded-2xl shadow-xl border border-blue-100 p-8">
              <Formik
                enableReinitialize
                initialValues={{
                  title: bannerItem?.title || "",
                  subtitle: bannerItem?.subtitle || "",
                  description: bannerItem?.description || "",
                  imageid: bannerItem?.imageid || "",
                  imageUrl: bannerItem?.imageUrl || "",
                }}
                validationSchema={schema}
                onSubmit={handleUpdate}
              >
                {({ values, setFieldValue }) => (
                  <Form className="space-y-6">
                    {/* IMAGE */}
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Banner Image *
                      </label>

                      <label
                        htmlFor="banner-image"
                        className="mt-2 flex items-center justify-center w-full h-[220px] border-2 border-dashed border-blue-200 rounded-xl cursor-pointer bg-blue-50 hover:border-blue-900"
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
                              Click to upload banner image
                            </p>
                          </div>
                        )}
                      </label>

                      <input
                        type="file"
                        accept="image/*"
                        id="banner-image"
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
                        className="w-full border px-4 py-3 rounded-lg"
                        name="title"
                      />
                    </div>

                    {/* SUBTITLE */}
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Subtitle *
                      </label>
                      <Field
                        className="w-full border px-4 py-3 rounded-lg"
                        name="subtitle"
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
                    </div>

                    {/* ACTIONS */}
                    <div className="flex gap-4 pt-4">
                      <button
                        type="submit"
                        className="bg-blue-900 text-white px-10 py-3 rounded-lg"
                      >
                        Save Banner
                      </button>
                      {bannerItem && (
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
