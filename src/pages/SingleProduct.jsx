import React, { useContext } from "react";
import { ApiContext } from "../context/ApiContext";
import { useParams } from "react-router-dom";

const SingleProduct = () => {
  const { user, loading } = useContext(ApiContext);
  const { id } = useParams();
  const product =
    Array.isArray(user.products) &&
    user.products.find((product) => product.id === parseInt(id));

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-center gap-12 mt-8">
        <div>
          <img src={product.thumbnail} alt="" />
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="text-2xl text-gray-900 font-semibold">
            {product.title}
          </h4>
          <p className="text-base text-gray-700 font-medium">
            {product.category}
          </p>
          <div className="flex items-center gap-4">
            <p className="text-lg font-medium text-blue-700">
              {product.rating}&#127775;
            </p>
            <p className="text-lg font-medium text-red-700">${product.price}</p>
          </div>
          <p className="text-lg leading-6 max-w-lg break-words">
            {product.description}
          </p>
          <div className="flex items-center gap-4">
            <button className="bg-blue-500 text-white py-3 px-4 rounded-md cursor-pointer">
              Add To Cart
            </button>
            <button className="bg-pink-700 text-white py-3 px-4 rounded-md cursor-pointer ">
              Add to wish
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleProduct;
