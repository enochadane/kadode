import React from "react";

interface ErrorMessageProps {
  errorMessage: string;
}

const ErrorMessage = ({ errorMessage }: ErrorMessageProps) => {
  return (
    <div className="max-w-md w-full text-red-500 text-center p-2 mt-5 mb-4 rounded-sm">
      {errorMessage}
    </div>
  );
};

export default ErrorMessage;
