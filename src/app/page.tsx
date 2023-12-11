"use client";

import { useState } from "react";
import Image from "next/image";
import Gift from "@/app/gift/page";
import Navigation from "@/components/Navigation";
import { FormProvider } from "@/context/FormContext";
import { useSession } from "next-auth/react";
import SignInPage from "./signin/page";

export default function Home() {
  const { data: session } = useSession();

  return !session ? <SignInPage /> : <HomePage />;
}

function HomePage() {
  const [activePage, setActivePage] = useState(0);

  const handleFormSubmit = () => {
    setActivePage((prevPage) => prevPage + 1);
  };

  const changePage = (pageNumber: number) => {
    setActivePage(pageNumber);
  };

  return (
    <main className="flex min-h-screen flex-col justify-start w-full p-8 md:p-24 font-sans bg-white border border-red-900">
      <FormProvider>
        <div className="flex items-center justify-center mb-2">
          <Image src="/images/logo.png" alt="logo" width={50} height={50} />
          <h1 className="text-3xl font-bold text-gray-800 ml-2">kadode</h1>
        </div>
        <div className="flex justify-center">
          <Navigation activePage={activePage} onPageChange={changePage} />
        </div>
        <Gift params={{ activePage, onFormSubmit: handleFormSubmit }} />
      </FormProvider>
    </main>
  );
}
