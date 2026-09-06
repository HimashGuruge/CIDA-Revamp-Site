import React from "react";
import BannerSection from "../BannerSection";
import bannerImg from "../../assets/bannercover1.png";
import FAQSection from "../../Components/Support/FAQSection";
import ContactSection from "../../Components/Support/ContactSection";

const Support = () => {
  return (
    <div className="w-full pt-36">
      {/* Banner */}
      <div className="relative w-full h-[300px]">
        <BannerSection
          first_title="Support"
          second_title="Us"
          highlight="Support"
          images={[bannerImg]}
          description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..."
        />
      </div>

      {/* FAQ */}
      <FAQSection />

      {/* Contact */}
      <ContactSection />

      {/* Map */}
      <section className="w-full h-[300px]">
        <iframe
          className="w-full h-full"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63378.28460998375!2d79.82190000278212!3d6.873489439976407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2597842209b01%3A0x73752e8276291b77!2sConstruction%20Industry%20Development%20Authority!5e0!3m2!1sen!2slk!4v1758962691935!5m2!1sen!2slk"
          allowFullScreen
          loading="lazy"
          title="CIDA Map"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  );
};

export default Support;
