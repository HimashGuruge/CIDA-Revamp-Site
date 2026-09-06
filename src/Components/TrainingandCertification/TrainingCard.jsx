import React from "react";

const TrainingCard = ({ title, description, image }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow border border-gray-200">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover p-2 rounded-2xl"
      />
      <div className="p-4">
        <h3 className="font-medium text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
        <div className="mt-4">
          <button className="inline-flex items-center px-3 py-1 bg-[#8DC63E] text-white text-sm font-medium rounded-full hover:bg-green-600">
            See More ➔
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrainingCard;
