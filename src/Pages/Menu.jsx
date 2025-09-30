import React from "react";
import Layout from "../Components/Layout/Layout";

const menuItems = [
  { image: "/menuImages/BatataVada.jpg", name: "BatataVada " },
  { image: "/menuImages/MisalPav.jpg", name: "MisalPav" },
  { image: "/menuImages/TariiPohe.jpg", name: "TariiPohe" },
  { image: "/menuImages/ThaliPith.jpg", name: "ThaliPith" },
  { image: "/menuImages/SabudanaVada.jpg", name: "SabudanaVada" },
  { image: "/menuImages/KairiPanhe.jpg", name: "KairiPanhe" },
  { image: "/menuImages/KokamSarbat.jpg", name: "KokamSarbat" },
  { image: "/menuImages/Solkadhi.jpg", name: "Solkadhi" },
  { image: "/menuImages/Taak.jpg", name: "Taak" },
];

const Menu = () => {
  return (
    <Layout className="w-full">
      {/* Banner */}
      <div className="w-full">
        <img
          src="/images/menu-banner.jpg"
          alt="Menu Banner"
          className="w-full h-64 md:h-96 lg:h-[28rem] object-cover"
        />
      </div>

      {/* Menu Grid */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Our Menu
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {menuItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-full h-48 md:h-60 lg:h-72 overflow-hidden rounded-lg shadow-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transform hover:scale-105 transition duration-300"
                />
              </div>
              <h3 className="mt-3 text-lg md:text-xl font-semibold text-center">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Menu;
