import React, { useState } from "react";
import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import ContinueButton from "@/components/form/ContinueButton";
import { useFormContext } from "@/context/FormContext";

interface CheckoutFormProps {}

const CheckoutForm = (props: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();

  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<null | string>(null);
  const { budget, personalMessage, receiverInfo } = useFormContext();

  window.localStorage.setItem(
    "giftData",
    JSON.stringify({
      receiverInfo,
      budget,
      personalMessage,
    })
  );

  const handleSubmit = async () => {
    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/payment/success`,
      },
    });

    if (error) {
      setErrorMessage(error.message as string);
    }

    setIsProcessing(false);
  };

  return (
    <div>
      <h1 className="text-2xl mb-4">Payment Method</h1>
      <PaymentElement />
      <ContinueButton
        onClick={handleSubmit}
        disabled={isProcessing}
        text={isProcessing ? "Processing..." : "Pay now"}
      />
    </div>
  );
};

export default CheckoutForm;
