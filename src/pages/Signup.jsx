import React from "react";
import SignupImg from "../assets/signup.jpg";
import { Link } from "react-router-dom";
import { useState } from "react";

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    secondName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = (e) => {
    e.preventDefault();
  };
  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen gap-12">
      <div className="flex-1 flex flex-col items-center">
        <img
          src={SignupImg}
          alt=""
          className="w-40 md:w-64 lg:w-80 object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col items-center">
        <h1 className="text-3xl font-bold text-gray-900">Create New Account</h1>
        <p className="text-gray-700 text-base">Please Enter the Detaila</p>
        <form
          onSubmit={submitHandler}
          className="my-6 flex flex-col gap-4 max-w-sm"
        >
          <div className="flex flex-col gap-1">
            <label htmlFor="">First Name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="outline-none border-2 border-gray-600 py-1 p-3 rounded-md"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="">Second Name</label>
            <input
              type="text"
              name="secondName"
              value={formData.secondName}
              onChange={handleChange}
              className="outline-none border-2 border-gray-600 py-1 p-3 rounded-md"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="outline-none border-2 border-gray-600 py-1 p-3 rounded-md"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="outline-none border-2 border-gray-600 py-1 p-3 rounded-md"
            />
          </div>
          <button className="bg-black text-white rounded-md cursor-pointer">
            Signup
          </button>
          <p>
            Already have an account?
            <Link to="/login" className="text-red-500">
              Login Here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
