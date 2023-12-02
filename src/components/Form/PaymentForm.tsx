import React, { useEffect, useState } from "react";

import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import axios from "axios";

import { useFormContext } from "@/context/FormContext";
import ContinueButton from "@/components/Form/ContinueButton";

interface PaymentFormProps {
  onSubmit: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ onSubmit }) => {
  const { budget } = useFormContext();
  const [amount, setAmount] = useState(budget);
  const [priceId, setPriceId] = useState("");

  useEffect(() => {
    const createPrice = async () => {
      const response = await fetch("/api/create-price", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount }),
      });

      const data = await response.json();
      setPriceId(data.priceId);
    };

    createPrice();
  }, [amount]);

  const handleContinue = async () => {
    const { data } = await axios.post(
      "/api/payment",
      {
        priceId,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    console.log(data, 'create payment data')
    window.location.assign(data);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Payment Method</h1>
      {/* <CardElement /> */}
      <ContinueButton onClick={handleContinue} text="Pay now" />
    </div>
  );
};

export default PaymentForm;
