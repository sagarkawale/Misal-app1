import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    name: ["मिसळचा तडका यशाची", "हमी..."],
    image: "/bannerImages/misal-banner.png",
    bg: "/bannerImages/Banner5.jpg",
  },
  {
    name: ["आपला ब्रँड आपला,", " व्यवसाय"],
    image: "/bannerImages/misal-banner2.png",
    bg: "/bannerImages/Banner5.jpg",
  },
  {
    name: ["चवीच्या वाटा...", "इथेच येऊन थांबतात... 😋"],
    image: "/bannerImages/misal-banner3.png",
    bg: "/bannerImages/Banner5.jpg",
  },
];

const MainBanner = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative h-[40rem] md:h-[45rem] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${slides[current].bg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 md:px-6 w-full gap-8 md:gap-12">
        {/* Left Side - Name */}
        <div className="text-white text-center md:text-left md:w-1/2">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg leading-snug">
            {slides[current].name.map((line, index) => (
              <span key={index} className="block mt-2">
                {line}
              </span>
            ))}
          </h2>
          <p className="text-base md:text-lg lg:text-2xl font-medium drop-shadow-md mb-6 md:whitespace-nowrap">
            Own a Misal Business. Serve the Taste of Maharashtra
          </p>

          {/* Franchise Button */}
          <div className="md:mt-22">
            <Link
              to="/franchise"
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4  md:mb-0 lg:mt-12 rounded-full shadow-lg transition"
            >
              Franchise
            </Link>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="relative md:w-1/2 flex flex-col items-center">
          <img
            src={slides[current].image}
            alt={slides[current].name.join(" ")}
            className="w-72 sm:w-80 md:w-[42rem] lg:w-[48rem] h-72 sm:h-80 md:h-[30rem] lg:h-[34rem] rounded-xl shadow-xl object-cover"
          />

          {/* Dots for manual control */}
          <div className="flex justify-center mt-4 space-x-4">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`rounded-full transition-all ${
                  index === current
                    ? "bg-red-500 w-6 h-3"
                    : "bg-white/60 w-5 h-2"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainBanner;
