import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#2b2b3e] text-gray-300 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-700 pb-6">
          <div className="mb-4 md:mb-0">
            <h1 className="text-2xl font-bold text-white">MyToDos</h1>
            <p className="text-gray-400 text-sm mt-1">
              Organize your tasks efficiently
            </p>
          </div>

          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6">
            <Link
              to="/"
              className="hover:text-white transition-colors duration-300"
            >
              <strong className="text-bold text-xl">Contact</strong>
              <div>
                <p>Kathmandu, Nepal</p>
                <p> +977-987654321</p>
                <p>info.todos@gmail.com</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex justify-center md:justify-end mt-6 space-x-4">
          <a
            href="#"
            className="p-2 rounded-full bg-gray-700 hover:bg-blue-500 text-white transition-colors duration-300"
          >
            <FaFacebookF />
          </a>

          <a
            href="#"
            className="p-2 rounded-full bg-gray-700 hover:bg-pink-500 text-white transition-colors duration-300"
          >
            <FaInstagram />
          </a>
        </div>

        <div className="mt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} MyToDos. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
