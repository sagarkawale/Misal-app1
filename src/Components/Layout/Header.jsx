import React, { useState, useRef, useEffect } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) setHeaderHeight(headerRef.current.offsetHeight);
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className="w-full fixed top-0 left-0 z-50 bg-white shadow-lg"
      >
        <nav className="py-4 px-5">
          <div className="container mx-auto px-4">
            <div className="hidden md:flex items-center ">
              <div className="hidden md:flex items-center justify-between">
                <img
                  src="/images/logo1.png"
                  alt="Logo"
                  className="h-35 w-40  shadow-md ml-52"
                />
              </div>

              {/* Center Menu */}
              <ul className="flex space-x-8 mx-auto">
                {["Home", "About ", "Gallery", "Franchise", "Contact"].map(
                  (page) => (
                    <li key={page}>
                      <Link
                        to={page === "Home" ? "/" : `/${page.toLowerCase()}`}
                        className="text-gray-700 text-xl font-bold hover:text-red-600 hover:shadow-sm hover:-translate-y-1 transition-all duration-200"
                      >
                        {page}
                      </Link>
                    </li>
                  )
                )}
              </ul>

              <div className="w-20"></div>
            </div>

            {/* Mobile */}
            <div className="md:hidden text-center">
              <div className="flex flex-col items-center">
                <img
                  src="/images/logo1.png"
                  alt="Logo"
                  className="h-20 w-20 bject-cover shadow-md"
                />
                <h1 className="text-2xl font-bold text-gray-700">भवानी मिसळ</h1>
                <h2 className="text-sm text-gray-600">
                  Lasalgav Maharashtra India
                </h2>
              </div>
              <button
                onClick={() => setOpen(!open)}
                className="mt-4 text-gray-700"
                aria-label="Toggle navigation"
              >
                {open ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>

              {open && (
                <ul className="mt-4 bg-white shadow-md text-center">
                  {["Home", "Gallery","About","Franchise", "Contact"].map((page) => (
                    <li key={page}>
                      <Link
                        to={page === "Home" ? "/" : `/${page.toLowerCase()}`}
                        onClick={() => setOpen(false)}
                        className="block px-4 py-2 text-gray-900 hover:bg-gray-100 capitalize"
                      >
                        {page}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </nav>
      </header>

      <div style={{ height: headerHeight }} aria-hidden />
    </>
  );
};

export default Header;
