import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import image11 from "../../assets/image20.png";

const CertificateSearch = () => {
  const [certificateID, setCertificateID] = useState("");
  const [searchResult, setSearchResult] = useState(null);

  const handleCertificateSearch = () => {
    if (!certificateID) {
      alert("Please enter Certificate ID");
      return;
    }
    // Dummy search logic (replace with API call)
    setSearchResult({
      id: certificateID,
      name: "John Doe",
      status: "Approved",
      issuedDate: "2025-09-01",
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="border border-[#8DC63E] rounded-lg p-6 mb-8">
        <h2 className="text-[#8DC63E] text-center mb-2">Explore Your Certificates</h2>
        <h1 className="text-4xl text-gray-600 text-center mb-4">Technical Auditing Request System</h1>
        <p className="text-gray-600 text-sm mb-6 leading-relaxed text-center">
          Enter your certificate ID to track its status.
        </p>

        <div className="flex justify-center mb-4">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Enter Certificate ID"
              value={certificateID}
              onChange={(e) => setCertificateID(e.target.value)}
              className="w-full px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#8DC63E]"
            />
            <button
              onClick={handleCertificateSearch}
              className="absolute right-0 top-0 h-full bg-[#8DC63E] text-white px-4 rounded-r-full"
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleCertificateSearch}
            className="px-8 py-2 border border-[#8DC63E] text-[#8DC63E] rounded-full hover:bg-green-50 transition duration-200"
          >
            Track
          </button>
        </div>

        {/* Search Result */}
        {searchResult && (
          <div className="mt-6 bg-green-50 p-4 rounded-lg text-center border border-green-200">
            <p className="text-green-800 font-medium">Certificate ID: {searchResult.id}</p>
            <p>Name: {searchResult.name}</p>
            <p>Status: {searchResult.status}</p>
            <p>Issued Date: {searchResult.issuedDate}</p>
          </div>
        )}
      </div>

      <div className="flex justify-center mt-10">
        <img src={image11} alt="Certificate illustration" className="max-w-full h-[300px]" />
      </div>
    </div>
  );
};

export default CertificateSearch;
