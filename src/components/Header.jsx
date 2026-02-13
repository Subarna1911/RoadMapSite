import React, { useState } from "react";
import notch from '../assets/notch.webp';

import {
  Headset,
  CircleUserRound,
  Phone,
  MoveRight,
  Search,
  UserRound,
  ShoppingCart,
  Menu,
  X
} from "lucide-react";
import tefl from "../assets/tefl.svg";

const Header = () => {
  const [menu, setMenu] = useState(false);

  const handleMenu = () => {
    setMenu(prev => !prev);
  };

  return (
    <header className="w-full bg-white relative">
      {/* Top bar */}
      <div className="bg-gray relative">
        <div className="max-w-7xl mx-auto px-4">
          <img className="hidden md:block sm:w-auto sm:h-8 absolute left-90 right-50" src={notch} alt="notch" />
          <div className="flex justify-center sm:justify-end md:gap-6 gap-3 items-center py-3 text-sm">
            <div className="flex gap-2 items-center">
              <Headset size={18} /> Callback
            </div>
            <div className="flex gap-2 items-center">
              <CircleUserRound size={18} className="text-red-500" />
              Student Login
            </div>
            <div className="flex gap-2 items-center">
              <Phone size={18} className="text-red-500" />
              874837434
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">

            {/* Logo */}
            <img
              src={tefl}
              alt="logo"
              className="h-10 w-auto object-contain"
            />

            {/* Desktop Menu */}
            <ul className="hidden md:flex gap-6 text-gray-700">
              <li className="hover:text-black cursor-pointer">Home</li>
              <li className="hover:text-black cursor-pointer">About</li>
              <li className="hover:text-black cursor-pointer">Services</li>
              <li className="hover:text-black cursor-pointer">Contact</li>
            </ul>

            {/* Right icons (desktop) */}
            <div className="hidden md:flex items-center gap-4">
              <button className="flex items-center gap-2 bg-green px-5 py-2 rounded-full text-white hover:shadow-md transition">
                Enroll now <MoveRight />
              </button>
              <Search size={20} />
              <UserRound size={20} />
              <ShoppingCart size={20} />
            </div>

            {/* Mobile Menu Icon */}
            <div
              onClick={handleMenu}
              className="md:hidden cursor-pointer"
            >
              {menu ? <X /> : <Menu />}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menu && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg">
            <ul className="flex flex-col gap-4 p-6 text-gray-700">
              <li className="hover:text-black cursor-pointer">Home</li>
              <li className="hover:text-black cursor-pointer">About</li>
              <li className="hover:text-black cursor-pointer">Services</li>
              <li className="hover:text-black cursor-pointer">Contact</li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
