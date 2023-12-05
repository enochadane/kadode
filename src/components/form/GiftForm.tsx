"use client";

/* eslint-disable react/no-unescaped-entities */
import React, { useState } from "react";
import ContinueButton from "@/components/form/ContinueButton";
import { useFormContext } from "@/context/FormContext";
import ErrorMessage from "@/components/ErrorMessage";

interface GiftFormProps {
  onSubmit: () => void;
}

const GiftForm: React.FC<GiftFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [occasion, setOccasion] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { setReceiverInfo } = useFormContext();

  const handleContinue = () => {
    if (!name || !email || !occasion) {
      setErrorMessage("Please fill in all the required fields.");
      return;
    }

    setErrorMessage(null);
    setReceiverInfo({
      name,
      email,
      occasion,
    });

    onSubmit();
  };
  return (
    <div className="p-4">
      {errorMessage && <ErrorMessage errorMessage={errorMessage} />}

      <h2 className="text-xl font-semibold mb-4">Who's the gift for?</h2>

      <div>
        <label className="block mb-2">
          Receiver name
          <input
            type="text"
            className="border border-gray-300 p-2 w-full"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </label>
        <label className="block mb-2">
          Receiver email
          <input
            type="text"
            className="border border-gray-300 p-2 w-full"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </label>
        <label className="block mb-2">
          What's the occasion
          <select
            className="border border-gray-300 p-2 w-full"
            value={occasion}
            onChange={(e) => {
              setOccasion(e.target.value);
            }}
          >
            <option value="" disabled selected>
              Select Occasion
            </option>
            <option value="newyear">New year</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
            <option value="other">Other</option>
          </select>
        </label>
      </div>

      <ContinueButton onClick={handleContinue} text="Continue" />
    </div>
  );
};

export default GiftForm;
