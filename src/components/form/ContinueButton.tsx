"use client";

import React from "react";

interface ContinueButtonProps {
  onClick: () => void;
  text: string;
}

const ContinueButton: React.FC<ContinueButtonProps> = ({ onClick, text }) => {
  return (
    <button
      className="w-full bg-blue-800 text-white text-xl font-semibold py-3 px-4 mt-8 rounded-full"
      onClick={onClick}
      type="button"
    >
      {text}
    </button>
  );
};

export default ContinueButton;
