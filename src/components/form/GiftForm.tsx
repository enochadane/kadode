"use client";

/* eslint-disable react/no-unescaped-entities */
import React, { useState } from "react";
import ContinueButton from "@/components/form/ContinueButton";
import { useFormContext } from "@/context/FormContext";
import ErrorMessage from "@/components/ErrorMessage";

interface GiftFormProps {
  onSubmit: Function;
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

      <h2 className="text-2xl font-semibold mb-4">Who's the gift for?</h2>

      <div className="text-gray-800 space-y-4">
        <label className="block mb-2 space-y-2">
          <p>Receiver name</p>
          <input
            type="text"
            className="border border-gray-300 p-2 w-full outline-none rounded-lg"
            value={name}
            placeholder="Enter name"
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </label>
        <label className="block mb-2 space-y-2">
          <p>Receiver email</p>
          <input
            type="text"
            className="border border-gray-300 p-2 w-full outline-none rounded-lg"
            value={email}
            placeholder="Enter receiver email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </label>
        <label className="block mb-2 space-y-2">
          <p>What's the occasion</p>
          <select
            className="border bg-white p-2 w-full outline-none rounded-lg"
            value={occasion}
            onChange={(e) => {
              setOccasion(e.target.value);
            }}
          >
            <option value="" disabled selected className="text-gray-400">
              Select an occasion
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
