"use client";

import React from "react";
import { useRouter } from "next/navigation";
import SignInUp from "@/components/form/auth/CredentialsForm";

const SignInPage: React.FC = () => {
  const router = useRouter();

  const handleSignInSuccess = () => {
    router.push("/");
  };

  return <SignInUp onSuccess={handleSignInSuccess} />;
};

export default SignInPage;
