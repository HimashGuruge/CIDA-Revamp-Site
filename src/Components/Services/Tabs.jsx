import React from "react";

const Tabs = ({ tabs, activeTab, onChange }) => (
  <div className="flex border-b border-[#8DC63E] mb-6">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        onClick={() => onChange(tab.id)}
        className={`px-4 py-2 text-sm font-medium rounded-t-md transition-colors duration-200 ${
          activeTab === tab.id
            ? "text-[#8DC63E] bg-[#F0F9F0]"
            : "text-gray-400 hover:text-gray-600"
        }`}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

export default Tabs;
