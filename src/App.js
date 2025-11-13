import React, { useState } from "react";
import Navbar from "./Navbar";
import Card from "./Card";

function App() {
  // State to manage dark mode
  const [darkMode, setDarkMode] = useState(false);

  // Toggle function that adds/removes the 'dark' class on the HTML wrapper
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    // The outer div acts as the background for the whole page
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
      
      <div className="flex flex-col items-center justify-center p-10">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
          Lab 7c: Tailwind CSS
        </h1>
        <Card />
      </div>
    </div>
  );
}

export default App;