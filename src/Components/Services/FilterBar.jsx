import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faChevronDown } from "@fortawesome/free-solid-svg-icons";

const FilterBar = () => (
  <div className="flex flex-wrap gap-3 my-4">
    {[1, 2, 3].map((i) => (
      <div className="relative" key={i}>
        <select className="appearance-none bg-[#D9D9D9] text-[#9F9F9F] py-2 px-6 pr-8 rounded-full focus:outline-none focus:ring-2 focus:ring-[#8DC63E]">
          <option>Select Filter</option>
          <option>Option 1</option>
          <option>Option 2</option>
          <option>Option 3</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#818285]">
          <FontAwesomeIcon icon={faChevronDown} />
        </div>
      </div>
    ))}
    <div className="relative flex-grow">
      <input
        type="text"
        placeholder="Search your things"
        className="w-full bg-gray-200 text-gray-700 py-2 px-4 pr-10 rounded-full focus:outline-none focus:ring-2 focus:ring-[#8DC63E]"
      />
      <button className="absolute right-0 top-0 h-full bg-[#8DC63E] text-white px-4 rounded-full">
        <FontAwesomeIcon icon={faMagnifyingGlass} />
      </button>
    </div>
  </div>
);

export default FilterBar;
