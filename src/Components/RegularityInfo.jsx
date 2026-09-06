import React from "react";
import RegularityInfo from "../Components/Regularityinfo/RegularityInfo";
// You can also add other sections if needed, e.g. DecorationSection
// import DecorationSection from "./DecorationSection/DecorationSection";

const RegularityInfoPage = () => {
  return (
    <div className="w-full">
      {/* Main Regularity Info Section */}
      <RegularityInfo />

      {/* Optional: other sections */}
      {/* <DecorationSection /> */}
    </div>
  );
};

export default RegularityInfoPage;
