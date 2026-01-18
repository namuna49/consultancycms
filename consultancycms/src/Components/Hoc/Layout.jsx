import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Slider from "../Navigation/Slider";
import Navbar from "../Navigation/Navbar";

function Layout() {
  return (
    <div className="h-screen flex">
      {/* Slider */}
      <Slider />

      {/* Main content area - NO margin left here */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="sticky top-0 z-20 shadow-md shadow-gray-300">
          <Navbar />
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-50">
          {/* Add proper padding for content area */}
          <div className="p-6">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;
