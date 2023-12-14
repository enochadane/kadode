"use client";

import React, { useState } from "react";

interface CsvUploadProps {
  onUpload: Function;
}

const CsvUpload = ({ onUpload }: CsvUploadProps) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    onUpload(file);
  };

  return (
    <div>
      <input type="file" accept=".csv" onChange={handleFileUpload} />
    </div>
  );
};

export default CsvUpload;
