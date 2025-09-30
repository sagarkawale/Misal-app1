import React, { useState } from "react";
import Layout from "../Components/Layout/Layout";

const Gallery = () => {
  const [filter, setFilter] = useState("all");

  // Sample Data
  const photos = [
    "/galleryImages/1.png",
    "/galleryImages/2.png",
    "/galleryImages/3.png",
    "/galleryImages/4.png",
    "/galleryImages/5.png",
    "/galleryImages/6.png",
    "/galleryImages/1.png",
  ];

  const videos = [
    "/videos/video1.mp4",
    "/videos/video2.mp4",
    "/videos/video3.mp4",
    "/videos/video4.mp4",
    "/videos/video5.mp4",
    "/videos/video6.mp4",
  ];

  // Filtering logic
  const getFilteredItems = () => {
    if (filter === "photos") return { photos, videos: [] };
    if (filter === "videos") return { photos: [], videos };
    return { photos, videos }; // all → return both
  };

  const { photos: filteredPhotos, videos: filteredVideos } = getFilteredItems();

  return (
    <Layout>
      {/* Banner */}
      <section
        className="relative h-64 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/galleryImages/Gallery-banner3.jpg')" }}
      >
        <h1 className="text-3xl md:text-6xl text-black font-bold  px-6 py-2 rounded shadow-lg transform ">
          Bhavani Misal Gallery
        </h1>
      </section>

      {/* Tabs */}
      <div className="flex justify-center space-x-6 my-6">
        {["all", "photos", "videos"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`px-4 py-2 rounded-lg font-semibold ${
              filter === item
                ? "bg-red-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      {/* Gallery Section */}
      <div className="max-w-6xl mx-auto px-4">
        {/* Photos Grid */}
        {filteredPhotos.length > 0 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Photos</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {filteredPhotos.map((photo, index) => (
                <div
                  key={index}
                  className="relative w-full aspect-[4/3] overflow-hidden rounded-lg shadow"
                >
                  <img
                    src={photo}
                    alt={`Photo ${index + 1}`}
                    className="absolute inset-0 w-full h-full object-cover transform transition duration-300 ease-in-out hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Videos Grid */}
        {filteredVideos.length > 0 && (
          <>
            <h2 className="text-2xl font-bold mb-4">Videos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {filteredVideos.map((video, index) => (
                <div
                  key={index}
                  className="relative w-full aspect-[4/3] overflow-hidden rounded-lg shadow"
                >
                  <video
                    src={video}
                    controls
                    className="absolute inset-0 w-full h-full object-cover  ease-in-out "
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default Gallery;
