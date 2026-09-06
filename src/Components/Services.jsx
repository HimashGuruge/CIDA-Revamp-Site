import React, { useState } from "react";
import { Link } from "react-router-dom";
import Bannercover from "../assets/Bannercover.png";
import Research1 from "../assets/research3.png";
import Tabs from "../Components/Services/Tabs";
import FilterBar from "../Components/Services/FilterBar";
import CardGrid from "../Components/Services/CardGrid";
import Pagination from "../Components/Services/Pagination";
import CertificateSearch from "../Components/Services/CertificateSearch"; // ✅ Import at top

const images = [Research1, Research1, Research1];
const navTabs = [
  { id: "training", label: "Dispute Resolution Platform" },
  { id: "cert", label: "Technical Auditing Request System" },
];

const trainingData = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  title: "Micro Service in CIDA",
  description:
    "Ut enim ad minim veniam, quis nostr exercitation ullamco laboris nisi ut aliquip ex commodo.",
  image: images[i % images.length],
}));

const Services = () => {
  const [activeTab, setActiveTab] = useState("training");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;
  const totalPages = Math.ceil(trainingData.length / itemsPerPage);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="w-full pt-36">
      {/* Banner */}
      <div className="relative w-full h-[300px]">
        <img src={Bannercover} alt="Banner" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 text-white">
          <h1 className="text-5xl font-bold -top-[20px] relative">
            Our <span className="text-[#8DC63E]">Services</span>
          </h1>
          <p className="mt-4 text-lg w-full md:w-3/4 lg:w-2/3">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
            <Link to="/training" className="px-4 py-2 text-white rounded font-bold">
              Home &gt; <span className="text-[#8DC63E]">Services</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full mx-auto px-4 py-8 md:px-16">
        {/* Tabs */}
        <Tabs tabs={navTabs} activeTab={activeTab} onChange={setActiveTab} />

        {/* Training Tab */}
        {activeTab === "training" && (
          <>
            <div className="text-center p-5">
              <p className="text-[#8DC63E] font-medium">Explore Your Services</p>
              <p className="text-3xl text-[#818285] font-medium pb-2">
                What we do <span className="text-[#8DC63E]">for you</span>
              </p>
              <p className="text-[#818285] leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry...
              </p>
            </div>
            <FilterBar />
            <CardGrid
              data={trainingData.slice(
                (currentPage - 1) * itemsPerPage,
                currentPage * itemsPerPage
              )}
            />
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
          </>
        )}

        {/* Certification Tab */}
        {activeTab === "cert" && <CertificateSearch />}
      </div>
    </div>
  );
};

export default Services;
