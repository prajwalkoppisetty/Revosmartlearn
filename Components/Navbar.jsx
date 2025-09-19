import React, { useState } from "react";
import {
  HomeIcon,
  InformationCircleIcon,
  Cog6ToothIcon,
  UserPlusIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";



const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const topadmin=[
    "Dashboard",
    "Accept admins",
    "Manage admins",
    "Edit admins",
    "view admins"
  ]

  

  return (
    <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-cyan-700 text-2xl font-extrabold tracking-wide">
          <Link to="/">RevoSmartLearn</Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-lg font-medium">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-700 transition"
          >
            <HomeIcon className="h-5 w-5" />
            Home
          </Link>
          
          <Link
            to="/services"
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-700 transition"
          >
            <Cog6ToothIcon className="h-5 w-5" />
            Services
          </Link>
          <Link
            to="/adminaccess"
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-700 transition"
          >
            <UserPlusIcon className="h-5 w-5" />
            Request Access
          </Link>
          <Link
            to="/login"
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-700 transition"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 hover:text-cyan-700 focus:outline-none"
          >
            {isOpen ? (
              <XMarkIcon className="w-7 h-7" />
            ) : (
              <Bars3Icon className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-gray-50 rounded-lg shadow-lg p-4 space-y-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-700 transition"
            onClick={() => setIsOpen(false)}
          >
            <HomeIcon className="h-5 w-5" />
            Home
          </Link>
          
          <Link
            to="/services"
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-700 transition"
            onClick={() => setIsOpen(false)}
          >
            <Cog6ToothIcon className="h-5 w-5" />
            Services
          </Link>
          <Link
            to="/adminaccess"
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-700 transition"
            onClick={() => setIsOpen(false)}
          >
            <UserPlusIcon className="h-5 w-5" />
            Request Access
          </Link>
          <Link
            to="/login"
            className="flex items-center gap-2 text-gray-700 hover:text-cyan-700 transition"
            onClick={() => setIsOpen(false)}
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            Login
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
