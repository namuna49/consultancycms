import React, { useState, useEffect } from "react";
import CourseTable from "./CourseTable";
import AddPopularCourse from "./AddPopularCourse";
import EditPopularCourse from "./EditPopularCourse";
import ViewPopularCourse from "./ViewPopularCourse";

const defaultCourses = [
  {
    id: 1,
    title: "PTE Coaching Course",
    category: "Language",
    price: "₹12,999",
    duration: "3 Months",
    description:
      "Ace your PTE exam with expert-led coaching and smart strategies.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    status: "Active",
    mainDescription:
      "Our PTE coaching program is specially designed for students aiming to achieve high scores with smart strategies and targeted practice. We focus on all core components — Speaking, Writing, Reading, and Listening. With expert guidance, hands-on practice tests, and personalized feedback, you can confidently prepare for your PTE exam and boost your chances of success.",
    features: [
      {
        title: "Expert PTE Trainers",
        description:
          "Learn from certified language instructors with years of experience and excellent results.",
      },
      {
        title: "Flexible Class Timings",
        description:
          "Choose morning, evening, or weekend batches that fit your schedule.",
      },
      {
        title: "Full-Length Practice Tests",
        description:
          "Practice using PTE-style mock tests to measure your progress accurately.",
      },
      {
        title: "AI-Based Speaking",
        description: "Advanced AI tools for speaking practice and evaluation.",
      },
      {
        title: "Premium Study Materials",
        description: "Comprehensive study materials curated by experts.",
      },
      {
        title: "One-on-One Support",
        description: "Personalized guidance and doubt-solving sessions.",
      },
    ],
  },
  {
    id: 2,
    title: "SMAT Preparation",
    category: "Entrance Exams",
    price: "₹9,999",
    duration: "4 Months",
    description: "Comprehensive preparation for SMAT entrance exams.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    status: "Active",
    mainDescription: "",
    features: [],
  },
  {
    id: 3,
    title: "IELTS Advanced",
    category: "Language",
    price: "₹14,999",
    duration: "2 Months",
    description: "Advanced IELTS preparation for band 8+ scores.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    status: "Active",
    mainDescription: "",
    features: [],
  },
];

// Helper function to compress base64 images
const compressBase64Image = (base64String, maxWidth = 800, quality = 0.7) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = base64String;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      let width = img.width;
      let height = img.height;

      // Calculate new dimensions
      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);

      // Convert to compressed base64
      const compressedBase64 = canvas.toDataURL("image/jpeg", quality);
      resolve(compressedBase64);
    };

    img.onerror = () => {
      resolve(base64String); // Return original if compression fails
    };
  });
};

// Simple localStorage helper with image compression
const saveCoursesToStorage = async (courses) => {
  try {
    // Compress any base64 images before saving
    const compressedCourses = await Promise.all(
      courses.map(async (course) => {
        if (course.image && course.image.startsWith("data:image")) {
          try {
            const compressedImage = await compressBase64Image(course.image);
            return { ...course, image: compressedImage };
          } catch (error) {
            console.warn("Image compression failed:", error);
            return course;
          }
        }
        return course;
      })
    );

    localStorage.setItem("popularCourses", JSON.stringify(compressedCourses));
    return true;
  } catch (error) {
    console.error("Save failed:", error);

    // If still too large, save without images
    if (error.name === "QuotaExceededError") {
      try {
        const coursesWithoutImages = courses.map((course) => ({
          ...course,
          image:
            course.image && course.image.startsWith("data:image")
              ? "UPLOADED_IMAGE"
              : course.image,
        }));
        localStorage.setItem(
          "popularCourses",
          JSON.stringify(coursesWithoutImages)
        );
        alert(
          "Note: Images were not saved due to storage limits. Please use external URLs for images."
        );
        return true;
      } catch (innerError) {
        console.error("Even minimal save failed:", innerError);
        return false;
      }
    }
    return false;
  }
};

const loadCoursesFromStorage = () => {
  try {
    const saved = localStorage.getItem("popularCourses");
    if (!saved) return null;

    const courses = JSON.parse(saved);

    // Restore placeholder images
    return courses.map((course) => ({
      ...course,
      image:
        course.image === "UPLOADED_IMAGE"
          ? "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
          : course.image,
    }));
  } catch (error) {
    console.error("Load failed:", error);
    return null;
  }
};

// Calculate storage usage
const getStorageUsage = () => {
  try {
    let total = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += localStorage[key].length * 2;
      }
    }
    const totalKB = total / 1024;
    const totalMB = totalKB / 1024;
    const quotaMB = 5; // Conservative estimate

    return {
      usedKB: totalKB.toFixed(2),
      totalKB: (quotaMB * 1024).toFixed(2),
      percent: ((totalKB / (quotaMB * 1024)) * 100).toFixed(1),
      isFull: totalKB > quotaMB * 1024 * 0.8, // 80% full
    };
  } catch (error) {
    return { usedKB: "0", totalKB: "5120", percent: "0", isFull: false };
  }
};

const PopularCoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [currentView, setCurrentView] = useState("table");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [storageInfo, setStorageInfo] = useState(getStorageUsage());

  useEffect(() => {
    const loadCourses = async () => {
      setIsLoading(true);

      try {
        const savedCourses = loadCoursesFromStorage();

        if (savedCourses && savedCourses.length > 0) {
          setCourses(savedCourses);
        } else {
          setCourses(defaultCourses);
          await saveCoursesToStorage(defaultCourses);
        }
      } catch (error) {
        console.error("Error loading courses:", error);
        setCourses(defaultCourses);
      } finally {
        setIsLoading(false);
        setStorageInfo(getStorageUsage());
      }
    };

    loadCourses();
  }, []);

  // Save courses when they change
  useEffect(() => {
    if (courses.length === 0 || isLoading) return;

    const saveCourses = async () => {
      const success = await saveCoursesToStorage(courses);
      if (success) {
        setStorageInfo(getStorageUsage());
      }
    };

    saveCourses();
  }, [courses, isLoading]);

  const handleAdd = () => {
    setCurrentView("add");
    setSelectedCourse(null);
  };

  const handleEdit = (course) => {
    setSelectedCourse(course);
    setCurrentView("edit");
  };

  const handleView = (course) => {
    setSelectedCourse(course);
    setCurrentView("view");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      const updatedCourses = courses.filter((course) => course.id !== id);
      setCourses(updatedCourses);
      alert("Course deleted successfully!");
    }
  };

  const handleSaveNewCourse = async (newCourse) => {
    // Generate new ID
    const newId =
      courses.length > 0 ? Math.max(...courses.map((c) => c.id)) + 1 : 1;

    const courseWithId = {
      ...newCourse,
      id: newId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Check storage if image is base64
    if (courseWithId.image && courseWithId.image.startsWith("data:image")) {
      const storage = getStorageUsage();
      if (storage.isFull) {
        if (
          !window.confirm(
            "Storage is almost full. Uploading this image may cause storage errors. Continue anyway?"
          )
        ) {
          courseWithId.image =
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80";
        }
      }
    }

    const updatedCourses = [...courses, courseWithId];
    setCourses(updatedCourses);
    setCurrentView("table");

    alert("Course added successfully!");
  };

  const handleUpdateCourse = async (updatedCourse) => {
    const updatedCourses = courses.map((course) =>
      course.id === selectedCourse.id
        ? {
            ...updatedCourse,
            id: course.id,
            createdAt: course.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
        : course
    );

    setCourses(updatedCourses);
    setCurrentView("table");
    setSelectedCourse(null);

    alert("Course updated successfully!");
  };

  const handleBack = () => {
    setCurrentView("table");
    setSelectedCourse(null);
  };

  const handleResetToDefault = () => {
    if (
      window.confirm(
        "Are you sure you want to reset all courses to default? This cannot be undone."
      )
    ) {
      setCourses(defaultCourses);
      alert("Courses reset to default successfully!");
    }
  };

  const handleClearAllCourses = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all courses? This cannot be undone."
      )
    ) {
      setCourses([]);
      alert("All courses cleared!");
    }
  };

  const handleClearStorage = () => {
    if (window.confirm("Clear all storage? This removes all saved courses.")) {
      localStorage.clear();
      setCourses(defaultCourses);
      setStorageInfo(getStorageUsage());
      alert("Storage cleared and reset to defaults!");
    }
  };

  const handleOptimizeStorage = () => {
    if (window.confirm("Remove all uploaded images to save storage space?")) {
      const optimizedCourses = courses.map((course) => ({
        ...course,
        image:
          course.image && course.image.startsWith("data:image")
            ? "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
            : course.image,
      }));
      setCourses(optimizedCourses);
      alert(
        "Storage optimized! All uploaded images replaced with default images."
      );
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Content - No storage banner */}
        {currentView === "table" && (
          <>
            <CourseTable
              courses={courses}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onView={handleView}
              onDelete={handleDelete}
            />
          </>
        )}

        {currentView === "add" && (
          <AddPopularCourse
            onBack={handleBack}
            onSubmit={handleSaveNewCourse}
          />
        )}

        {currentView === "edit" && selectedCourse && (
          <EditPopularCourse
            course={selectedCourse}
            onBack={handleBack}
            onSubmit={handleUpdateCourse}
          />
        )}

        {currentView === "view" && selectedCourse && (
          <ViewPopularCourse course={selectedCourse} onBack={handleBack} />
        )}
      </div>
    </div>
  );
};

export default PopularCoursesPage;
