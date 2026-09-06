import React from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";
import image11 from "../../assets/image20.png";

const CertificationTracking = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="border border-[#8DC63E] rounded-lg p-6 mb-8">
        <h2 className="text-[#8DC63E] text-center mb-2">Explore Your Certificates</h2>
        <h1 className="text-4xl text-gray-600 text-center mb-4">Search Your Certification</h1>
        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
          Enter your certificate ID or registration number to track the status of your certifications in real time.
        </p>
        <div className="flex justify-center mb-4">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Enter Certificate ID"
              className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none"
            />
            <button className="absolute right-0 top-0 h-full bg-[#8DC63E] text-white px-4 rounded-r-full flex items-center justify-center">
              <HiMagnifyingGlass size={20} />
            </button>
          </div>
        </div>
        <div className="flex justify-center">
          <button className="px-8 py-2 border border-[#8DC63E] text-[#8DC63E] rounded-full hover:bg-green-50 transition duration-200">
            Track
          </button>
        </div>
      </div>
      <div className="flex justify-center mt-10">
        <img
          src={image11}
          alt="Certificate search illustration"
          className="max-w-full h-[300px]"
        />
      </div>
    </div>
  );
};

export default CertificationTracking;
