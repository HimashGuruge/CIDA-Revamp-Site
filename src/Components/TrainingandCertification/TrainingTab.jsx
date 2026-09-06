import React, { useState } from "react";
import TrainingCard from "./TrainingCard";
import { HiMagnifyingGlass } from "react-icons/hi2";
import Research1 from "../../assets/Research1.png";

const ITEMS_PER_PAGE = 6;
const images = [Research1, Research1, Research1];

const TrainingTab = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const trainingData = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    title: "Machine Repairing",
    description: "Ut enim ad minim veniam, quis nostr exercitation ullamco laboris nisi ut aliquip ex commodo.",
    image: images[i % images.length],
  }));

  const totalPages = Math.ceil(trainingData.length / ITEMS_PER_PAGE);
  const currentData = trainingData.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <>
      {/* Filter + Search */}
      <div className="flex flex-wrap gap-3 my-4">
        {[1, 2, 3].map((i) => (
          <div className="relative" key={i}>
            <select className="appearance-none bg-[#D9D9D9] text-[#9F9F9F] py-2 px-4 pr-8 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500">
              <option>Select Filter</option>
              <option>Option 1</option>
              <option>Option 2</option>
              <option>Option 3</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">▼</div>
          </div>
        ))}
        <div className="relative flex-grow">
          <input
            type="text"
            placeholder="Search your things"
            className="w-full bg-gray-200 text-gray-700 py-2 px-4 pr-10 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button className="absolute right-0 top-0 h-full bg-[#8DC63E] text-white px-4 rounded-r-full flex items-center justify-center">
            <HiMagnifyingGlass size={20} />
          </button>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        {currentData.map((course) => (
          <TrainingCard key={course.id} {...course} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-8 space-x-2">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 disabled:opacity-50"
        >
          &lt;
        </button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-8 h-8 flex items-center justify-center rounded-full ${currentPage === i + 1 ? "bg-[#8DC63E] text-white" : "bg-gray-200 text-gray-600 hover:bg-gray-300"}`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 disabled:opacity-50"
        >
          &gt;
        </button>
      </div>
    </>
  );
};

export default TrainingTab;
