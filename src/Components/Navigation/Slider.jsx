import React, { useState } from "react";
import {
  FiHome,
  FiInfo,
  FiFileText,
  FiLayers,
  FiBookOpen,
  FiGlobe,
  FiMail,
  FiChevronLeft,
  FiChevronRight,
  FiChevronsDown,
} from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Slider() {
  const location = useLocation();
  const [openDropdowns, setOpenDropdowns] = useState({});
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isActive = (path) => location.pathname === path;
  const navs = [
    { name: "Home", path: "/", icon: <FiHome size={20} /> },
    { name: "About", path: "/about", icon: <FiInfo size={20} /> },
    {
      name: "Blog",
      icon: <FiFileText size={20} />,
      dropdown: [
        { name: "Blog", path: "/blog" },
        { name: "Categories", path: "/blogs/categories" },
      ],
    },
    {
      name: "Services",
      icon: <FiLayers size={20} />,
      dropdown: [
        { name: "All Services", path: "/services" },
        { name: "Top Services", path: "/services/top" },
      ],
    },
    {
      name: "Popular Courses",
      icon: <FiBookOpen size={20} />,
      dropdown: [
        { name: "All Courses", path: "/courses" },
        { name: "Top Courses", path: "/courses/top" },
      ],
    },
    {
      name: "Study Abroad",
      icon: <FiGlobe size={20} />,
      dropdown: [
        { name: "Countries", path: "/study-abroad/countries" },
        { name: "Guides", path: "/study-abroad/guides" },
      ],
    },
    { name: "Contact", path: "/contact", icon: <FiMail size={20} /> },
  ];

  const toggleDropdown = (name) => {
    if (isCollapsed) return;
    setOpenDropdowns((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleCollapse = () => {
    if (!isCollapsed) {
      setOpenDropdowns({});
    }
    setIsCollapsed(!isCollapsed);
  };

  // Get the current width for content adjustment
  const sliderWidth = isCollapsed ? 64 : 256; // 64px when collapsed, 256px when expanded

  return (
    <>
      <aside
        className={`h-screen backdrop-blur-md bg-white/70 border-r border-gray-200 shadow-lg transition-all duration-300 ${
          isCollapsed ? "w-16" : "w-64"
        } fixed left-0 top-0 z-30`}
      >
        {/* Header */}
        <div className="p-4 border-b flex items-center justify-between bg-blue-50/50 h-16">
          {!isCollapsed && (
            <h2 className="text-lg font-bold text-blue-900">Admin Panel</h2>
          )}
          <button
            onClick={handleCollapse}
            className="p-2 rounded hover:bg-blue-100/50 text-blue-900 transition-colors"
          >
            {isCollapsed ? (
              <FiChevronRight size={20} />
            ) : (
              <FiChevronLeft size={20} />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-2 flex flex-col gap-1">
          {navs.map((nav, i) =>
            nav.dropdown ? (
              <div key={i} className="relative group">
                <button
                  onClick={() => toggleDropdown(nav.name)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-blue-100/50 text-gray-700 transition-colors ${
                    isCollapsed ? "justify-center" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-blue-900">{nav.icon}</span>
                    {!isCollapsed && (
                      <span className="font-medium">{nav.name}</span>
                    )}
                  </div>
                  {!isCollapsed && (
                    <FiChevronsDown
                      className={`transition-transform duration-300 ${
                        openDropdowns[nav.name] ? "rotate-180" : ""
                      } text-blue-700`}
                      size={16}
                    />
                  )}
                </button>

                {/* Dropdown */}
                <AnimatePresence initial={false}>
                  {!isCollapsed && openDropdowns[nav.name] && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                        transition: {
                          height: { duration: 0.3 },
                          opacity: { duration: 0.2, delay: 0.1 },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.3 },
                          opacity: { duration: 0.15 },
                        },
                      }}
                      className="flex flex-col ml-6 overflow-hidden"
                    >
                      {nav.dropdown.map((item, j) => (
                        <Link
                          key={j}
                          to={item.path}
                          className={`p-2 rounded-lg text-sm transition-colors ${
                            isActive(item.path)
                              ? "bg-blue-900 text-white"
                              : "text-gray-700 hover:bg-blue-100/50 hover:text-blue-900"
                          }`}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full top-0 ml-2 px-2 py-1 rounded-md shadow-lg bg-blue-900 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 pointer-events-none">
                    {nav.name}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={i}
                to={nav.path}
                className={`relative flex items-center gap-3 p-3 rounded-lg transition-colors group ${
                  isActive(nav.path)
                    ? "bg-blue-900 text-white"
                    : "text-gray-700 hover:bg-blue-100/50 hover:text-blue-900"
                } ${isCollapsed ? "justify-center" : ""}`}
              >
                <span
                  className={
                    isActive(nav.path) ? "text-white" : "text-blue-900"
                  }
                >
                  {nav.icon}
                </span>
                {!isCollapsed && (
                  <span className="font-medium">{nav.name}</span>
                )}

                {/* Tooltip for collapsed */}
                {isCollapsed && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 rounded-md shadow-lg bg-blue-900 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 pointer-events-none">
                    {nav.name}
                  </div>
                )}
              </Link>
            )
          )}
        </nav>
      </aside>

      {/* Spacer div that adjusts based on slider state */}
      <div
        className={`transition-all duration-300 ${
          isCollapsed ? "w-16" : "w-64"
        } flex-shrink-0`}
      />
    </>
  );
}

export default Slider;
