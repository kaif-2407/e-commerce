import React from "react";
import Header from "../component/Header";
import Category from "../component/Category";
import BestSeller from "../component/BestSeller";
import Deal from "../component/Deal";
import Story from "../component/Story";

const Home = () => {
  return (
    <div>
      <Header />
      <Category />
      <BestSeller />
      <Deal />
      <Story />
    </div>
  );
};

export default Home;
