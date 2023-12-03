"use client";

import ContinueButton from "@/components/Form/ContinueButton";
import Image from "next/image";
import React, { useState } from "react";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleCredentialsSignIn = () => {
    console.log("Login form submitted:", formData);
  };

  const handleGoogleSignIn = () => {
    console.log("Sign in with Google clicked");
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      <Image src="/images/logo.png" alt="logo" width={80} height={80} />
      <div className="max-w-md w-full p-6 bg-white rounded-md">
        <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
        <div className="mb-4">
          <label
            htmlFor="username"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Email address
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            placeholder="Enter your email address"
            onChange={handleChange}
            className="border border-gray-300 p-2 w-full rounded-lg"
            required
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="password"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            placeholder="Enter password"
            onChange={handleChange}
            className="border border-gray-300 p-2 w-full rounded-lg"
            required
          />
        </div>
        <div className="flex justify-end">
          <button>
            <p className="text-sm">Forgot password?</p>
          </button>
        </div>
        <ContinueButton text="Sign in" onClick={handleCredentialsSignIn} />
        <button
          onClick={handleGoogleSignIn}
          className="bg-white hover:bg-red-700 text-gray-800 font-bold py-2 mt-5 px-4 border rounded-full w-full"
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default LoginForm;
