"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

import ContinueButton from "@/components/form/ContinueButton";
import { GoogleSignInButton } from "@/components/form/auth/GoogleSigninButton";
import ErrorMessage from "@/components/ErrorMessage";

interface CredentialsFormProps {
  isSignup?: boolean;
  onSuccess: () => void;
}

export default function SignInUp({
  isSignup,
  onSuccess,
}: CredentialsFormProps) {
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    if (session) {
      router.push("/");
    }
  }, [router, session]);

  return <CredentialsForm isSignup={isSignup} onSuccess={onSuccess} />;
}

const CredentialsForm = ({ isSignup, onSuccess }: CredentialsFormProps) => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCredentialsSignIn = async () => {
    if (!email || !password) {
      setErrorMessage("Please fill in all the required fields.");
      return;
    }

    setErrorMessage(null);

    const signInResponse = await signIn("credentials", {
      email,
      password,
      userIsInCognito: true,
      redirect: false,
    });

    if (signInResponse && !signInResponse.error) {
      onSuccess();
    } else {
      console.log("Error: ", signInResponse);
      setErrorMessage("Your Email or Password is wrong!");
    }
  };

  const handleCredentialsSignUp = async () => {
    if (!email || !password) {
      setErrorMessage("Please fill in all the required fields.");
      return;
    }

    if (password != confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create user.");
      }

      const data = await response.json();
      console.log(data, "user created.");
      onSuccess();
    } catch (error) {
      console.log("Error creating user: ", error);
    }

    setErrorMessage(null);
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center font-sans bg-white">
      <div className="flex items-center justify-center mb-2">
        <Image src="/images/logo.png" alt="logo" width={38} height={38} />
        <h1 className="text-3xl font-bold text-gray-800 ml-2">kadode</h1>
      </div>

      {errorMessage && <ErrorMessage errorMessage={errorMessage} />}

      <div className="max-w-md w-full p-6 bg-white rounded-md font-sans">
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
            htmlFor="email"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Email address
          </label>
          <input
            type="text"
            id="email"
            name="email"
            defaultValue={email}
            placeholder="Enter your email address"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            className="border border-gray-300 p-2 w-full rounded-lg focus:outline-none"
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
            className="border border-gray-300 p-2 w-full rounded-lg focus:outline-none"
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
              id="confirm-password"
              name="confirm-password"
              defaultValue={confirmPassword}
              placeholder="Confirm password"
              onChange={(e) => {
                setConfirmPassword(e.target.value);
              }}
              className="border border-gray-300 p-2 w-full rounded-lg focus:outline-none"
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
        <GoogleSignInButton isSignup={isSignup} />
      </div>
    </div>
  );
};
