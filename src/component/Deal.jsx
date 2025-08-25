import React from "react";
import { Link } from "react-router-dom";
import DealImage from "../assets/deal.jpg";

const Deal = () => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-6 justify-around">
      <div className="w-full md:w-1/2 flex flex-col items-center gap-6 flex-1">
        <h1 className="text-4xl font-bold text-gray-900">Deal of the month</h1>
        <p className="text-lg font-normal leading-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
          exercitationem consequatur quasi facere maxime nisi itaque eum impedit
          dolor fugit, laborum ullam asperiores, quidem ipsum sit reprehenderit
          laudantium velit voluptatem?
        </p>
        <Link to="/shop" className="bg-black text-white px-6 py-2 rounded-md">
          View All Products
        </Link>
      </div>
      <div>
        <img src={DealImage} alt="" className="h-100 object-cover" />
      </div>
    </div>
  );
};

export default Deal;
