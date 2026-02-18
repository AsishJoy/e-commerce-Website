import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import { useState, useEffect } from "react";

export default function UserDashboard() {
  // Theme state: 'light' or 'dark'
  const [theme, setTheme] = useState("dark");

  // Optional: persist theme in localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // Theme colors
  const bgColor = theme === "dark" ? "bg-gray-900" : "bg-gray-100";
  const cardColor = theme === "dark" ? "bg-gray-800" : "bg-white";
  const textColor = theme === "dark" ? "text-gray-100" : "text-gray-900";
  const hoverColor = theme === "dark" ? "hover:bg-gray-700" : "hover:bg-gray-200";

  return (
    <div className={`${bgColor} min-h-screen ${textColor} transition-colors duration-300`}>

      {/* Top Navbar */}
      <Navbar />

      {/* Theme Toggle */}
      <div className="flex justify-end max-w-7xl mx-auto px-4 mt-4">
        <button
          onClick={toggleTheme}
          className={`px-4 py-2 rounded-lg font-semibold shadow-md ${theme === "dark" ? "bg-gray-700 hover:bg-gray-600 text-white" : "bg-gray-200 hover:bg-gray-300 text-gray-900"} transition-all duration-300`}
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className={`${cardColor} rounded-2xl shadow-lg p-6 min-h-[80vh] ${hoverColor} transition-colors duration-300`}>
          <Outlet />
        </div>
      </div>

    </div>
  );
}
