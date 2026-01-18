import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";

const STORAGE_KEY = "visa_services_steps";

const schema = Yup.object().shape({
  mainTitle: Yup.string().required("Main title is required"),
  mainSubtitle: Yup.string().required("Subtitle is required"),
  steps: Yup.array().of(
    Yup.object().shape({
      title: Yup.string().required("Step title is required"),
      description: Yup.string().required("Step description is required"),
    }),
  ),
});

export default function VisaServicesSteps() {
  const [data, setData] = useState({
    mainTitle: "",
    mainSubtitle: "",
    steps: [],
  });

  // Load stored data
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setData(JSON.parse(stored));
  }, []);

  // Save helper
  const saveData = (items) => {
    setData(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  return (
    <div className="w-full py-10">
      <div className="flex gap-10">
        {/* Left Info */}
        <div className="w-[25%]">
          <h3 className="text-base font-semibold underline mb-2">
            Visa Services
          </h3>
          <p className="text-sm text-gray-600">
            Manage Visa Services section and dynamic steps
          </p>
        </div>

        {/* Right Content */}
        <div className="w-[75%] bg-white rounded-xl shadow-xl p-6">
          <Formik
            enableReinitialize
            initialValues={data}
            validationSchema={schema}
            onSubmit={(values) => {
              saveData(values);
              toast.success("Visa Services updated successfully");
            }}
          >
            {({ values }) => (
              <Form className="flex flex-col gap-5">
                {/* Main Title */}
                <div>
                  <label className="text-sm font-medium">Main Title *</label>
                  <Field
                    name="mainTitle"
                    className="w-full border px-4 py-2 rounded-md"
                    placeholder="Visa Services for Students"
                  />
                  <ErrorMessage
                    name="mainTitle"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                {/* Main Subtitle */}
                <div>
                  <label className="text-sm font-medium">Subtitle *</label>
                  <Field
                    name="mainSubtitle"
                    className="w-full border px-4 py-2 rounded-md"
                    placeholder="Helping you step by step to study abroad"
                  />
                  <ErrorMessage
                    name="mainSubtitle"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                {/* Steps */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Steps
                  </label>
                  <FieldArray name="steps">
                    {({ push, remove }) => (
                      <div className="flex flex-col gap-4">
                        {values.steps?.map((step, index) => (
                          <div
                            key={index}
                            className="border p-4 rounded-md relative"
                          >
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-semibold">
                                Step {index + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() => remove(index)}
                                className="text-red-500 flex items-center gap-1"
                              >
                                <MdDelete /> Remove
                              </button>
                            </div>
                            <Field
                              name={`steps[${index}].title`}
                              className="w-full border px-3 py-2 rounded-md mb-2"
                              placeholder="Step Title"
                            />
                            <ErrorMessage
                              name={`steps[${index}].title`}
                              component="div"
                              className="text-red-500 text-sm"
                            />
                            <Field
                              as="textarea"
                              rows="2"
                              name={`steps[${index}].description`}
                              className="w-full border px-3 py-2 rounded-md"
                              placeholder="Step Description"
                            />
                            <ErrorMessage
                              name={`steps[${index}].description`}
                              component="div"
                              className="text-red-500 text-sm"
                            />
                          </div>
                        ))}

                        <button
                          type="button"
                          onClick={() => push({ title: "", description: "" })}
                          className="bg-blue-900 text-white px-4 py-2 rounded-md mt-2 w-max"
                        >
                          Add Step
                        </button>
                      </div>
                    )}
                  </FieldArray>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="bg-blue-900 text-white px-10 py-2.5 rounded-full mt-4"
                >
                  Save All
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
