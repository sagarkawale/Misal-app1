import React, { useState } from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";
import Layout from "../Components/Layout/Layout";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // send data to WhatsApp
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, phone, city, message } = formData;
    const whatsappNumber = "9765027116";
    const whatsappUrl = `https://wa.me/91${whatsappNumber}?text=
    *Name:* ${name}%0A
    *Email:* ${email}%0A
    *Phone:* ${phone}%0A
    *City:* ${city}%0A
    *Message:* ${message}`;
    window.open(whatsappUrl, "_blank");

    setFormData({
      name: "",
      email: "",
      phone: "",
      city: "",
      message: "",
    });
  };

  return (
    <Layout className="bg-gray-100">
      {/* Top Banner Image */}
      <div
        className="h-64 md:h-96 lg:h-[28rem] bg-cover bg-center relative"
        style={{ backgroundImage: "url('/contactImages/contact-us3.jpg')" }}
      >
        <div className="h-full w-full bg-black/40 flex items-center justify-center md:justify-start px-6 md:px-20">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold text-white">
            Contact Us
          </h1>
        </div>
      </div>

      <div className="bg-gray-200 min-h-[60vh] flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 p-6 max-w-6xl mx-auto w-full">
          {/* Email */}
          <div className="text-center p-10 rounded-2xl bg-white shadow-md hover:bg-yellow-300 hover:shadow-xl transition duration-300 h-56 flex flex-col justify-center">
            <FaEnvelope className="text-5xl mx-auto mb-4 text-red-600" />
            <p className="font-semibold text-lg">info@bhavani.com</p>
          </div>

          <div className="text-center p-10 rounded-2xl bg-yellow-300 shadow-md hover:shadow-xl transition duration-300 h-56 flex flex-col justify-center">
            <FaMapMarkerAlt className="text-5xl mx-auto mb-4 text-red-600" />
            <p className="font-semibold text-lg">Lasalgav, Maharashtra</p>
          </div>

          <div className="text-center p-10 rounded-2xl bg-white shadow-md hover:bg-yellow-300 hover:shadow-xl transition duration-300 h-56 flex flex-col justify-center">
            <FaWhatsapp className="text-5xl mx-auto mb-4 text-green-600" />
            <p className="font-semibold text-lg">+91 9765027116</p>
          </div>
        </div>
      </div>

      {/* Form Section with Banner Background */}
      <div
        className="relative bg-cover bg-center py-16 px-6"
        style={{ backgroundImage: "url('/contactImages/contact-us4.jpg')" }}
      >
        <div className="flex justify-start">
          {/* Left aligned form */}
          <div className="w-full md:w-[40%] bg-white/30 backdrop-blur-md shadow-4xl rounded-2xl p-8 md:p-10 md:ml-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 text-left">
              Get in Touch
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                placeholder="Your Name"
                className="w-full p-3 rounded-2xl bg-white/70 border focus:ring-2 focus:ring-red-500 outline-none"
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="Your Email"
                className="w-full p-3 rounded-2xl bg-white/70 border focus:ring-2 focus:ring-red-500 outline-none"
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                placeholder="Your Phone"
                className="w-full p-3 rounded-2xl bg-white/70 border focus:ring-2 focus:ring-red-500 outline-none"
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="city"
                value={formData.subject}
                placeholder="City"
                className="w-full p-3 rounded-2xl bg-white/70 border focus:ring-2 focus:ring-red-500 outline-none"
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                value={formData.message}
                placeholder="Message"
                rows="4"
                className="w-full p-3 rounded-2xl bg-white/70 border focus:ring-2 focus:ring-red-500 outline-none"
                onChange={handleChange}
                required
              ></textarea>
              <button
                type="submit"
                className="w-full py-3 bg-red-600 text-white font-semibold rounded-2xl hover:bg-red-800 transition"
              >
                Send Message
              </button>
            </form>

            {/* Social Media Section Below */}
            <div className="mt-8 text-left">
              <h2 className="text-xl font-bold mb-4">Follow Us On</h2>
              <div className="flex gap-6">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-500 text-3xl hover:scale-110 transition"
                >
                  <FaInstagram />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 text-3xl hover:scale-110 transition"
                >
                  <FaFacebook />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
