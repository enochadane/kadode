import React, { useState } from "react";
import ContinueButton from "@/components/form/ContinueButton";
import Image from "next/image";
import { useFormContext } from "@/context/FormContext";
import ErrorMessage from "../ErrorMessage";

interface MessageFormProps {
  onSubmit: () => void;
}

const MessageForm: React.FC<MessageFormProps> = ({ onSubmit }) => {
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { setPersonalMessage } = useFormContext();

  const handleContinue = () => {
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
              <span className="text-sm">$10.00</span>
            </div>
          </div>
          <div className="p-4 border-y">
            <div className="flex items-center justify-between">
              <p>Item subtotal</p>
              <span>$8.95</span>
            </div>
            <div className="flex items-center justify-between">
              <p>Tax</p>
              <span>$1.00</span>
            </div>
            <div className="flex items-center justify-between">
              <p>Surcharge</p>
              <span>$2.00</span>
            </div>
          </div>
          <div className="flex items-center justify-between p-4">
            <p>Total</p>
            <span>$11.95</span>
          </div>
        </div>
      </div>
      <ContinueButton onClick={handleContinue} text="Continue to payment" />
    </div>
  );
};

export default MessageForm;
