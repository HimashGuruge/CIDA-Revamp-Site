import React from "react";

const Section = ({ title, subtitle, description, image, reverse = false, buttonLabel = "Learn More" }) => {
  return (
    <section className="mb-16">
      <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} bg-white overflow-hidden rounded-xl items-center gap-6`}>
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
          <h3 className="text-sm font-semibold text-[#8DC63E] mb-2">Explore Access</h3>
          <h2 className="text-2xl md:text-4xl font-bold text-[#818285] mb-4">
            CIDA <span className="text-[#8DC63E]">{title}</span>
          </h2>
          <p className="text-[#818285] mb-6 text-left text-sm md:text-base leading-relaxed">
            {description}
          </p>
          <button className="bg-[#8DC63E] hover:bg-green-700 text-white font-bold py-2 px-6 rounded-full transition duration-300 flex items-center w-max text-sm md:text-base">
            {buttonLabel}
          </button>
        </div>
        <div className="md:w-1/2 p-4 flex justify-center">
          <img
            src={image}
            alt={title}
            className="w-full h-[300px] md:h-[400px] object-fill rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Section;
