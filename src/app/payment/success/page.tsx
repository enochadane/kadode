import Link from "next/link";

const SuccessPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-200">
      <h1 className="text-4xl font-bold text-green-800 mb-4">
        Payment Successful
      </h1>
      <p className="text-lg text-green-700 mb-6">
        Your payment was successful. Thank you!
      </p>
      <Link
        href="/"
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Go back to home
      </Link>
    </div>
  );
};

export default SuccessPage;
