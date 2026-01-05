"use client";
import { useState } from "react";
import BannerSection from "./BannerSection";
import StatsSection from "./StatsSection";
import CountriesSectionCMS from "./CountriesSection";
import Intro from "./Intro";

const sections = [
  { id: "banner", label: "Banner" },
  { id: "intro", label: "Intro" },
  { id: "stats", label: "Stats" },
  { id: "countries", label: "Countries" },
];

export default function TopBar() {
  const [activeSection, setActiveSection] = useState("stats");

  const activeSectionData = sections.find((s) => s.id === activeSection);

  const sectionDescriptions = {
    banner:
      "Manage homepage hero banners including images, titles, and descriptions",
    intro: "Edit the introduction section that appears below the banner",
    stats: "Update statistics and milestone numbers displayed on your website",
    countries: "Manage destination countries and their display settings",
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header */}
      <header>
        <div className="max-w-5xl mx-auto px-5 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            Homepage Management
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-5 py-6">
        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-5">
          <div className="border-b border-gray-100 bg-gray-50 px-5 py-3">
            <h2 className="text-sm font-semibold text-gray-800">
              Content Sections
            </h2>
          </div>

          <div className="px-5 py-3">
            <div className="flex gap-2 flex-wrap">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg border transition
                    ${
                      activeSection === section.id
                        ? "bg-blue-900 text-white border-blue-900"
                        : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                    }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active Section Box */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          {/* Section Header */}
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="text-lg font-bold text-gray-900">
              {activeSectionData?.label} Settings
            </h2>
            <p className="text-sm text-gray-600 max-w-xl mt-1">
              {sectionDescriptions[activeSection]}
            </p>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4 pb-3 border-b border-gray-100">
              <span className="bg-gray-100 text-gray-900 font-semibold px-3 py-1 rounded-md">
                Homepage
              </span>
              <span>/</span>
              <span className="font-medium text-gray-900">
                {activeSectionData?.label}
              </span>
            </div>

            {/* Dynamic Section */}
            {activeSection === "banner" && <BannerSection />}
            {activeSection === "intro" && <Intro />}
            {activeSection === "stats" && <StatsSection />}
            {activeSection === "countries" && <CountriesSectionCMS />}
          </div>
        </div>
      </div>
    </div>
  );
}
