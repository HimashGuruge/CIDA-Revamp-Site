import React from "react";

const SectionCard = ({ subtitle, title, description, buttonText, imageUrl, reverse = false }) => {
  return (
    <div className={`flex flex-col md:flex-row items-start justify-between gap-10 mb-[150px] ${reverse ? "md:flex-row-reverse" : ""}`}>
      {/* Text Section */}
      <div className="md:w-1/2">
        <p className="text-[#8DC63E] font-medium text-sm">{subtitle}</p>
        <h2 className="text-3xl font-bold text-[#818285] mb-3">{title}</h2>
        <div className="w-16 h-1 bg-[#8DC63E] rounded mb-4"></div>
        <p className="text-[#818285] leading-relaxed mb-6">{description}</p>
        <button className="bg-[#8DC63E] hover:bg-[#8DC63E] text-white px-6 py-3 rounded-full text-sm font-medium transition-transform transform hover:scale-105">
          {buttonText}
        </button>
      </div>

      {/* Image Section */}
      <div className="md:w-1/2 flex justify-center">
        <div className="overflow-hidden">
          <img src={imageUrl} alt={title} className="w-full h-auto object-cover" />
        </div>
      </div>
    </div>
  );
};

export default SectionCard;
