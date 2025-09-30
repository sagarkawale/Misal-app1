import { useState, useEffect } from "react";
import { PeopleSay } from "./PeopleSay";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "/images/onion.png",
    title: "Mr.Onino",
    desc: `Chilli Pepper, Green Chilli, Hari Mirch.
            Onion,Pyaaj,Kannda Probably the only vegetables that can bring indian
            kitchen to a stand-stiil with its absense.Mr.Onino once evven brought
            Delhi to stand-stiil when its price skyrockedted.Hence,our kitchen and
           our Misal always hold Mr.Onino dealry.
           
           Our Love for Misal goes on-ion on!`,
  },
  {
    image: "/images/peas.png",
    title: "Mr.Peallion",
    desc: `Green Peas,Matar,Vatana
            What will you choose Quantity or Quality? Why not both? india is the 
            Largest producer of peas in the whole word and our peas are certainly
            of greatequaility.so be  Hap-pea.Mr.Peallion is the driving force of our 
            Misal.
            May the Peas be with you!`,
  },
  {
    image: "/images/potato.png",
    title: "Mr.Spruddy",
    desc: `Batata, Allo
           Mr.Sprudy has travelled thousands of miles from Peru and centuries of 
           time to be a part of our indian diet.Today,Mr.spuddy is the soul of our 
           Misal, the one ingredient that spuds joy in every bite.Go ahead,tell him 
           how Spudatacular he is!`,
  },
  {
    image: "/images/red-chilli.png",
    title: "Miss Crux",
    desc: `Chilli Pepper, Green Chilli, Hari Mirch.
           The Portuguese introduced India with the green chillies,
           and we are hooked ever since. Can something so hot ever be helpful in reducing inflammation?
           Lets find out and have a bites of miss Crux...Meet the fieryCrux of Our fiery
           Misal! O!`,
  },
];

const menuItems = [
  {
    img: "/images/Beverages.png",
    title: "Beverages",
    desc: "Refreshing drinks to complement your meal.",
  },
  {
    img: "/images/Snacks.png",
    title: "Snacks",
    desc: "Tasty bites to satisfy your cravings anytime.",
  },
  {
    img: "/images/Only Morning Snacks.png",
    title: "Only Morning Snacks",
    desc: "Perfect morning specials to kickstart your day.",
  },
  {
    img: "/images/Sweet.png",
    title: "Sweet",
    desc: "Delicious desserts to end on a sweet note.",
  },
];

