import React from "react";
import { Link } from "react-router-dom";
import Banner from "../assets/banner.jpg";

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row gap-12 items-center justify-around bg-[#FFFBDE] mt-5">
      <div className="flex flex-col items-start justify-center gap-3">
        <h3 className="text-2xl font-semibold">Exclusive Dhamaka</h3>
        <h1 className="text-5xl font-bold">Clothes collection</h1>
        <p>upto 60% off</p>
        <Link to="/shop" className="bg-black text-white px-6 py-2 rounded-md ">
          Shop Now
        </Link>
      </div>
      <div>
        <img src={Banner} alt="" className="w-full h-[400px] md:h-[600px]" />
      </div>
    </div>
  );
};

export default Header;
