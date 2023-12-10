"use client";

import React from "react";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import BudgetForm from "@/components/form/BudgetForm";
import MessageForm from "@/components/form/MessageForm";
import { GiftPageProps } from "@/types/form";

import dynamic from "next/dynamic";

const GiftForm = dynamic(
  () => {
    return import("@/components/form/GiftForm");
  },
  { ssr: false }
);

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

const Gift: React.FC<GiftPageProps> = ({
  params: { activePage, onFormSubmit },
}) => {
  return (
    <div className="w-full md:max-w-md mx-auto mt-8">
      {activePage === 0 && <GiftForm onSubmit={onFormSubmit} />}
      {activePage === 1 && <BudgetForm onSubmit={onFormSubmit} />}
      {activePage === 2 && (
        <Elements stripe={stripePromise}>
          <MessageForm onSubmit={onFormSubmit} />
        </Elements>
      )}
    </div>
  );
};

export default Gift;
