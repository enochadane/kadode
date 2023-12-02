import React from "react";
import ContinueButton from "@/components/Form/ContinueButton";

interface PaymentFormProps {
  onSubmit: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ onSubmit }) => {
  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Payment Method</h1>

      <ContinueButton onClick={onSubmit} text="Pay now" />
    </div>
  );
};

export default PaymentForm;
