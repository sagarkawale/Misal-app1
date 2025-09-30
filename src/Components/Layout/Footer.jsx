import React from "react";
import { Link } from "react-router-dom";     
import YouTubeIcon from "@mui/icons-material/YouTube";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-50 ">
      {/* Top Section */}
      <div className="max-w-screen-xl mx-auto px-6 py-8 md:py-10 flex flex-col md:flex-row justify-between gap-10 md:gap-16 text-center md:text-left">
        {/* About Section */}
        <div className="md:w-1/3 flex flex-col space-y-4">
          <h1 className="text-2xl md:text-3xl font-bold text-black">
            Bhavani Misal
          </h1>
          <p className="text-base md:text-lg text-black">
            The Bhavani Misal recipe is a well-kept family secret, passed down
            from generation to generation only.
          </p>
          <div className="flex justify-center md:justify-start space-x-4 md:space-x-6 text-black text-2xl">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500"
            >
              <InstagramIcon fontSize="inherit" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500"
            >
              <FacebookIcon fontSize="inherit" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-400"
            >
              <YouTubeIcon fontSize="inherit" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-400"
            >
              <TwitterIcon fontSize="inherit" />
            </a>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="md:w-1/3 flex flex-col space-y-3 text-black">
          <h2 className="text-2xl md:text-3xl font-semibold">Quick Links</h2>
          <ul className="space-y-2 text-base md:text-lg">
            <li>
              <Link to="/" className="hover:text-red-700">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-red-700">
                About
              </Link>
            </li>
            <li>
              <Link to="/franchise" className="hover:text-red-700">
                Franchise
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-red-700">
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-red-700">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="md:w-1/3 flex flex-col space-y-3 text-black">
          <h2 className="text-2xl md:text-3xl font-semibold">Contact Us</h2>
          <p className="text-base md:text-lg flex items-center justify-center md:justify-start gap-2">
            <LocalPhoneIcon /> +91 9324397487
          </p>
          <p className="text-base md:text-lg flex items-center justify-center md:justify-start gap-2">
            <MarkEmailReadIcon /> info@bhavani.com
          </p>
          <p className="text-base md:text-lg">Lasalgav Shirdi Highway</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black border-t border-gray-700 text-white py-4 text-center text-sm md:text-base">
        © 2025 Bhavani Misal. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
