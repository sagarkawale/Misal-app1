import React, { useState, useEffect } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import MenuItems from "./menuItems";
import MainBanner from "./mainBanner";

const images = ["/images/spicy.png", "/images/tangy.png", "/images/hot.png"];

const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 5 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <>
      <MainBanner />
      {/* Banner Section */}
      <section
        className="grid grid-cols-1 md:grid-cols-2 items-center bg-white 
  px-4 md:px-12 py-6 md:py-20 min-h-[70vh] md:min-h-screen pt-12 md:pt-24 gap-4 md:gap-6"
      >
        {/* Left Column: Text */}
        <div className="text-center md:text-left  md:pl-50 space-y-10">
          <h3 className="text-4xl md:text-6xl font-medium text-black-500 mb-2 ">
            Welcome to
          </h3>
          <h1 className="text-4xl md:text-6xl font-bold text-red-600 mb-4 leading-tight md:pl-50">
            भवानी मिसळ
          </h1>
          <p className="text-base md:text-xl text-black space-y-5">
            Now Order Your Favourite Misal Online! You guessed it right!{" "}
            <span className="font-bold">Bhavani Misal</span> is just a click
            away. Quench your masaledar misal craving through our website or
            food delivery apps like{" "}
            <span className="text-red-600 font-semibold">Zomato</span> and{" "}
            <span className="text-orange-500 font-semibold">Swiggy</span>.
          </p>
        </div>

        <div className="relative flex justify-center items-center">
          <img
            src={images[currentIndex]}
            alt="Misal"
            className="w-[90%] h-[250px] md:w-[600px] md:h-[500px] object-cover rounded-2xl shadow-xl transition-all duration-700"
          />

          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
          >
            <ArrowLeftIcon className="h-5 w-5 md:h-6 md:w-6 text-gray-700" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
          >
            <ArrowRightIcon className="h-5 w-5 md:h-6 md:w-6 text-gray-700" />
          </button>
        </div>
      </section>

      {/*Bhavani special */}
      <section className="bg-gray-50 px-4 md:px-12 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-red-700 mb-4">
          Bhavani Special
        </h2>
        <p className="max-w-2xl  mx-auto text-xl mb-12">
          What makes Bhavani's misal extra special is the three varieties,
          categorised according to the levels of heat — light, medium and very
          spicy. Each level is adjusted using the special{" "}
          <span className="font-semibold">tari</span>
          (a spice-laden watery gravy) on the side.
        </p>

        {/* Grid of 3 Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto ">
          {[
            { img: "/images/vada-usal.png", title: "Vada Usal" },
            { img: "/images/tarri-pohe.png", title: "Tarri Pohe" },
            { img: "/images/spicy-misal.png", title: "Spicy Misal" },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <img
                src={item.img}
                alt={item.title}
                className="w-80 h-80 md:w-96 md:h-80 rounded-xl mb-4
             cursor-pointer transform transition duration-300 
             hover:scale-y-105 origin-bottom shadow-md"
              />
              <h3 className="text-xl font-semibold text-red-600 mb-2">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </section>
      <MenuItems />
    </>
  );
};

export default Banner;
