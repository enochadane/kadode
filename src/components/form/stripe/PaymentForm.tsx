"use client";

import React, { useEffect, useState } from "react";

import { useFormContext } from "@/context/FormContext";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "@/components/form/stripe/CheckoutForm";
import Loading from "@/app/loading";

interface PaymentFormProps {
  onSubmit: Function;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ onSubmit }) => {
  const { budget, personalMessage, receiverInfo } = useFormContext();
  const [amount, setAmount] = useState(budget);
  const [clientSecret, setClientSecret] = useState("");

  const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
  );

  console.log(
    budget,
    personalMessage,
    receiverInfo,
    "data from payment form page"
  );

  useEffect(() => {
    const createPaymentIntent = async () => {
      try {
        const response = await fetch("/api/create-payment-intent", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ amount: 89 }),
        });
        const clientSecret = await response.json();
        setClientSecret(clientSecret);
      } catch (error) {
        console.log(error);
      }
    };

    createPaymentIntent();
  }, [amount]);

  return (
    <div className="p-4">
      {clientSecret ? (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm />
        </Elements>
      ) : (
        <Loading />
      )}
    </div>
  );
};

export default PaymentForm;
