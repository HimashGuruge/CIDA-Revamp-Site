import React from "react";
import BannerSection from "../BannerSection";
import SectionCard from "./SectionCard";

import image1 from "../../assets/Group 6844.png";
import image2 from "../../assets/ww.png";
import image3 from "../../assets/Group 6846.png";
import image4 from "../../assets/Group 6845.png";
import image5 from "../../assets/Group 6848.png";

const RegularityInfo = () => {
  const sections = [
    {
      subtitle: "Explore Acts & Regulations",
      title: "Acts & Regulations",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
      buttonText: "Learn More",
      imageUrl: image1,
    },
    {
      subtitle: "Stay Updated",
      title: "Circulars & Notifications",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
      buttonText: "View Details",
      imageUrl: image2,
      reverse: true,
    },
    {
      subtitle: "Explore Acts & Regulations",
      title: "Acts & Regulations",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
      buttonText: "Learn More",
      imageUrl: image3,
    },
    {
      subtitle: "Stay Updated",
      title: "Circulars & Notifications",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
      buttonText: "View Details",
      imageUrl: image4,
      reverse: true,
    },
    {
      subtitle: "Explore Acts & Regulations",
      title: "Acts & Regulations",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.",
      buttonText: "Learn More",
      imageUrl: image5,
    },
  ];

  return (
    <div className="bg-white w-full pt-36">
      {/* Banner */}
      <div className="relative w-full h-[300px]">
        <BannerSection
          first_title="Our"
          second_title="Regularity Info"
          images={[image1, image2]}
          highlight="Regularity Info"
          description="Ut enim ad minim veniam, quis nostr exercitation ullamco laboris nisi ut aliquip ex commodo."
        />
      </div>

      {/* Sections */}
      <div className="container mx-auto py-16 max-w-6xl">
        {sections.map((section, i) => (
          <SectionCard key={i} {...section} />
        ))}
      </div>
    </div>
  );
};

export default RegularityInfo;
