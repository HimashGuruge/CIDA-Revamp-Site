import React from "react";

const InfoCard = ({ title, highlight, description, link, image }) => {
  return (
    <div className="rounded-xl shadow-lg overflow-hidden group transition-transform transform hover:-translate-y-2 w-full">
      <div className="relative w-full aspect-[4/3] md:aspect-[3/2]">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 p-6 text-white flex flex-col justify-between">
          <div>
            <h2 className="text-[28px] font-semibold mb-3 leading-snug">
              {title} <span className="text-[#8DC63E]">{highlight}</span>
            </h2>
            <p className="text-[16px] opacity-90 leading-relaxed mb-4">{description}</p>
          </div>
          <div className="text-center">
            <a
              href={link}
              aria-label={`Read more about ${title}`}
              className="inline-block bg-[#8DC63E] text-white w-[200px] px-5 py-2 rounded-full text-sm font-medium hover:bg-green-600 transition-colors"
            >
              See More ➔
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoCard;
