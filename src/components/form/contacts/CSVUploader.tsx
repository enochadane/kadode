"use client";

import React from "react";

interface CsvUploadProps {
  onUpload: Function;
}

const CsvUpload = ({ onUpload }: CsvUploadProps) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files ? e.target.files[0] : null;
    onUpload(selectedFile);
  };

  return (
    <div className="flex flex-col items-center mt-8">
      <label htmlFor="csv-upload" className="cursor-pointer">
        <div className="flex items-center bg-blue-500 text-white py-2 px-4 rounded-full shadow-md hover:bg-blue-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          <span>Select CSV File</span>
        </div>
      </label>
      <input
        id="csv-upload"
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleFileUpload}
      />
    </div>
  );
};

export default CsvUpload;
