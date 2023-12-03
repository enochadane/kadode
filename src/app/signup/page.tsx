"use client";

import React from "react";
import { useRouter } from "next/navigation";
import CredentialsForm from "@/components/form/auth/CredentialsForm";

const SignInPage: React.FC = () => {
  const router = useRouter();

  const handleSignUpSuccess = () => {
    router.push("/signin");
  };

  return <CredentialsForm isSignup={true} onSuccess={handleSignUpSuccess} />;
};

export default SignInPage;
