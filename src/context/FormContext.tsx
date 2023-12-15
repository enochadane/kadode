import { FormContextProps } from "@/types/form";
import React, { createContext, useContext, useState } from "react";

const FormContext = createContext<FormContextProps>({
  receiverInfo: [
    {
      name: "",
      email: "",
      occasion: "",
    },
  ],
  budget: "",
  total: "",
  personalMessage: "",
  setReceiverInfo: () => {},
  setBudget: () => {},
  setTotal: () => {},
  setPersonalMessage: () => {},
});

export const FormProvider = ({ children }: { children: any }) => {
  const [receiverInfo, setReceiverInfo] = useState([
    {
      name: "",
      email: "",
      occasion: "",
    },
  ]);
  const [budget, setBudget] = useState("");
  const [total, setTotal] = useState("");
  const [personalMessage, setPersonalMessage] = useState("");

  return (
    <FormContext.Provider
      value={{
        receiverInfo,
        budget,
        total,
        personalMessage,
        setReceiverInfo,
        setBudget,
        setTotal,
        setPersonalMessage,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
};
