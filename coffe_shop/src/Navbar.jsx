import React from "react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-[#F8F5F0]">

      <h1 className="text-2xl font-bold text-[#4B2E24]">
        Brew Haven<span className="text-[#C58B55]">.</span>
      </h1>

      <ul className="hidden md:flex items-center gap-8 text-[#4B2E24]">
        <li><a href="#home" className="hover:text-[#C58B55]">Home</a></li>
        <li><a href="#about" className="hover:text-[#C58B55]">About</a></li>
        <li><a href="#menu" className="hover:text-[#C58B55]">Menu</a></li>
        <li><a href="#contact" className="hover:text-[#C58B55]">Contact</a></li>
      </ul>

      <a
        href="#menu"
        className="bg-[#4B2E24] text-white px-6 py-3 rounded-full hover:bg-[#C58B55] transition"
      >
        Order Now
      </a>

    </nav>
  );
}

export default Navbar;
