// pages/index.tsx
import React, { useState } from "react";
import GiftForm from "@/components/Form/GiftForm";
import BudgetForm from "@/components/Form/BudgetForm";
import MessageForm from "@/components/Form/MessageForm";
import PaymentForm from "@/components/Form/PaymentForm";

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
      {activePage === 3 && <PaymentForm onSubmit={handleFormSubmit} />}
    </div>
  );
};

export default Gift;
