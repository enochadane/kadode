"use client";

import { useState } from "react";
import ContinueButton from "@/components/form/ContinueButton";

interface VerificationFormProps {
  email: string;
  onVerify: Function;
}

const VerifyCodeForm = ({ email, onVerify }: VerificationFormProps) => {
  const [code, setCode] = useState("");

  const handleVerify = () => {
    onVerify({ username: email, confirmationCode: code });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="max-w-md">
        <h2 className="text-2xl font-semibold mb-4">Verify Your Account</h2>
        <p className="text-gray-600 mb-6">
          A 6-digit verification code has been sent to your email.
        </p>
        <div className="mb-4">
          <label
            htmlFor="verificationCode"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Enter Verification Code
          </label>
          <input
            type="text"
            id="verificationCode"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter code"
            className="border border-gray-300 p-2 w-full rounded-lg"
          />
        </div>
        <ContinueButton text="Verify" onClick={handleVerify} />
      </div>
    </div>
  );
};

export default VerifyCodeForm;
