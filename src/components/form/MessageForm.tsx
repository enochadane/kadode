"use client";

import React, { useEffect, useState } from "react";
import ContinueButton from "@/components/form/ContinueButton";
import Image from "next/image";
import { useFormContext } from "@/context/FormContext";
import ErrorMessage from "../ErrorMessage";

interface MessageFormProps {
  onSubmit: () => void;
}

const MessageForm: React.FC<MessageFormProps> = ({ onSubmit }) => {
  const { budget, receiverInfo, personalMessage } = useFormContext();
  const [amount, setAmount] = useState(budget);
  const [priceId, setPriceId] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { setPersonalMessage } = useFormContext();

  const formatAmount = (value: number) =>
    value.toLocaleString("en-US", { style: "currency", currency: "USD" });

  const taxRate = 0.1;
  const surchargeRate = 0.2;
  const subtotal = amount;
  const tax = parseInt(subtotal, 10) * taxRate;
  const surcharge = parseInt(subtotal, 10) * surchargeRate;
  const total = parseInt(subtotal, 10) + tax + surcharge;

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

      <label className="block mb-2">
        Message to the recepient
        <textarea
          className="border border-gray-300 p-2 w-full"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
          }}
          rows={4}
        ></textarea>
      </label>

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
              <p>Tax</p>
              <span>{formatAmount(tax)}</span>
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
