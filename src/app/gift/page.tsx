import React from "react";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import GiftForm from "@/components/Form/GiftForm";
import BudgetForm from "@/components/Form/BudgetForm";
import MessageForm from "@/components/Form/MessageForm";
import PaymentForm from "@/components/Form/PaymentForm";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

const Gift = ({
  activePage,
  handleFormSubmit,
}: {
  activePage: number;
  handleFormSubmit: () => void;
}) => {
  return (
    <div className="max-w-md mx-auto mt-8">
      {activePage === 0 && <GiftForm onSubmit={handleFormSubmit} />}
      {activePage === 1 && <BudgetForm onSubmit={handleFormSubmit} />}
      {activePage === 2 && <MessageForm onSubmit={handleFormSubmit} />}
      {activePage === 3 && (
        <Elements stripe={stripePromise}>
          <PaymentForm onSubmit={handleFormSubmit} />
        </Elements>
      )}
    </div>
  );
};

export default Gift;
