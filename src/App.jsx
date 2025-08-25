import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import Stories from "./pages/Stories";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import SingleProduct from "./pages/SingleProduct";
import Wishlist from "./pages/Wishlist";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import { ApiProvider } from "./context/ApiContext";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <>
      <ApiProvider>
        <Navbar />
        <div className="container mx-auto w-full py-15 px-5">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/product/:id" element={<SingleProduct />} />
          </Routes>
          <ToastContainer />
        </div>
        <Footer />
      </ApiProvider>
    </>
  );
};

export default App;
