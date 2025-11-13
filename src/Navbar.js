import React, { useState } from "react";

function Navbar({ toggleDarkMode, darkMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    // Sticky navbar with shadow [cite: 438, 453]
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md p-4 transition-colors duration-300">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          BrandLogo
        </div>

        {/* Desktop Links (Hidden on mobile) [cite: 451] */}
        <div className="hidden md:flex space-x-6 text-gray-700 dark:text-gray-200">
          <a href="#" className="hover:text-blue-500">Home</a>
          <a href="#" className="hover:text-blue-500">About</a>
          <a href="#" className="hover:text-blue-500">Contact</a>
        </div>

        <div className="flex items-center space-x-4">
          {/* Dark Mode Toggle Button  */}
          <button
            onClick={toggleDarkMode}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          {/* Hamburger Menu Icon (Mobile only) [cite: 452] */}
          <button
            className="md:hidden text-gray-700 dark:text-white focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden mt-2 space-y-2 text-gray-700 dark:text-gray-200">
          <a href="#" className="block hover:text-blue-500">Home</a>
          <a href="#" className="block hover:text-blue-500">About</a>
          <a href="#" className="block hover:text-blue-500">Contact</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;