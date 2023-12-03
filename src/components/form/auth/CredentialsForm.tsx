"use client";

import React, { useState } from "react";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

import ContinueButton from "@/components/form/ContinueButton";
import { GoogleSignInButton } from "@/components/form/auth/GoogleSigninButton";
import ErrorMessage from "@/components/ErrorMessage";

interface CredentialsFormProps {
  isSignup?: boolean;
  onSuccess: () => void;
}

const CredentialsForm = ({ isSignup, onSuccess }: CredentialsFormProps) => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCredentialsSignIn = async () => {
    const signInResponse = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (signInResponse && !signInResponse.error) {
      onSuccess();
    } else {
      console.log("Error: ", signInResponse);
      setErrorMessage("Your Email or Password is wrong!");
    }
  };

  const handleCredentialsSignUp = async () => {};

  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      <Image src="/images/logo.png" alt="logo" width={80} height={80} />
      {errorMessage && <ErrorMessage errorMessage={errorMessage} />}
      <div className="max-w-md w-full p-6 bg-white rounded-md">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold mb-4">
            {isSignup ? "Create Account" : "Sign in"}
          </h2>
          <button
            className="text-blue-500 text-sm"
            onClick={() => {
              isSignup ? router.push("/signin") : router.push("/signup");
            }}
          >
            {isSignup ? "Signin" : "Create Account"}
          </button>
        </div>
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
            defaultValue={email}
            placeholder="Enter your email address"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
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
            defaultValue={password}
            placeholder="Enter password"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="border border-gray-300 p-2 w-full rounded-lg"
            required
          />
        </div>
        {isSignup && (
          <div className="mb-4">
            <label
              htmlFor="password"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Confirm password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              defaultValue={password}
              placeholder="Confirm password"
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              className="border border-gray-300 p-2 w-full rounded-lg"
              required
            />
          </div>
        )}
        <div className="flex justify-end">
          <button>
            <p className="text-sm">Forgot password?</p>
          </button>
        </div>
        <ContinueButton
          text={isSignup ? "Sign up" : "Sign in"}
          onClick={isSignup ? handleCredentialsSignUp : handleCredentialsSignIn}
        />
        <GoogleSignInButton />
      </div>
    </div>
  );
};

export default CredentialsForm;
