"use client";

import React, { useState } from "react";
import Image from "next/image";

import ContinueButton from "@/components/form/ContinueButton";
import { useFormContext } from "@/context/FormContext";
import ErrorMessage from "@/components/ErrorMessage";
import Tiptap from "@/components/form/Tiptap";

interface MessageFormProps {
  onSubmit: Function;
}

const MessageForm: React.FC<MessageFormProps> = ({ onSubmit }) => {
  const { budget, receiverInfo, setPersonalMessage, setTotal } =
    useFormContext();
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formatAmount = (value: number) =>
    value.toLocaleString("en-US", { style: "currency", currency: "USD" });

  const surchargeRate = 0.2;
  const subtotal = parseInt(budget, 10) * receiverInfo.length;
  const surcharge = subtotal * surchargeRate;
  const total = subtotal + surcharge;

  setTotal(total);

  const handleChange = (richText: string) => {
    setMessage(richText);
  };

  const handleContinue = async () => {
    if (!message) {
      setErrorMessage("Please add a message to proceed.");
      return;
    }

    setErrorMessage(null);
    setPersonalMessage(message);

    onSubmit();
  };

  return (
    <div className="p-4">
      {errorMessage && <ErrorMessage errorMessage={errorMessage} />}

      <h2 className="text-2xl font-semibold mb-4">Personal Message</h2>

      <label className="block mb-2 space-y-2">
        <p>Message to the recipient</p>
      </label>
      <Tiptap message={message} onChange={handleChange} />
      <hr className="my-4" />

      <div className="text-black">
        <p className="pb-3">Order Details</p>
        <div className="border rounded-lg">
          <div className="flex items-center py-2 px-4">
            <div className="border p-2 rounded">
              <Image
                src="/images/logo.png"
                alt="image"
                width={30}
                height={30}
              />
            </div>
            <div className="ml-4">
              <p className="text-lg">Amazon Gift Card</p>
              <span className="text-lg font-light">
                {formatAmount(parseInt(budget, 10))}
              </span>
            </div>
          </div>
          <div className="p-4 border-y">
            <div className="flex items-center justify-between">
              <p>Item subtotal</p>
              <span>{formatAmount(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <p>Surcharge</p>
              <span>{formatAmount(surcharge)}</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-4">
            <p>Total</p>
            <span>{formatAmount(total)}</span>
          </div>
        </div>
      </div>
      <ContinueButton onClick={handleContinue} text="Continue" />
    </div>
  );
};

export default MessageForm;
