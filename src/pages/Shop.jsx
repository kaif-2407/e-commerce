import React, { useContext } from "react";
import SingleCard from "../component/SingleCard";
import { ApiContext, ApiProvider } from "../context/ApiContext";

const Shop = () => {
  const { user, loading } = useContext(ApiContext);
  return (
    <div>
      <h1>All Products</h1>
      <p>Below are the products available in our store</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
        {Array.isArray(user.products) &&
          user.products.map((product) => (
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

export default Shop;
