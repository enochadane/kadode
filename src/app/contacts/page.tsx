"use client";

import React, { useState } from "react";
import CSVUploader from "@/components/form/contacts/CSVUploader";
import Papa from "papaparse";
import { useSession } from "next-auth/react";
import { fetchUserByEmail } from "@/utils/fetchUserByEmail";
import Loading from "@/app/loading";
import Link from "next/link";

const ImportContacts: React.FC = () => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [parsedCSV, setParsedCSV] = useState({
    meta: {},
    data: [] as any,
    errors: [] as unknown,
  });
  const [columnMapping, setColumnMapping] = useState<{
    firstName: string;
    lastName: string;
    email: string;
  }>({
    firstName: "First Name",
    lastName: "Last Name",
    email: "Email",
  });
  const [csvColumns, setCsvColumns] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);

  const { data: session } = useSession();
  const { user } = session ?? {};

  const handleCSVUpload = async (file: File) => {
    if (file) {
      setFile(file);
    }

    setIsLoading(true);

    Papa.parse(file, {
      complete: async (result) => {
        setParsedCSV(result);
        const columns = result.meta.fields || [];
        setCsvColumns(columns);

        setIsLoading(false);
      },
      header: true,
    });
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    const transformedData = parsedCSV?.data.map((row: any) => ({
      firstName: row[columnMapping.firstName],
      lastName: row[columnMapping.lastName],
      email: row[columnMapping.email],
    }));

    const fetchedUser = await fetchUserByEmail(user?.email as string);

    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contacts: transformedData,
          userUUID: fetchedUser.uuid,
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        setErrorMessage("Error uploading contacts.");
      }
    } catch (error: any) {
      console.log("Error creating contacts:", error);
      setErrorMessage(error.message);
    }

    setIsLoading(false);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Import Contacts</h1>

      {isLoading && <Loading />}

      {!isLoading && !isSuccess && (
        <>
          <CSVUploader onUpload={handleCSVUpload} />
          {file && (
            <>
              <div className="mt-4 space-y-4">
                <label className="text-xl">Column Mapping</label>
                <div className="flex flex-col space-y-4">
                  {Object.entries(columnMapping).map(([key, value]) => (
                    <div key={key} className="flex justify-between space-x-4">
                      <p>{key}:</p>
                      <select
                        value={value}
                        onChange={(e) => {
                          setColumnMapping({
                            ...columnMapping,
                            [key]: e.target.value,
                          });
                        }}
                        className="outline-none w-48 md:w-60 py-1"
                      >
                        {csvColumns.map((column) => (
                          <option key={column} value={column} className="">
                            {column}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="bg-primary text-white text-lg py-2 px-8 mt-8 rounded-full"
              >
                Upload CSV
              </button>
            </>
          )}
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
