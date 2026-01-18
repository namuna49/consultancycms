import React from "react";
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  Tag,
  CheckCircle,
  Users,
  BookOpen,
  Image as ImageIcon,
} from "lucide-react";

const ViewPopularCourse = ({ course, onBack }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-gray-50 p-4 md:p-6 border-b">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white rounded-lg transition-colors shadow-sm"
            title="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800">
              Course Details
            </h2>
            <p className="text-sm text-gray-600">
              Viewing complete information about this course
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-8">
        {/* Course Image and Basic Info */}
        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          {/* Course Image */}
          <div className="lg:w-1/3">
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <h3 className="text-sm font-medium text-gray-500 mb-4">
                Course Image
              </h3>
              {course.image ? (
                <div className="w-full h-64 rounded-lg overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-64 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-gray-400 mb-3" />
                  <p className="text-gray-500 text-sm">No Image Available</p>
                </div>
              )}
            </div>
          </div>

          {/* Course Details */}
          <div className="lg:w-2/3">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {course.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                <Tag className="w-3 h-3" />
                {course.category}
              </span>
              <span
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-full ${
                  course.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                <CheckCircle className="w-3 h-3" />
                {course.status}
              </span>
            </div>

            <p className="text-gray-600 mb-6">{course.description}</p>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-sm font-medium">Price</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {course.price}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">Duration</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {course.duration}
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Main Description Section */}
        {course.mainDescription && (
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-800">
                Course Description
              </h3>
            </div>
            <div className="bg-gray-50 rounded-xl p-5 md:p-6">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {course.mainDescription}
              </p>
            </div>
          </section>
        )}
        {/* Features Section */}
        {course.features && course.features.length > 0 ? (
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-6">
              <Users className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-800">
                Course Features
              </h3>
              <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                {course.features.length} features
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {course.features.map((feature, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow bg-white"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-sm">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="mb-10">
            <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h4 className="text-gray-700 font-medium mb-2">
                No Features Added
              </h4>
              <p className="text-gray-500 text-sm">
                This course doesn't have any features defined yet.
              </p>
            </div>
          </section>
        )}
        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-8 pt-6 border-t">
          <button
            onClick={onBack}
            className="px-5 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Back to Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewPopularCourse;
