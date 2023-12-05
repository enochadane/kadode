import React from "react";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import GiftForm from "@/components/form/GiftForm";
import BudgetForm from "@/components/form/BudgetForm";
import MessageForm from "@/components/form/MessageForm";
import PaymentForm from "@/components/form/PaymentForm";

interface GiftPageProps {
  activePage: number;
  handleFormSubmit: Function;
}

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

export default function Gift({ activePage, handleFormSubmit }: GiftPageProps) {
  return (
    <div className="max-w-md mx-auto mt-8">
      {activePage === 0 && <GiftForm onSubmit={handleFormSubmit} />}
      {activePage === 1 && <BudgetForm onSubmit={handleFormSubmit} />}
      {activePage === 2 && (
        <Elements stripe={stripePromise}>
          <MessageForm onSubmit={handleFormSubmit} />
        </Elements>
      )}
      {/* {activePage === 3 && (
        <Elements stripe={stripePromise}>
          <PaymentForm onSubmit={handleFormSubmit} />
        </Elements>
      )} */}
    </div>
  );
}
