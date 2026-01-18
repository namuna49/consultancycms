import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { BsImages } from "react-icons/bs";

const PAGE_NAME = "about";

const schema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  subtitle: Yup.string().required("Subtitle is required"),
  imageurl: Yup.string().required("Image is required"),
});

const AboutTopsection = () => {
  const [previewImage, setPreviewImage] = useState("");

  const fileUpload = (file, setFieldValue) => {
    // For static version, just create local preview URL
    const imageUrl = URL.createObjectURL(file);
    setPreviewImage(imageUrl);
    setFieldValue("imageurl", imageUrl);
  };

  return (
    <div className="w-full py-10 px-6">
      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-12 lg:col-span-3">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Top Hero Section
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            Manage the hero section content displayed on the About page.
          </p>
        </div>

        {/* Right Form */}
        <div className="col-span-12 lg:col-span-9">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <Formik
              enableReinitialize
              initialValues={{
                title: "",
                subtitle: "",
                page: PAGE_NAME,
                imageurl: previewImage || "",
              }}
              validationSchema={schema}
              onSubmit={(values) => {
                console.log("Form Submitted:", values);
                alert("Form submitted! Check console for values.");
              }}
            >
              {({ values, setFieldValue }) => (
                <Form className="p-6 space-y-6">
                  {/* Image */}
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Hero Image *
                    </label>

                    <label
                      htmlFor="top-image"
                      className="mt-2 relative group border-2 border-dashed rounded-xl h-56 flex items-center justify-center cursor-pointer overflow-hidden bg-gray-50 hover:border-red-400 transition"
                    >
                      {values.imageurl ? (
                        <>
                          <img
                            src={values.imageurl}
                            alt="preview"
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-sm transition">
                            Change Image
                          </div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center text-gray-400">
                          <BsImages className="text-5xl mb-2" />
                          <span className="text-sm">Upload Image</span>
                        </div>
                      )}
                    </label>

                    <input
                      id="top-image"
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        fileUpload(file, setFieldValue);
                      }}
                    />

                    <ErrorMessage
                      name="imageurl"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  {/* Title */}
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Title *
                    </label>
                    <Field
                      name="title"
                      className="mt-1 w-full rounded-lg border px-4 py-2.5 focus:ring-2 focus:ring-red-500 outline-none"
                    />
                    <ErrorMessage
                      name="title"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  {/* Subtitle */}
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Subtitle *
                    </label>
                    <Field
                      name="subtitle"
                      className="mt-1 w-full rounded-lg border px-4 py-2.5 focus:ring-2 focus:ring-red-500 outline-none"
                    />
                    <ErrorMessage
                      name="subtitle"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  {/* Page */}
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Page
                    </label>
                    <Field
                      as="select"
                      name="page"
                      disabled
                      className="mt-1 w-full rounded-lg border px-4 py-2.5 bg-gray-100 cursor-not-allowed"
                    >
                      <option value="about">About</option>
                    </Field>
                  </div>

                  {/* Submit */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={
                        !values.imageurl || !values.title || !values.subtitle
                      }
                      className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white py-3 rounded-xl font-medium transition"
                    >
                      Save Top Hero Section
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutTopsection;
