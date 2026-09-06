import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";

const slides = [
  {
    image: "slide1.png",
    title1: "The ",
    titleend: "Smart",
    title2: "Choice For",
    titleend2: " Future",
    subtitle:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    buttonText1: "Get Start",
    buttonText2: "Our rate",
  },
  {
    image: "slide2.png",
    title1: "Building ",
    titleend: "Dreams",
    title2: "Creating your ",
    titleend2: " Futures",
    subtitle:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    buttonText1: "Get Start",
    buttonText2: "Our rate",
  },
  {
    image: "slide3.png",
    title1: "Empowering ",
    titleend: "your Ideas",
    title2: "Inspiring ",
    titleend2: " of Growth",
    subtitle:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    buttonText1: "Get Start",
    buttonText2: "Our rate",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative pb-15 mb-10 pt-20">
      <div className="relative h-screen overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(/src/assets/${slide.image})` }}
          >
            <div className="mx-10 md:mx-16 flex flex-col md:flex-row items-center justify-between gap-12 pt-20">
              <div className="md:w-1/2 ml-0 md:ml-20 mb-2">
                <h1 className="text-6xl font-bold mb-6 text-white">
                  {slide.title1}
                  <span className="text-[#8DC63E]">{slide.titleend}</span>
                </h1>
                <h2 className="text-6xl font-bold mb-6 text-white">
                  {slide.title2}
                  <span className="text-[#8DC63E]">{slide.titleend2}</span>
                </h2>
                <p className="text-xl text-white mb-4">{slide.subtitle}</p>
                <div>
                  <a
                    href="/shop"
                    className="inline-block bg-[#8DC63E] text-white px-14 py-3 mr-5 rounded-full transition"
                  >
                    {slide.buttonText1}
                  </a>
                  <a
                    href="/shop"
                    className="inline-block bg-white text-[#8DC63E] px-8 py-3 rounded-full border-2 border-[#8DC63E] transition"
                  >
                    {slide.buttonText2}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-4 transform -translate-y-1/2 z-10 bg-white text-black rounded-md p-2 shadow hover:bg-[#8DC63E] hover:text-white transition"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10 bg-white text-black rounded-md p-2 shadow hover:bg-[#8DC63E] hover:text-white transition"
        >
          <FontAwesomeIcon icon={faArrowRight} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center space-x-2 mb-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === currentSlide ? "bg-white" : "bg-white bg-opacity-50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
