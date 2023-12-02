/* eslint-disable react/no-unescaped-entities */
import React from "react";
import ContinueButton from "@/components/ContinueButton";

interface BudgetFormProps {
  onSubmit: () => void;
}

const BudgetForm: React.FC<BudgetFormProps> = ({ onSubmit }) => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">What's your budget?</h2>

      <div className="grid grid-cols-2 gap-4">
        <button className="border border-gray-300 p-4 text-center font-bold text-2xl text-gray-800 rounded-md">
          $5
        </button>
        <button className="border border-gray-300 p-4 text-center font-bold text-2xl text-gray-800 rounded-md">
          $10
        </button>
        <button className="border border-gray-300 p-4 text-center font-bold text-2xl text-gray-800 rounded-md">
          $25
        </button>
        <button className="border border-gray-300 p-4 text-center font-bold text-2xl text-gray-800 rounded-md">
          $50
        </button>
      </div>
      <div>
        <button className="w-full mt-4 border border-gray-300 p-4 text-center font-bold text-2xl text-gray-800 rounded-md">
          Custom
        </button>
      </div>

      <ContinueButton onClick={onSubmit} text="Continue" />
    </div>
  );
};

export default BudgetForm;
