import React, { useState } from "react";
import Section from "../Components/Aboutus/Section.jsx";
import AwardCard from "../Components/Aboutus/AwardCard";
import AwardsCarousel from "../Components/Aboutus/AwardsCarousel";
import BannerSection from "../Components/BannerSection.jsx";
import Aboutpic from "../assets/about.png";
import image6 from "../assets/Group 6892.png";
import image7 from "../assets/ssad.png";
import image8 from "../assets/Group 6902.png";
import image11 from "../assets/Group 6902 (4).png";

const AboutUs = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const awards = [
    "https://picsum.photos/seed/award1/300/200.jpg",
    "https://picsum.photos/seed/award2/300/200.jpg",
    "https://picsum.photos/seed/award3/300/200.jpg",
    "https://picsum.photos/seed/award4/300/200.jpg",
    "https://picsum.photos/seed/award5/300/200.jpg",
    "https://picsum.photos/seed/award6/300/200.jpg",
    "https://picsum.photos/seed/award7/300/200.jpg",
    "https://picsum.photos/seed/award8/300/200.jpg",
  ];

  return (
    <div className="w-full pt-36">
      <BannerSection
        first_title="About"
        second_title="Us"
        images={[image7, image6]}
        description="Ut enim ad minim veniam, quis nostr exercitation ullamco laboris nisi ut aliquip ex commodo."
        highlight="About"
      />

      <div className="w-full mx-auto py-16 md:px-16">
        <div className="container mx-auto">
          {/* Tabs */}
          <div className="w-full border-b border-[#8DC63E] flex">
            {["overview", "awards"].map((tab) => (
              <button
                key={tab}
                className={`px-4 py-2 font-medium ${
                  activeTab === tab
                    ? "text-[#8DC63E] border-b-2 border-[#8DC63E]"
                    : "text-[#818285] hover:text-gray-900"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "overview" ? "Overview" : "Awards and Recognition"}
              </button>
            ))}
          </div>

          {activeTab === "overview" && (
            <div className="mt-8 container mx-auto px-4">
              <Section title="Overview" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry." image={image8} />
              <Section title="Vision & Mission" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry." image={image11} reverse />
              <Section title="History" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry." image={image8} />
              <Section title="Organizational Structure" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry." image={image11} reverse />
              <Section title="District Coordinators" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry." image={image8} />
              <Section title="Executive Directors" description="Lorem Ipsum is simply dummy text of the printing and typesetting industry." image={image11} reverse />
            </div>
          )}

          {activeTab === "awards" && (
            <div className="mt-8 container mx-auto px-4">
              {/* Award Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
                {[...Array(9)].map((_, i) => (
                  <AwardCard key={i} image={Aboutpic} />
                ))}
              </div>

              <AwardsCarousel awards={awards} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
