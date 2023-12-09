"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

import ContinueButton from "@/components/form/ContinueButton";
import { useFormContext } from "@/context/FormContext";
import ErrorMessage from "../ErrorMessage";

interface MessageFormProps {
  onSubmit: Function;
}

const MessageForm: React.FC<MessageFormProps> = ({ onSubmit }) => {
  const { budget, receiverInfo, setPersonalMessage } = useFormContext();
  const [amount, setAmount] = useState(budget);
  const [priceId, setPriceId] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formatAmount = (value: number) =>
    value.toLocaleString("en-US", { style: "currency", currency: "USD" });

  const surchargeRate = 0.2;
  const subtotal = amount;
  const surcharge = parseInt(subtotal, 10) * surchargeRate;
  const total = parseInt(subtotal, 10) + surcharge;

  useEffect(() => {
    const createPrice = async () => {
      const response = await fetch("/api/create-price", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ total }),
      });

      const data = await response.json();
      setPriceId(data.priceId);
    };

    createPrice();
  }, [total]);

  const handleContinue = async () => {
    if (!message) {
      setErrorMessage("Please add a message to proceed.");
      return;
    }

    setErrorMessage(null);

    setPersonalMessage(message);

    localStorage.setItem(
      "giftData",
      JSON.stringify({
        receiverName: receiverInfo.name,
        receiverEmail: receiverInfo.email,
        occasion: receiverInfo.occasion,
        amount,
        message,
      })
    );

    const response = await fetch("/api/payment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ priceId }),
    });
    const data = await response.json();
    window.location.assign(data);
  };

  return (
    <div className="p-4">
      {errorMessage && <ErrorMessage errorMessage={errorMessage} />}

      <h2 className="text-xl font-semibold mb-4">Personal Message</h2>

      <label className="block mb-2 space-y-2">
        <p>Message to the recipient</p>
      </label>
      <ReactQuill
        placeholder="Your message"
        onChange={(content) => setMessage(content)}
        style={{
          fontSize: '32px'
        }}
      />
      <hr className="my-4" />

      <div>
        Order Details
        <div className="border rounded-lg">
          <div className="flex items-center py-2 px-4">
            <div className="border p-2 rounded">
              <Image
                src="/images/logo.png"
                alt="image"
                width={20}
                height={20}
              />
            </div>
            <div className="ml-4">
              <p className="text-sm">Amazon Gift Card</p>
              <span className="text-sm">
                {formatAmount(parseInt(amount, 10))}
              </span>
            </div>
          </div>
          <div className="p-4 border-y">
            <div className="flex items-center justify-between">
              <p>Item subtotal</p>
              <span>{formatAmount(parseInt(subtotal))}</span>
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
      <ContinueButton onClick={handleContinue} text="Continue to payment" />
    </div>
  );
};

export default MessageForm;
