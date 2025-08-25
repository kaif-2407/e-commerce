import React from "react";
import { LiaShopware } from "react-icons/lia";

const Footer = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-evenly gap-8 container mx-auto px-5 my-24 py-12 bg-[#91C8E4] text-black rounded-md">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-start gap-2">
          <LiaShopware className="h-4 w-4" />
          <span className="font-semibold">Shopware</span>
        </div>
        <p>email: siddKaif245@gmail.com</p>
        <p>Phone: 236537527</p>
        <p>Address: 1234,India</p>
      </div>
      <div>
        <h1 className="my-3 text-2xl font-semibold">Services</h1>
        <ul className="flex flex-col gap-3">
          <p>Free Shipping</p>
          <p>Free Return</p>
          <p>24/7 Support</p>
          <p>Secure Payment</p>
        </ul>
      </div>
      <div>
        <h1 className="my-3 text-2xl font-semibold">Services</h1>
        <ul className="flex flex-col gap-3">
          <p>Free Shipping</p>
          <p>Free Return</p>
          <p>24/7 Support</p>
          <p>Secure Payment</p>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
