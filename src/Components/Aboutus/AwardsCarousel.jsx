import React, { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const AwardsCarousel = ({ awards }) => {
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const interval = setInterval(() => {
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (carousel.scrollLeft >= maxScroll) {
        carousel.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carousel.scrollBy({ left: 288 + 16, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const scrollLeft = () =>
    carouselRef.current?.scrollBy({ left: -(288 + 16), behavior: "smooth" });
  const scrollRight = () =>
    carouselRef.current?.scrollBy({ left: 288 + 16, behavior: "smooth" });

  return (
    <div className="w-full bg-[#8DC63E1A] py-12 rounded-none mt-12">
      <div className="text-center mb-8">
        <h2 className="text-[#8DC63E] font-bold text-lg mb-2">Our Awards</h2>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Our Previous Awardees</h1>
        <p className="text-gray-600 max-w-3xl mx-auto px-4">
          Lorem ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      </div>

      <div className="overflow-hidden relative">
        <div ref={carouselRef} className="flex gap-4 px-4 overflow-x-auto scroll-smooth">
          {[...awards, ...awards].map((src, index) => (
            <div key={index} className="flex-shrink-0 w-72 rounded-lg overflow-hidden">
              <img
                src={src.trim()}
                alt={`Award ${index + 1}`}
                className="w-full h-48 object-fill hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        <button onClick={scrollLeft} className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-md ml-2 hover:bg-green-500 hover:text-white">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={scrollRight} className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-md mr-2 hover:bg-green-500 hover:text-white">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default AwardsCarousel;
