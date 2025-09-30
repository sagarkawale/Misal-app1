import React from "react";
import Layout from "../Components/Layout/Layout";

const Franchise = () => {
  const branches = [
    {
      name: "Branch 1 - Nashik",
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.5614129186596!2d73.78980207468103!3d19.99109848143879!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb8e7e8a1e6f%3A0xf6f1c9c6237a64d0!2sNashik%20Bhavani%20Misal!5e0!3m2!1sen!2sin!4v1726920999001!5m2!1sen!2sin",
      directionLink:
        "https://www.google.com/maps/dir/?api=1&destination=Nashik+Bhavani+Misal",
    },
    {
      name: "Branch 2 - Pune",
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.349073291042!2d73.85674327466742!3d18.52043027395169!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c07e6a45e4df%3A0x2f5d6b4a7c9e92c2!2sPune%20Bhavani%20Misal!5e0!3m2!1sen!2sin!4v1726921099111!5m2!1sen!2sin",
      directionLink:
        "https://www.google.com/maps/dir/?api=1&destination=Pune+Bhavani+Misal",
    },
    {
      name: "Branch 3 - Mumbai",
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.96623019274!2d72.87765527467835!3d19.07609098708111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c63052f95c2d%3A0xb03b2b46d33dbf53!2sMumbai%20Bhavani%20Misal!5e0!3m2!1sen!2sin!4v1726921199221!5m2!1sen!2sin",
      directionLink:
        "https://www.google.com/maps/dir/?api=1&destination=Mumbai+Bhavani+Misal",
    },
  ];

  return (
    <Layout>
      {/* Banner */}
      <div
        className="h-[16rem] md:h-[20rem] bg-cover bg-center flex items-end justify-start px-4 sm:px-6 md:px-12 pb-4 sm:pb-6 md:pb-6"
        style={{
          backgroundImage: "url('/franchiseImage/Franchiese-banner.jpg')",
        }}
      >
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-bold text-white  bg-opacity-60 px-4 sm:px-6 md:px-12 py-22 sm:py-15 md:py-22 rounded-xl shadow-lg">
          Franchise
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Branch */}
        <h2 className="text-2xl md:text-4xl font-bold text-black-700 mb-6 text-center">
          Main Branch
        </h2>
        <div className="border rounded-2xl shadow-lg overflow-hidden mb-12 transition-transform hover:scale-[1.01]">
          <div className="h-[250px] md:h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.902399208387!2d74.23851187472442!3d20.161801915555634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdc3fa41c205a4b%3A0x1c1b255ca7f66a7e!2sBhavani%20Misal!5e0!3m2!1sen!2sin!4v1726919759779!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bhavani Misal Lasalgaon"
            ></iframe>
          </div>
          <div className="p-5 flex flex-col items-center bg-gray-50">
            <h3 className="text-lg font-semibold mb-3 text-center">
              Bhavani Misal, Lasalgaon (Main Branch)
            </h3>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Bhavani+Misal+Lasalgaon"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition shadow-md"
            >
              Get Directions
            </a>
          </div>
        </div>

        {/* Other Branches */}
        <h2 className="text-2xl md:text-3xl font-bold text-red-700 mb-6 text-center">
          Other Branches
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {branches.map((branch, index) => (
            <div
              key={index}
              className="border rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-[1.01]"
            >
              <div className="h-[220px] md:h-[280px]">
                <iframe
                  src={branch.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={branch.name}
                ></iframe>
              </div>
              <div className="p-5 flex flex-col items-center bg-gray-50">
                <h3 className="text-lg font-semibold mb-3 text-center">
                  {branch.name}
                </h3>
                <a
                  href={branch.directionLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition shadow-md"
                >
                  Get Directions
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Franchise;
