import React from "react";
import ContinueButton from "@/components/ContinueButton";
import Image from "next/image";

interface MessageFormProps {
  onSubmit: () => void;
}

const MessageForm: React.FC<MessageFormProps> = ({ onSubmit }) => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Personal Message</h2>

      <label className="block mb-2">
        Message to the recipient
        <textarea
          className="border border-gray-300 p-2 w-full"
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
                src="https://complego.com"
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
      <ContinueButton onClick={onSubmit} text="Continue to payment" />
    </div>
  );
};

export default MessageForm;
