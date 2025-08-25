import React from "react";
import Makeup2 from "../assets/makeup2.webp";
import Story from "../component/Story";

const Stories = () => {
  return (
    <div>
      <h1 className="text-3xl font-semibold text-gray-900 text-center">
        Our Story
      </h1>
      <div className="flex flex-col md:flex-row items-center justify-around mb-10">
        <div className="w-full md:w-1/2">
          <img src={Makeup2} alt="" className="w-3/4" />
        </div>
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl text-gray-900 font-bold leading-16 md:text-left mb-4 ">
            Our story: A Journey with Fragnence and Beauty
          </h1>
          <p className="text-lg text-gray-900">
            At the heart of beauty lies the confidence to express who you truly
            are. Our journey began with a simple dream—to create products that
            don’t just enhance your look, but also celebrate individuality. From
            the soft glow of everyday essentials to bold shades that speak
            louder than words, every product in our collection is crafted with
            care, love, and a touch of artistry. Because beauty isn’t about
            changing yourself—it’s about highlighting the best of you and
            letting your unique story shine.
          </p>
        </div>
      </div>
      <Story />
    </div>
  );
};

export default Stories;
