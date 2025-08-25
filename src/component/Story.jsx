import React from "react";
import Image1 from "../assets/model1.jpg";
import Image2 from "../assets/model2.jpg";
import Image3 from "../assets/model3.jpg";
import Image4 from "../assets/model4.jpg";

const Story = () => {
  return (
    <div className="container">
      <h1 className="text-center text-gray-900 text-3xl font-semibold">
        Our Instagram Story
      </h1>
      <div className="flex flex-wrap items-center justify-center mt-8 gap-4">
        <img
          src={Image1}
          alt=""
          className="w-60 h-70 object-contain hover:scale-105 transition-transform duration-300"
        />
        <img
          src={Image3}
          alt=""
          className="w-60 h-70 object-contain hover:scale-105 transition-transform duration-300"
        />
        <img
          src={Image2}
          alt=""
          className="w-60 h-70 object-contain  hover:scale-105 transition-transform duration-300"
        />
        <img
          src={Image4}
          alt=""
          className="w-60 h-70 object-contain  hover:scale-105 transition-transform duration-300"
        />
      </div>
    </div>
  );
};

export default Story;
