import React from "react";
import BackgroundImg from "../../assets/slide2.png";
import wd1 from "../../assets/wd.png";
import wd2 from "../../assets/research3.png";
import wd3 from "../../assets/sd.png";

// Import Poppins from Google Fonts in your index.html or via @import in CSS
// Example using index.css:
// @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

const SubInstitutes = () => {
  const institutes = [
    {
      id: 1,
      name: "CETRAC",
      image: wd1,
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      id: 2,
      name: "OTC",
      image: wd2,
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
    {
      id: 3,
      name: "CHPB",
      image: wd3,
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
    },
  ];

  return (
    <div
      className="relative overflow-hidden bg-cover bg-center min-h-screen py-16 font-poppins"
      style={{ backgroundImage: `url(${BackgroundImg})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading Section */}
        <h1 className="text-8xl font-bold text-white mb-6">Sub Institutes</h1>

        {/* Divider Line */}
        <div className="w-full h-1 bg-[#8DC63E] mb-8 mt-[50px]"></div>

        {/* Description Text */}
        <p className="text-white max-w-4xl mb-8 leading-relaxed">
          Lorem ipsum is simply dummy text of the printing and typesetting
          industry. Lorem ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book. It has survived not only
          five centuries.
        </p>

        {/* Explore Button */}
        <button className="bg-[#8DC63E] hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-full transition duration-300 mb-12">
          Explore Now
        </button>

        {/* Cards Section */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {institutes.map((inst) => (
            <div
              key={inst.id}
              className="rounded-lg overflow-hidden shadow-lg relative border border-white"
              style={{
                backgroundImage: `url(${inst.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "480px",
                transform: "translateX(100px)", // increased shift to the right
              }}
            >
              {/* Black overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>

              {/* Content */}
              <div className="p-6 relative z-10 text-white flex flex-col items-center justify-center h-full text-center">
                <h3 className="text-4xl font-bold mb-2">{inst.name}</h3>
                <p className="text-white text-sm mb-4">{inst.description}</p>
                <button className="bg-[#8DC63E] hover:bg-green-600 text-white font-medium py-2 px-6 rounded-md transition duration-300">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubInstitutes;
