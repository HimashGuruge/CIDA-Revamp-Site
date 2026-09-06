import React from "react";
import { FaPhoneAlt, FaFax, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 px-4">
        {/* Contact Info */}
        <div className="md:w-1/2">
          <h3 className="text-[#8DC63E] font-semibold text-lg">Explore F&Q</h3>
          <h2 className="text-3xl font-bold text-gray-700 mt-2 mb-6">
            Contact Us Now
          </h2>

          <div className="space-y-5 text-[#666]">
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-[#8DC63E]" />
              <span>Tel : 94-11-2699801 (Hot Line)</span>
            </div>
            <div className="flex items-center gap-4">
              <FaFax className="text-[#8DC63E]" />
              <span>Fax : 94-11-2699738</span>
            </div>
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-[#8DC63E]" />
              <span>E-mail : info@cida.gov.lk</span>
            </div>
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-[#8DC63E] mt-1" />
              <span>"Savsiripaya" 123, Wijerama Mawatha, Colombo 07, Sri Lanka.</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:w-1/2 bg-[#8DC63E] p-6 rounded-md text-white">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-semibold">Your Name *</label>
              <input type="text" className="w-full p-2 rounded text-black" required />
            </div>
            <div>
              <label className="font-semibold">Your Email *</label>
              <input type="email" className="w-full p-2 rounded text-black" required />
            </div>
            <div>
              <label className="font-semibold">Subject *</label>
              <input type="text" className="w-full p-2 rounded text-black" required />
            </div>
            <div>
              <label className="font-semibold">Message type *</label>
              <input type="text" className="w-full p-2 rounded text-black" required />
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="font-semibold">Your Question *</label>
              <textarea rows="4" className="w-full p-2 rounded text-black" required></textarea>
            </div>
            <div className="col-span-1 md:col-span-2 text-right">
              <button
                type="submit"
                className="bg-white text-[#8DC63E] px-6 py-2 rounded-full font-semibold"
              >
                Ask Question
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
