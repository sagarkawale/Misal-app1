import React, { useEffect, useState } from "react";

const Say = [
  {
    image: "/SayImage/rahul.jpg",
    name: "Rahul Sharma",
    desc: "The Vada Pav was absolutely delicious, fresh and authentic taste. It reminded me of Mumbai streets!",
  },
  {
    image: "/SayImage/priya.jpg",
    name: "Priya Patel",
    desc: "I loved the spicy chutney. The service was quick and the staff was super friendly.",
  },
  {
    image: "/SayImage/amit.webp",
    name: "Amit Verma",
    desc: "Best place to grab a quick snack. Affordable prices and amazing quality!",
  },
  {
    image:"/SayImage/mau.webp",
    name: "Neha Gupta",
    desc: "I keep coming back here with friends. Perfect hangout spot for foodies.",
  },
];

export const PeopleSay = () => {
  const [index, setIndex] = useState(0);

  const prevSay = () => {
    setIndex((prev) => (prev === 0 ? Say.length - 1 : prev - 1));
  };

  const nextSay = () => {
    setIndex((prev) => (prev === Say.length - 1 ? 0 : prev + 1));
  };

  // Auto rotate every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev === Say.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(timer); // cleanup
  }, []);

  return (
    <section className="relative bg-gray-50 py-12 px-4 sm:px-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-16">
        {/* Left Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={Say[index].image}
            alt={Say[index].name}
            className="w-72 h-72 object-cover rounded-2xl shadow-lg transition-all duration-500"
          />
        </div>

        {/* Right Text */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h2 className="text-2xl md:text-4xl font-bold text-red-700 mb-6">
            What People Say About Us
          </h2>

          <h3 className="text-xl font-semibold mb-2">
            {Say[index].name}
          </h3>

          <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 transition-all duration-500">
            {Say[index].desc}
          </p>

          {/* Arrows */}
          <div className="flex justify-center md:justify-start gap-4">
            <button
              onClick={prevSay}
              className="bg-yellow-500 p-3 rounded-full shadow hover:bg-yellow-600 transition"
            >
              <span className="text-white text-xl">&#8592;</span>
            </button>
            <button
              onClick={nextSay}
              className="bg-yellow-500 p-3 rounded-full shadow hover:bg-yellow-600 transition"
            >
              <span className="text-white text-xl">&#8594;</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
