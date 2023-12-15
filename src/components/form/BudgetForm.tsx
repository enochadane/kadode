"use client";

/* eslint-disable react/no-unescaped-entities */
import React, { useState } from "react";
import ContinueButton from "@/components/form/ContinueButton";
import ErrorMessage from "@/components/ErrorMessage";
import { useFormContext } from "@/context/FormContext";

interface BudgetFormProps {
  onSubmit: Function;
}

const BudgetForm: React.FC<BudgetFormProps> = ({ onSubmit }) => {
  const [selectedBudget, setselectedBudget] = useState("");
  const [customBudget, setCustomBudget] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { setBudget, receiverInfo } = useFormContext();

  const handleContinue = () => {
    if (!selectedBudget && !customBudget) {
      setErrorMessage("Please select a budget to proceed.");
      return;
    }

    if (selectedBudget === "custom") {
      if (!customBudget) {
        setErrorMessage("Please enter a custom budget.");
        return;
      }

      const customBudgetAsNumber = parseFloat(customBudget);
      if (isNaN(customBudgetAsNumber) || customBudgetAsNumber <= 0) {
        setErrorMessage(
          "Please enter a valid positive number for the custom budget."
        );
        return;
      }
    }

    setErrorMessage(null);

    setBudget(
      selectedBudget === "custom"
        ? parseInt(customBudget, 10) * receiverInfo.length
        : parseInt(selectedBudget, 10) * receiverInfo.length
    );

    onSubmit();
  };

  return (
    <div className="flex flex-col justify-between p-4 min-h-[70vh]">
      {errorMessage && <ErrorMessage errorMessage={errorMessage} />}

      <div>
        <h2 className="text-2xl font-semibold mb-4">What's your budget?</h2>

        <div className="">
          <div className="grid grid-cols-2 gap-4">
            {["5", "10", "25", "50"].map((budgetOption) => (
              <button
                key={budgetOption}
                className={`border px-4 py-8 text-center font-bold text-3xl rounded-md ${
                  selectedBudget === budgetOption
                    ? "bg-blue-50 border-primary"
                    : "border-gray-300"
                }`}
                onClick={() => setselectedBudget(budgetOption)}
              >
                ${budgetOption}
              </button>
            ))}
          </div>

          {selectedBudget === "custom" ? (
            <div className="py-4">
              <label className="block mb-2 space-y-2">
                <p>Enter Custom Budget</p>
                <input
                  type="text"
                  defaultValue={customBudget}
                  placeholder="ex: 15"
                  onChange={(e) => {
                    setCustomBudget(e.target.value);
                  }}
                  className="border border-gray-300 block p-2 w-full rounded-lg"
                />
              </label>
            </div>
          ) : (
            <button
              className={`w-full mt-4 border border-gray-300 px-4 py-8 text-center font-bold text-2xl rounded-md ${
                selectedBudget === "custom" ? "bg-blue-50 border-primary" : ""
              }`}
              onClick={() => setselectedBudget("custom")}
            >
              Custom
            </button>
          )}
        </div>
      </div>

      <ContinueButton onClick={handleContinue} text="Continue" />
    </div>
  );
};

export default BudgetForm;
