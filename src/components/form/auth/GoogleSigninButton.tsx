"use client";

import Image from "next/image";
import { signIn } from "next-auth/react";

interface GoogleButtonProps {
  isSignup?: boolean;
}

export function GoogleSignInButton({ isSignup }: GoogleButtonProps) {
  const handleClick = () => {
    signIn("google");
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      className="w-full flex items-center font-semibold justify-center h-12 px-6 mt-4 text-l transition-colors duration-300 bg-white border-2 rounded-full focus:shadow-outline hover:bg-slate-200"
    >
      <Image
        src="/images/google.png"
        alt="Google Logo"
        width={20}
        height={20}
      />
      <span className="ml-4">
        {isSignup ? "Sign Up with Google" : "Sign In with Google"}
      </span>
    </button>
  );
}
