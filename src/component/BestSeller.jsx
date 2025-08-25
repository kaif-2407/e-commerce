import React, { useContext } from "react";
import { ApiContext } from "../context/ApiContext";
import SingleCard from "./SingleCard";

const BestSeller = () => {
  const { user, loading } = useContext(ApiContext);
  return (
    <div className="my-12">
      <h1 className="text-3xl font-semibold text-gray-900 text-center">
        Our Best Seller
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
        {Array.isArray(user.products) &&
          user.products
            .slice(4, 12)
            .map((product) => (
              <SingleCard
                key={product.id}
                id={product.id}
                name={product.title}
                category={product.category}
                image={product.thumbnail}
                price={product.price}
                rating={product.rating}
              />
            ))}
      </div>
    </div>
  );
};

export default BestSeller;
