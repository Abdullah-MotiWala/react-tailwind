import React from "react";

export default function Navbar() {
  return (
    <div>
        <div>
            <button className="btn border-2 border-amber-300 p-2 rounded-2xl md:hidden">hamburger</button>
        </div>
      <div className="bg-white hidden md:block">
        <ul className="flex flex-col justify-center gap-2.5 text-1 m-1 sm:flex-row">
          <li className="hover:text-blue-200 hover:-translate-1.5 transition-all cursor-pointer border  border-black px-1.5 rounded-2xl hover:bg-blue-700 md:bg-amber-400 sm:bg-black">
            Home
          </li>
          <li className="hover:text-blue-200 hover:-translate-1.5 transition-all cursor-pointer border  border-black px-1.5 rounded-2xl hover:bg-blue-700 md:bg-amber-400 sm:bg-black">
            About
          </li>
          <li className="hover:text-blue-200 hover:-translate-1.5 transition-all cursor-pointer border  border-black px-1.5 rounded-2xl hover:bg-blue-700 md:bg-amber-400 sm:bg-black">
            Contact
          </li>
          <li className="hover:text-blue-200 hover:-translate-1.5 transition-all cursor-pointer border  border-black px-1.5 rounded-2xl hover:bg-blue-700 md:bg-amber-400 sm:bg-black">
            FAQs
          </li>
        </ul>
      </div>
    </div>
  );
}
