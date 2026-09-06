import React, { useState } from "react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqData = [
    { question: "1. Lorem Ipsum is simply dummy text?", answer: "Lorem Ipsum is simply dummy text..." },
    { question: "2. Lorem Ipsum is simply dummy text?", answer: "Lorem Ipsum is simply dummy text..." },
    { question: "3. Lorem Ipsum is simply dummy text?", answer: "Lorem Ipsum is simply dummy text..." },
    { question: "4. Lorem Ipsum is simply dummy text?", answer: "Lorem Ipsum is simply dummy text..." },
    { question: "5. Lorem Ipsum is simply dummy text?", answer: "Lorem Ipsum is simply dummy text..." },
  ];

  return (
    <section className="max-w-5xl mx-auto py-16 px-4">
      <div className="text-center mb-10">
        <h3 className="text-[#8DC63E] font-semibold text-lg">Explore FAQs</h3>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-700 mt-2">
          Do you have Question
        </h2>
        <p className="text-gray-500 mt-4">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      </div>

      {faqData.map((item, index) => (
        <div key={index} className="mb-2">
          <button
            className={`w-full text-left p-4 font-medium transition-all ${
              openIndex === index ? "bg-[#8DC63E] text-white" : "bg-gray-300"
            }`}
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
          >
            {item.question}
          </button>
          {openIndex === index && (
            <div className="bg-white p-4 text-gray-600 border border-gray-200">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default FAQSection;
