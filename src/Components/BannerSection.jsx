import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Banner = ({ 
  first_title, 
  second_title,
  highlight, 
  description, 
  images = [],  // Accept array of images
  linkPath = "/", 
  linkLabel = "Home", 
  interval = 3000 // autoplay delay (ms)
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto change images
  useEffect(() => {
    if (images.length > 1) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, interval);
      return () => clearInterval(timer);
    }
  }, [images, interval]);

  return (
    <div className="relative w-full h-[300px] overflow-hidden">
      {/* Background Images */}
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`${first_title}-${index}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 text-white">
        <h1 className="text-5xl font-bold relative -top-[20px]">
          {first_title}{" "}
          <span className="text-[#8DC63E]">{second_title}</span>
        </h1>

        <p className="mt-4 text-lg w-full md:w-3/4 lg:w-2/3">
          {description}
        </p>

        {/* Link Button */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <Link
            to={linkPath}
            className="px-6 py-2   rounded font-bold text-white transition"
          >
            {linkLabel} &gt; <span className="text-[#8DC63E]">{highlight}</span>
          </Link>
        </div>
      </div>

      {/* Dots navigation */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-3 h-3 rounded-full appearance-none border-0 outline-none transition ${
                currentIndex === i ? "bg-[#8DC63E]" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Banner;
