"use client";

import React, { useState } from "react";
import CSVUploader from "@/components/form/CSVUploader";
import Papa from "papaparse";
import { useSession } from "next-auth/react";
import { fetchUserByEmail } from "@/utils/fetchUserByEmail";
import Loading from "@/app/loading";
import Link from "next/link";

const ImportContacts: React.FC = () => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { data: session } = useSession();
  const { user } = session ?? {};

  const handleCSVUpload = async (file: File) => {
    setIsLoading(true);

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
            setIsSuccess(true);
            setIsLoading(false);
          } else {
            setIsLoading(false);
            setErrorMessage("Error uploading contacts.");
          }
        } catch (error: any) {
          console.log("Error creating contacts:", error);
          setIsLoading(false);
          setErrorMessage(error.message);
        }
      },
      header: true,
    });
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Import Contacts</h1>

      {isLoading && <Loading />}

      {!isLoading && !isSuccess && (
        <>
          <CSVUploader onUpload={handleCSVUpload} />
          {errorMessage && <p className="text-red-500 mt-4">{errorMessage}</p>}
        </>
      )}

      {isSuccess && (
        <div className="">
          <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4 mb-10">
            <p className="font-bold">Upload successful!</p>
            <p>Your contacts have been imported.</p>
          </div>

          <Link
            href={"/"}
            className="bg-primary text-white text-lg py-2 px-8 rounded-full"
          >
            Send a Gift
          </Link>
        </div>
      )}
    </div>
  );
};

export default ImportContacts;
