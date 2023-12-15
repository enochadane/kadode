"use client";

import React, { useState } from "react";
import CSVUploader from "@/components/form/CSVUploader";
import Papa from "papaparse";
import { useSession } from "next-auth/react";
import { fetchUserByEmail } from "@/utils/fetchUserByEmail";
import PaymentForm from "@/components/form/stripe/PaymentForm";

const ImportContacts: React.FC = () => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { data: session } = useSession();
  const { user } = session ?? {};

  const handleCSVUpload = (file: File) => {
    Papa.parse(file, {
      complete: async (result) => {
        const fetchedUser = await fetchUserByEmail(user?.email as string);

        try {
          const response = await fetch("/api/contacts", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              contacts: result.data,
              userUUID: fetchedUser.uuid,
            }),
          });

          if (response.ok) {
            setIsLoading(false);
          }
        } catch (error: any) {
          console.log("Error creating contacts:", error);
          setIsLoading(false);
          setErrorMessage(error.message);
          throw new Error("Error creating contacts.");
        }
      },
      header: true,
    });
  };

  if (errorMessage) {
    throw new Error(errorMessage);
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      {/* <h1 className="flex justify-start">Import Contacts</h1>
      <CSVUploader onUpload={handleCSVUpload} /> */}
      <PaymentForm onSubmit={() => {}} />
    </div>
  );
};

export default ImportContacts;
