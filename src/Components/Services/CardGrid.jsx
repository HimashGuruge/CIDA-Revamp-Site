import React from "react";

const CardGrid = ({ data }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
    {data.map((item) => (
      <div
        key={item.id}
        className="bg-white rounded-2xl overflow-hidden shadow border border-gray-200 hover:scale-105 transition-transform duration-200"
      >
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-48 object-cover p-2 rounded-2xl"
        />
        <div className="p-4">
          <h3 className="font-medium text-gray-900">{item.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{item.description}</p>
          <div className="mt-4">
            <button className="inline-flex items-center px-3 py-1 bg-[#8DC63E] text-white text-sm font-medium rounded-full hover:bg-green-600">
              See More ➔
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export default CardGrid;
