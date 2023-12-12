"use client";

import Link from "next/link";

export default function Error({ error }: { error: Error }) {
  return (
    <div className="flex min-h-screen justify-center items-center font-sans">
      <div className="">
        <h1 className="text-4xl font-bold text-red-500 mb-4">Whoops...</h1>
        <p className="text-gray-800 font-semibold mb-8">{error.message}</p>
        <Link
          href="/"
          className="w-9/12 md:w-3/12 text-center px-8 bg-primary text-white text-lg py-2 rounded-full"
        >
          Go back to home
        </Link>
      </div>
    </div>
  );
}
