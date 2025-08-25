import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LiaShopware } from "react-icons/lia";
import { GrFavorite } from "react-icons/gr";
import { FaShoppingCart } from "react-icons/fa";
import { useContext } from "react";
import { ApiContext } from "../context/ApiContext";

const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <nav className="container bg-[#91c8e4] fixed top-0 left-0 right-0 z-50 w-full mx-auto px-5 py-3 flex items-center justify-between">
      <div>
        <Link
          to="/"
          className="flex items-center justify-center gap-2 cursor-pointer"
        >
          <LiaShopware className="text-lg" />
          <span className="font-semibold">Shopware</span>
        </Link>
      </div>
      <ul className="hidden md:flex items-center gap-6 ">
        <Link
          to="/"
          className={`font-medium text-gray-900 ${
            currentPath === "/" ? "border-b-2 border-red-500" : ""
          }`}
        >
          Home
        </Link>
        <Link
          to="/shop"
          className={`font-medium text-gray-900 ${
            currentPath === "/shop" ? "border-b-2 border-red-500" : ""
          }`}
        >
          Shop
        </Link>
        <Link
          to="/stories"
          className={`font-medium text-gray-900 ${
            currentPath === "/stories" ? "border-b-2 border-red-500" : ""
          }`}
        >
          Story
        </Link>
        <Link
          to="/contact"
          className={`font-medium text-gray-900 ${
            currentPath === "/contact" ? "border-b-2 border-red-500" : ""
          }`}
        >
          Contact Us
        </Link>
      </ul>
      <div className="flex items-center justify-center gap-5 md:gap-6">
        <Link to="/wishlist" className="rounded-full">
          <GrFavorite className="w-6 h-6" />
        </Link>
        <Link to="/cart" className="relative inline-block">
          <FaShoppingCart className="w-6 h-6" />
          <div className="absolute -top-2 -right-2 bg-blue-900 text-white w-4 h-4 flex items-center justify-center rounded-full"></div>
        </Link>
        <Link to="/login" className="bg-black text-white rounded-md px-4 py-1">
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
