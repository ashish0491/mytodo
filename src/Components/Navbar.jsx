import React from "react";
import { FaSun, FaMoon } from "react-icons/fa";

const Navbar = ({ toggleTheme, isDarkMode }) => {
  return (
    <nav
      className={`flex justify-between items-center p-4 shadow-md transition-colors duration-300 
      ${isDarkMode ? "bg-gray-800 text-white" : "bg-white text-black"}`}
    >
      <div
        className="logo cursor-pointer"
        onClick={() => window.location.reload()}
      >
        <span className="font-extrabold text-3xl tracking-wide">iTask</span>
      </div>

      <ul className="flex gap-6 font-medium text-lg">
        <li className="cursor-pointer hover:underline">Home</li>
        <li className="cursor-pointer hover:underline">Tasks</li>
        <li className="cursor-pointer hover:underline">About</li>
      </ul>

      <div
        onClick={toggleTheme}
        className={`w-16 h-8 flex items-center rounded-full p-1 cursor-pointer border-2 transition-all duration-300
        ${isDarkMode ? "bg-gray-900 border-white" : "bg-white border-black"}
        hover:scale-105 hover:shadow-lg active:scale-95`}
      >
        <div
          className={`w-6 h-6 flex items-center justify-center rounded-full shadow-md transform transition-transform duration-300
          ${isDarkMode ? "translate-x-8 bg-white text-yellow-400" : "translate-x-0 bg-black text-white"}`}
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
