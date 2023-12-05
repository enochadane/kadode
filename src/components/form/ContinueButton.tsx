"use client";

import React from "react";

interface ContinueButtonProps {
  onClick: () => void;
  text: string;
}

const ContinueButton: React.FC<ContinueButtonProps> = ({ onClick, text }) => {
  return (
    <button
      className="w-full bg-blue-800 text-white py-2 px-4 mt-4 rounded-full"
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default ContinueButton;
