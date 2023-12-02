/* eslint-disable react/no-unescaped-entities */
import React from "react";
import ContinueButton from "@/components/ContinueButton";

interface GiftFormProps {
  onSubmit: () => void;
}

const GiftForm: React.FC<GiftFormProps> = ({ onSubmit }) => {
  const handleContinue = () => {
    onSubmit()
  };
  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Who's the gift for?</h2>

      <label className="block mb-2">
        Receiver name
        <input type="text" className="border border-gray-300 p-2 w-full" />
      </label>

      <label className="block mb-2">
        Receiver email
        <input type="text" className="border border-gray-300 p-2 w-full" />
      </label>

      <label className="block mb-2">
        What's the occasion
        <select className="border border-gray-300 p-2 w-full">
          <option value="anniversary">New year</option>
          <option value="birthday">Birthday</option>
          <option value="anniversary">Anniversary</option>
          <option value="anniversary">Other</option>
        </select>
      </label>

      <ContinueButton onClick={handleContinue} text="Continue" />
    </div>
  );
};

export default GiftForm;
