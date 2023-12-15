"use client";

import React from "react";

import BudgetForm from "@/components/form/BudgetForm";
import MessageForm from "@/components/form/MessageForm";
import { GiftPageProps } from "@/types/form";

import PaymentForm from "@/components/form/stripe/PaymentForm";
import GiftForm from "@/components/form/GiftForm";

const Gift: React.FC<GiftPageProps> = ({
  params: { activePage, onFormSubmit },
}) => {
  return (
    <div className="w-full md:max-w-md mx-auto mt-8">
      {activePage === 0 && <GiftForm onSubmit={onFormSubmit} />}
      {activePage === 1 && <BudgetForm onSubmit={onFormSubmit} />}
      {activePage === 2 && <MessageForm onSubmit={onFormSubmit} />}
      {activePage === 3 && <PaymentForm onSubmit={onFormSubmit} />}
    </div>
  );
};

export default Gift;
