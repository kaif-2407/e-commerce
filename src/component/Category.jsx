import React, { useContext } from "react";
import { ApiContext } from "../context/ApiContext";

const Category = () => {
  const { user, loading } = useContext(ApiContext);

  return (
    <div className="mt-12">
      <h1 className="text-3xl font-semibold text-gray-900">
        Some of Our Products
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {Array.isArray(user.products) &&
          user.products.slice(0, 4).map((product, index) => (
            <div key={product.id} className="relative w-full">
              <img
                src={product.thumbnail}
                alt=""
                className="rounded w-full h-auto transition-transform duration-300 hover:scale-105"
              />
              <p className="absolute bottom-2 left-2 text-gray-900 bg-white opacity-60 px-2 py-1 rounded">
                {product.title}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Category;
