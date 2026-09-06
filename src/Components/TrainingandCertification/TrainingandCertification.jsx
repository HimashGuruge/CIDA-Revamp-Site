import React, { useState } from "react";
import BannerSection from "../BannerSection.jsx";
import TrainingTab from "../../Components/TrainingandCertification/TrainingTab";
import CertificationTracking from "../../Components/TrainingandCertification/CertificationTracking";
import Research1 from "../../assets/research1.png";

const images = [Research1, Research1, Research1];

function TrainingandCertification() {
  const [activeTab, setActiveTab] = useState("training");

  return (
    <div className="w-full pt-36">
      <BannerSection
        first_title="Our"
        second_title="Training & Certifications  "
        images={images}
        description="Ut enim ad minim veniam, quis nostr exercitation ullamco laboris nisi ut aliquip ex commodo."
        highlight="Training & Certifications"
      />

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex border-b border-[#8DC63E] mb-4">
          {[
            { id: "training", label: "Training Programs" },
            { id: "cert", label: "Certification Tracking" },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`px-4 py-2 text-sm font-medium rounded-t-md transition-colors duration-200 ${
                activeTab === tab.id ? "text-[#8DC63E] bg-[#F0F9F0]" : "text-gray-400 hover:text-gray-600"
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "training" && <TrainingTab />}
        {activeTab === "cert" && <CertificationTracking />}
      </div>
    </div>
  );
}

export default TrainingandCertification;
