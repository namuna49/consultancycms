import React, { useState } from "react";
import { IoPersonCircleSharp } from "react-icons/io5";

function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-end px-6">
      <div
        className="relative"
        onMouseEnter={() => setShowDropdown(true)}
        onMouseLeave={() => setShowDropdown(false)}
      >
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-blue-900">Admin User</p>
          </div>
          <IoPersonCircleSharp className="text-blue-900 text-3xl group-hover:scale-110 transition" />
        </div>

        {showDropdown && (
          <div className="absolute right-0 mt-2 w-56 bg-white shadow-xl border rounded-xl overflow-hidden z-50">
            <div className="px-4 py-3 bg-blue-50">
              <p className="text-sm font-semibold text-blue-900">Admin User</p>
              <p className="text-xs text-gray-500">info@nextconsultancy.com</p>
            </div>

            <button className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition">
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
