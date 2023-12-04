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
import { Amplify } from "aws-amplify";
import config from "@/amplifyconfiguration.json";
Amplify.configure(config);

import {
  signUp,
  confirmSignUp,
  type ConfirmSignUpInput,
  signIn as CognitoSignIn,
  type SignInInput,
} from "aws-amplify/auth";
import VerifyCodeForm from "./VerifyCodeForm";

const CredentialsForm = ({ isSignup, onSuccess }: CredentialsFormProps) => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showVerificationPage, setshowVerificationPage] = useState(false);

  async function handleCognitoSignUp({
    username,
    email,
    password,
  }: SignUpParameters) {
    try {
      const { isSignUpComplete, userId, nextStep } = await signUp({
        username,
        password,
        options: {
          userAttributes: {
            email,
          },
          autoSignIn: true,
        },
      });

      setshowVerificationPage(true);
      console.log(userId);
    } catch (error) {
      console.log("error signing up:", error);
    }
  }

  async function handleCognitoSignIn({ username, password }: SignInInput) {
    try {
      const { isSignedIn, nextStep } = await CognitoSignIn({
        username,
        password,
      });
      return {
        isSignedIn,
        nextStep,
      };
    } catch (error) {
      console.log("error cognito signing in", error);
      setErrorMessage("error cognito signing in");
      return;
    }
  }

  async function handleCognitoSignUpConfirmation({
    username,
    confirmationCode,
  }: ConfirmSignUpInput) {
    try {
      const { isSignUpComplete, nextStep } = await confirmSignUp({
        username,
        confirmationCode,
      });

      onSuccess();
    } catch (error) {
      console.log("error confirming sign up", error);
    }
  }

  const handleCredentialsSignIn = async () => {
    if (!email || !password) {
      setErrorMessage("Please fill in all the required fields.");
      return;
    }

    setErrorMessage(null);

    const userExists = await handleCognitoSignIn({ username: email, password });
    if (!userExists) {
      setErrorMessage("Error signing in.");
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

    setErrorMessage(null);

    await handleCognitoSignUp({ username: email, email, password });
  };

  return !showVerificationPage ? (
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
              id="confirm-password"
              name="confirm-password"
              defaultValue={confirmPassword}
              placeholder="Confirm password"
              onChange={(e) => {
                setConfirmPassword(e.target.value);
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
  ) : (
    <VerifyCodeForm email={email} onVerify={handleCognitoSignUpConfirmation} />
  );
};

export default CredentialsForm;
