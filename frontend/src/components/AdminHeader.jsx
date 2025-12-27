import React from "react";
import menuIcon from "../assets/menu.svg";

export default function AdminHeader({ onMenuClick }) {
  return (
    <div className="w-screen max-w-none bg-gradient-to-r from-indigo-600 to-indigo-400 py-6 shadow-md mb-8 flex justify-center items-center mt-16 md:mt-20">
      <div className="flex items-center gap-3 w-full justify-center relative">
        {/* Hamburger menu for mobile */}
        {onMenuClick && (
          <button
            aria-label="Open menu"
            onClick={onMenuClick}
            className="md:hidden absolute left-0 ml-4 p-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white shadow"
            style={{ top: "50%", transform: "translateY(-50%)" }}
          >
            <img src={menuIcon} alt="Menu" className="w-8 h-8" />
          </button>
        )}
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide drop-shadow-lg text-center w-full">
          Admin Dashboard
        </h1>
      </div>
    </div>
  );
}
