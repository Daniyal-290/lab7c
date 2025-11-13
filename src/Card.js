import React from "react";

function Card() {
  return (
    // Responsive layout: Flex row on medium screens (md:flex-row) [cite: 429]
    <div className="max-w-md md:max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden md:flex m-10 relative transition-colors duration-300">
      
      {/* Task 1: "New" Badge positioned absolutely [cite: 431] */}
      <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-bl-lg z-10">
        New
      </span>

      {/* Image Section */}
      <div className="md:shrink-0">
        <img
          className="h-48 w-full object-cover md:h-full md:w-48"
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          alt="Fashion Model"
        />
      </div>

      {/* Content Section */}
      <div className="p-8">
        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
          New Collection
        </div>
        <h1 className="block mt-1 text-lg leading-tight font-medium text-black dark:text-white">
          Gen Z Baggy Fit
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-300">
          Discover the latest trends in oversized fashion. Comfortable, stylish, and perfect for any casual occasion.
        </p>
        
        {/* Button with hover effect [cite: 430] */}
        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-600 transition duration-300">
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default Card;