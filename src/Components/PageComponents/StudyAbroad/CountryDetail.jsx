"use client";
import React, { useEffect, useState } from "react";
import { Formik, Form, Field, FieldArray } from "formik";
import toast from "react-hot-toast";
import { MdDelete } from "react-icons/md";

const DEST_KEY = "STUDY_DESTINATIONS_V1";

export default function CountryDetail({ countryId: propCountryId }) {
  const [countries, setCountries] = useState([]);
  const [selectedId, setSelectedId] = useState(propCountryId || null);
  const [dataMap, setDataMap] = useState({});

  useEffect(() => {
    const raw = localStorage.getItem(DEST_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setCountries(parsed.countries || []);
      } catch {
        setCountries([]);
      }
    }
    const raw2 = localStorage.getItem("STUDY_COUNTRY_DETAILS_V1");
    if (raw2) {
      try {
        setDataMap(JSON.parse(raw2));
      } catch {
        setDataMap({});
      }
    }
  }, []);

  useEffect(() => {
    if (propCountryId) setSelectedId(propCountryId);
  }, [propCountryId]);

  const saveDetails = (id, details) => {
    const next = { ...dataMap, [id]: details };
    setDataMap(next);
    localStorage.setItem("STUDY_COUNTRY_DETAILS_V1", JSON.stringify(next));
    toast.success("Country details saved");
  };

  const uploadImage = (file, cb) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => cb(reader.result);
    reader.readAsDataURL(file);
  };

  const selectedCountry = countries.find(
    (c) => String(c.id) === String(selectedId),
  );

  const defaultDetails = {
    heroImage: null,
    headline: selectedCountry
      ? `Study in ${selectedCountry.name}`
      : "Study in Country",
    subHeadline: selectedCountry ? selectedCountry.description : "",
    stats: [
      { label: "Universities", value: selectedCountry?.badge || "" },
      { label: "Student Cities", value: "25+" },
      { label: "International Students", value: "600K+" },
    ],
    infoSections: [
      {
        id: 1,
        title: "Academic Excellence",
        bullets: [
          "Globally respected universities and degrees",
          "Strong focus on academic quality",
        ],
      },
      {
        id: 2,
        title: "Post-Study Work",
        bullets: ["Work options after study", "Graduate routes available"],
      },
    ],
  };

  const existing = selectedId
    ? dataMap[selectedId] || defaultDetails
    : defaultDetails;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Country Detail Editor</h2>

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <label className="block text-sm mb-2">Select Country</label>
        <select
          value={selectedId || ""}
          onChange={(e) => setSelectedId(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="">-- choose country --</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {!selectedId ? (
        <div className="text-sm text-gray-500">
          Select a country to edit its detail page content.
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-4">
          <Formik
            enableReinitialize
            initialValues={existing}
            onSubmit={(values) => saveDetails(selectedId, values)}
          >
            {({ values, setFieldValue }) => (
              <Form className="space-y-4">
                <div>
                  <label className="text-sm block mb-1">
                    Hero Image (large banner)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files && e.target.files[0];
                      if (f)
                        uploadImage(f, (dataUrl) =>
                          setFieldValue("heroImage", dataUrl),
                        );
                    }}
                  />
                  {values.heroImage && (
                    <div className="mt-2 h-40 overflow-hidden rounded">
                      <img
                        src={values.heroImage}
                        alt="hero"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm block mb-1">Headline</label>
                    <Field
                      name="headline"
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                  <div>
                    <label className="text-sm block mb-1">Sub-headline</label>
                    <Field
                      name="subHeadline"
                      className="w-full border px-3 py-2 rounded"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm block mb-2">
                    Top Stats (small cards)
                  </label>
                  <FieldArray name="stats">
                    {({ push, remove }) => (
                      <div className="space-y-2">
                        {values.stats.map((s, idx) => (
                          <div key={idx} className="flex gap-2 items-center">
                            <Field
                              name={`stats.${idx}.label`}
                              className="w-1/3 border px-2 py-1 rounded"
                            />
                            <Field
                              name={`stats.${idx}.value`}
                              className="flex-1 border px-2 py-1 rounded"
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
                          onClick={() => push({ label: "New", value: "" })}
                          className="mt-2 px-3 py-1 border rounded"
                        >
                          + Add stat
                        </button>
                      </div>
                    )}
                  </FieldArray>
                </div>

                <div>
                  <label className="text-sm block mb-2">
                    Info Sections (cards)
                  </label>
                  <FieldArray name="infoSections">
                    {({ push, remove }) => (
                      <div className="space-y-3">
                        {values.infoSections.map((sec, idx) => (
                          <div key={idx} className="border rounded p-3">
                            <div className="flex items-center justify-between">
                              <Field
                                name={`infoSections.${idx}.title`}
                                className="font-semibold w-3/4 border px-2 py-1 rounded"
                              />
                              <button
                                type="button"
                                onClick={() => remove(idx)}
                                className="p-2 bg-white border rounded"
                              >
                                <MdDelete />
                              </button>
                            </div>

                            <div className="mt-2">
                              <FieldArray name={`infoSections.${idx}.bullets`}>
                                {({ push: pushB, remove: removeB }) => (
                                  <div className="space-y-2">
                                    {(
                                      values.infoSections[idx].bullets || []
                                    ).map((b, bi) => (
                                      <div key={bi} className="flex gap-2">
                                        <Field
                                          name={`infoSections.${idx}.bullets.${bi}`}
                                          className="flex-1 border px-2 py-1 rounded"
                                        />
                                        <button
                                          type="button"
                                          onClick={() => removeB(bi)}
                                          className="p-2 bg-white border rounded"
                                        >
                                          <MdDelete />
                                        </button>
                                      </div>
                                    ))}
                                    <button
                                      type="button"
                                      onClick={() => pushB("")}
                                      className="mt-2 px-2 py-1 border rounded"
                                    >
                                      + Add bullet
                                    </button>
                                  </div>
                                )}
                              </FieldArray>
                            </div>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() =>
                            push({
                              id: Date.now(),
                              title: "New Section",
                              bullets: [""],
                            })
                          }
                          className="mt-2 px-3 py-1 border rounded"
                        >
                          + Add section
                        </button>
                      </div>
                    )}
                  </FieldArray>
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-blue-900 text-white px-4 py-2 rounded"
                  >
                    Save Country Details
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      // reset to defaults for this country
                      saveDefaultsForCountry(selectedId);
                    }}
                    className="px-4 py-2 border rounded"
                  >
                    Reset to defaults
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      )}
    </div>
  );

  function saveDefaultsForCountry(id) {
    const c = countries.find((x) => String(x.id) === String(id));
    if (!c) return toast.error("Country not found");
    const def = {
      heroImage: null,
      headline: `Study in ${c.name}`,
      subHeadline: c.description || "",
      stats: [
        { label: "Universities", value: c.badge || "" },
        { label: "Student Cities", value: "25+" },
        { label: "International Students", value: "600K+" },
      ],
      infoSections: [
        {
          id: 1,
          title: "Academic Excellence",
          bullets: [
            "Globally respected universities and degrees",
            "Strong focus on academic quality",
          ],
        },
        {
          id: 2,
          title: "Post-Study Work",
          bullets: ["Work options after study", "Graduate routes available"],
        },
      ],
    };
    saveDetails(id, def);
  }
}