export default function MenuItems() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % menuItems.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getVisibleItems = () => {
    let visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(menuItems[(currentIndex + i) % menuItems.length]);
    }
    return visible;
  };

  return (
    <>
      <section className="bg-white px-4 md:px-12 py-16 text-center">
        <h2 className="text-4xl md:text-4xl font-bold text-red-700 mb-4">
          Our Menu
        </h2>
        <p className="max-w-2xl mx-auto text-xl mb-12">
          We enjoy serving smiles and misals to our beloved customers. Although,
          Bhavani Menu consists more than just its Star Misal. We have various
          snacks and beverages to suit your many cravings.
        </p>

        {/* Carousel Row */}
        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-12 lg:gap-20">
          {getVisibleItems().map((item, idx) => (
            <div
              key={idx}
              className={`w-full sm:w-80 md:w-72 lg:w-96 h-auto rounded-xl shadow-lg 
                  transition transform duration-500 p-4 
                  ${idx === 1 ? "bg-yellow-400 scale-105" : "bg-white"}`}
            >
              <div className="w-full h-64 sm:h-72 md:h-80 overflow-hidden rounded-lg mb-4">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-red-600 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Mamledar Special Section */}
      <section className="bg-gray-50 px-4 md:px-12 py-32">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 flex justify-center md:justify-start relative">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80">
              <img
                src="/images/misallogo.webp"
                alt="Bhavani Misal"
                className="w-full h-full object-cover rounded-full shadow-lg"
              />

              <img
                src="/images/onion.png"
                alt="Top"
                className="absolute -top-16 sm:-top-24 md:-top-28 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 md:w-24 h-auto animate-up-down"
              />

              <img
                src="/images/potato.png"
                alt="Bottom"
                className="absolute -bottom-16 sm:-bottom-24 md:-bottom-28 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 md:w-24 h-auto animate-up-down"
              />

              {/* Left Image (hidden on mobile) */}
              <img
                src="/images/red-chilli.png"
                alt="Left"
                className="absolute top-1/2 -left-28 transform -translate-y-1/2 w-16 sm:w-20 md:w-24 h-auto animate-left-right hidden sm:block"
              />

              {/* Right Image (hidden on mobile) */}
              <img
                src="/images/peas.png"
                alt="Right"
                className="absolute top-1/2 -right-28 transform -translate-y-1/2 w-16 sm:w-20 md:w-24 h-auto animate-left-right hidden sm:block"
              />
            </div>
          </div>

          {/* Right Side: Text + Button */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-red-700 mb-6 leading-snug">
              Bhavani Misal <br />
              <span className="text-red-800">Tarri Marr Ke</span>
            </h2>
            <p className="text-xl mb-8 leading-relaxed">
              The Bhavani Misal recipe is a well-kept family secret, passed down
              from generation to generation only. In fact, the farsan used in
              the misal is made in-house too. The recipe was invented by Mr.
              Narsinha Murdeshwar's wife. She would blend all the spices for the
              misal masala by her own hand. Her recipe is still used today, and
              remains within the family.
            </p>
            <Link to="/about">
              <button className="bg-red-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-red-700 transition">
                Know More
              </button>
            </Link>
          </div>
        </div>

        {/* Keyframe animations */}
        <style jsx>{`
          @keyframes upDown {
            0%,
            100% {
              transform: translateX(-50%) translateY(0);
            }
            50% {
              transform: translateX(-50%) translateY(-10px);
            }
          }

          @keyframes leftRight {
            0%,
            100% {
              transform: translateY(-50%) translateX(0);
            }
            50% {
              transform: translateY(-50%) translateX(-10px);
            }
          }

          .animate-up-down {
            animation: upDown 3s ease-in-out infinite;
          }

          .animate-left-right {
            animation: leftRight 3s ease-in-out infinite;
          }
        `}</style>
      </section>
      {/* Our Latest Outlet Section */}
      <section className="bg-gray-100 px-4 md:px-12 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-red-700 mb-12">
            Our Latest Outlet
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-16">
            <div className="group">
              <div className="bg-white rounded-lg overflow-hidden shadow-md transform transition duration-300 group-hover:-translate-y-3 group-hover:shadow-xl">
                <img
                  src="/images/Outlet.jpg"
                  alt="Outlet 1"
                  className="w-full h-92 object-cover"
                />
                <div className="p-4 bg-red-500">
                  <h3 className="text-xl font-semibold text-white">
                    Bhavani Misal Pimplegav
                  </h3>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-lg overflow-hidden shadow-md transform transition duration-300 group-hover:-translate-y-3 group-hover:shadow-xl">
                <img
                  src="/images/Outlet.jpg"
                  alt="Outlet 2"
                  className="w-full h-92 object-cover"
                />
                <div className="p-4 bg-yellow-400">
                  <h3 className="text-xl font-semibold text-gray-900">
                    Bhavani Misal Ozar
                  </h3>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-lg overflow-hidden shadow-md transform transition duration-300 group-hover:-translate-y-3 group-hover:shadow-xl">
                <img
                  src="/images/Outlet.jpg"
                  alt="Outlet 3"
                  className="w-full h-92 object-cover"
                />
                <div className="p-4 bg-red-500">
                  <h3 className="text-xl font-semibold text-white">
                    Bhavani Misal Nashik
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*banner section */}
      {/* 
      <section
        className="relative bg-cover bg-center h-[32rem] md:h-96 lg:h-[28rem] overflow-hidden md:overflow-visible"
        style={{ backgroundImage: "url('/images/BannerImage4.jpg')" }}
      >
        {/* Overlay */}
      {/*
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>

        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center px-4 md:px-8 h-full">
          <div className="w-full md:w-1/2 text-white text-center md:text-left mb-6 md:mb-0 pr-4 md:pr-16 z-10">
            <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold mb-4">
              Join the Bhavani Family
            </h2>
            <p className="text-base md:text-lg lg:text-xl mb-4 md:mb-6">
              The recipe is a family secret. Are you ready to be a part of our
              journey? Come, taste the legacy, and enjoy the flavors passed down
              through generations.
            </p>
            <button className="px-5 py-2 md:px-6 md:py-3 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-red-600 transition">
              Join Now
            </button>
          </div>

          {/* Right Side: Rotating Image */}
      {/*
          <div className="w-full md:w-1/2 flex justify-center md:justify-end relative h-full">
            <div className="relative flex items-center justify-center h-full">
              <img
                src="/images/chilli-circle.png"
                alt="Bhavani Family"
                className="h-[80%] md:h-[140%] animate-spin-slow"
              />
            </div>
          </div>
        </div>
      </section> */}
      <PeopleSay />
      {/*new banner  */}
      <section
        className="relative bg-cover bg-center h-auto min-h-[26rem] flex items-center justify-center px-2 sm:px-4"
        style={{ backgroundImage: "url('/images/Banner2.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>

        <div
          className="
      relative w-full max-w-6xl 
      mx-3 my-4 sm:mx-auto sm:my-0 
      bg-yellow-400 rounded-2xl shadow-lg 
      flex flex-col md:flex-row items-center 
      px-4 sm:px-12 py-6 sm:py-8 
      transition-all duration-500
    "
        >
          <div className="w-full md:w-1/2 flex justify-center mb-6 md:mb-0">
            <img
              src={slides[currentIndex].image}
              alt={slides[currentIndex].title}
              className="w-52 h-52 sm:w-60 sm:h-60 md:w-72 md:h-72 object-cover rounded-lg transition-all duration-500"
            />
          </div>

          <div className="w-full md:w-1/2 text-center md:text-left text-black transition-all duration-500">
            <h2 className="text-xl sm:text-2xl md:text-4xl font-bold mb-4">
              {slides[currentIndex].title}
            </h2>
            <p className="text-sm sm:text-base md:text-lg whitespace-pre-line leading-relaxed">
              {slides[currentIndex].desc}
            </p>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="hidden sm:flex absolute left-40 top-1/2 -translate-y-1/2 bg-yellow-500 p-3 rounded-full shadow hover:bg-yellow-600 transition"
        >
          <span className="text-white text-xl">&#8592;</span>
        </button>

        <button
          onClick={nextSlide}
          className="hidden sm:flex absolute right-40 top-1/2 -translate-y-1/2 bg-yellow-500 p-3 rounded-full shadow hover:bg-yellow-600 transition"
        >
          <span className="text-white text-xl">&#8594;</span>
        </button>
      </section>
    </>
  );
}
