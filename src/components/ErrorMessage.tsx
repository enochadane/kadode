import React from "react";

type Props = {};

const ErrorMessage = ({ errorMessage }: { errorMessage: string }) => {
  return (
    <div className="bg-red-500 text-white p-2 mt-5 mb-4 rounded-md">
      {errorMessage}
    </div>
  );
};

export default ErrorMessage;
