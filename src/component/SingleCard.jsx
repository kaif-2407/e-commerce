import React, { useContext } from "react";
import { Link } from "react-router-dom";

const SingleCard = ({ id, name, category, price, image, rating }) => {
  return (
    <div className="flex flex-col items-center justify-center shadow-md rounded-md">
      <div className="w-[250px]">
        <Link to={`/product/${id}`}>
          <img
            src={image}
            alt=""
            className="w-full h-auto rounded-md transition-transform duration-300 hover:scale-105"
          />
        </Link>
      </div>
      <h2 className="text-xl font-semibold text-gray-900 my-1">{name}</h2>
      <h2 className="text-lg text-blue-500">{category}</h2>
      <div className="flex items-center gap-5 my-3">
        <p className="text-lg font-semibold text-blue-500">${price}</p>
        <p className="text-lg font-semibold text-red-500">{rating}&#127775;</p>
      </div>
      <div className="flex items-center gap-4">
        <button className="bg-black text-white px-4 py-1 rounded-md cursor-pointer my-3">
          Add to Cart
        </button>

        <button className="bg-[#91c8e4] text-white px-4 py-1 rounded-md cursor-pointer my-3">
          Add to Wish
        </button>
      </div>
    </div>
  );
};

export default SingleCard;
