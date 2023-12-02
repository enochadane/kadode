// pages/index.tsx
import React, { useState } from "react";
import GiftForm from "@/components/GiftForm";
import BudgetForm from "@/components/BudgetForm";
import MessageForm from "@/components/MessageForm";
import PaymentForm from "@/components/PaymentForm";
import Navigation from "@/components/Navigation";

const Gift: React.FC = () => {
  const [activePage, setActivePage] = useState(0);

  const handleFormSubmit = () => {
    setActivePage((prevPage) => prevPage + 1);
  };

  const changePage = (pageNumber: number) => {
    setActivePage(pageNumber);
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      <Navigation activePage={activePage} onPageChange={changePage} />
      {activePage === 0 && <GiftForm onSubmit={handleFormSubmit} />}
      {activePage === 1 && <BudgetForm onSubmit={handleFormSubmit} />}
      {activePage === 2 && <MessageForm onSubmit={handleFormSubmit} />}
      {activePage === 3 && <PaymentForm onSubmit={handleFormSubmit} />}
    </div>
  );
};

export default Gift;
