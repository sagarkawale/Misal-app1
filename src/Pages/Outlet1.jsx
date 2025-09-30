import React from "react";
import Layout from "../Components/Layout/Layout";

const Outlet1 = () => {
  const gridItems = [
    {
      image: "/outletImages/bhavani.svg",
      title: "Bhavani Misal",
      location: "Pimplegav",
    },
    {
      image: "/outletImages/bhavani.svg",
      title: "Bhavani Misal",
      location: "Ozor",
    },
    {
      image: "/outletImages/bhavani.svg",
      title: "Bhavani Misal",
      location: "Chandwad",
    },
    {
      image: "/outletImages/bhavani.svg",
      title: "Bhavani Misal",
      location: "Lasalgav",
    },
    {
      image: "/outletImages/bhavani.svg",
      title: "Bhavani Misal",
      location: "Yeola",
    },
    {
      image: "/outletImages/bhavani.svg",
      title: "Bhavani Misal",
      location: "Satana",
    },
    {
      image: "/outletImages/bhavani.svg",
      title: "Bhavani Misal",
      location: "Nashik",
    },
    {
      image: "/outletImages/bhavani.svg",
      title: "Bhavani Misal",
      location: "Nifad",
    },
    {
      image: "/outletImages/bhavani.svg",
      title: "Bhavani Misal",
      location: "Dindori",
    },
  ];

  return (
    <Layout className="w-full">
      {/* Banner Section */}
      <div className="w-full h-[20rem] md:h-[28rem]">
        <img
          src="/outletImages/Outlet.webp"
          alt="Banner"
          className="w-full h-full object-cover rounded-lg shadow-md"
        />
      </div>

      {/* Grid Section */}
      <div className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-red-600">
          Our Specials
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {gridItems.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center transform transition duration-300 hover:scale-105 hover:bg-red-500 min-h-[250px]"
            >
              {/* ✅ Circular Logo */}
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden shadow-sm mb-4">
                <img
                  src={item.image}
                  alt={`Grid ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* ✅ Name & Location */}
              <p className="text-lg font-semibold text-red-800 group-hover:text-white leading-tight">
                {item.title}
              </p>
              <p className="text-base font-medium text-gray-700 group-hover:text-white">
                {item.location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Outlet1;
