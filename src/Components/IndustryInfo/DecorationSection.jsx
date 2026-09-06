import React from "react";
import Banner from "../BannerSection";
import InfoCard from "./InfoCard";

import image11 from "../../assets/Rectangle 1328.png";
import image12 from "../../assets/7bffcd06615789814644df8d80da1e6f680da5a1.png";

const DecorationSection = () => {
  const cards = [
    {
      first_title: "Regulations & Standards",
      second_title: "Industry Directories",
      highlight: "Repository",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex commodo. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex commodo.",
      link: "#",
      image: image12,
    },
    {
      first_title: "Our",
      second_title: "Industry Directories",
      highlight: "& Resources",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex commodo.",
      link: "#",
      image: image12,
    },
    {
      first_title: "Reports & Statistical",
      second_title: "Info",
      highlight: "Report",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex commodo.",
      link: "#",
      image: image12,
    },
  ];

  return (
    <div className="w-full pt-36">
      <Banner
        first_title="Our"
        second_title="Industry Info"
        highlight="Industry Info"
        description="Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex commodo."
        images={[image11]}
        linkPath="/"
        linkLabel="Home"
      />

      <section className="bg-gray-50 py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#8DC63E] text-sm font-medium mb-2">Explore our Info</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            Get CID info{" "}
            <span className="relative text-[#8DC63E]">
              Document
              <span className="absolute left-0 -bottom-2 w-full h-[3px] bg-[#8DC63E]"></span>
            </span>
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {cards.map((card, i) => (
            <InfoCard key={i} {...card} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default DecorationSection;
