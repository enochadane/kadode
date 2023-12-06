"use client";

import { useState } from "react";
import Image from "next/image";
import Gift from "@/app/gift/page";
import Navigation from "@/components/Navigation";
import { FormProvider } from "@/context/FormContext";

export default function Home() {
  const [activePage, setActivePage] = useState(0);

  const handleFormSubmit = () => {
    setActivePage((prevPage) => prevPage + 1);
  };

  const changePage = (pageNumber: number) => {
    setActivePage(pageNumber);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-8 md:p-24">
      <FormProvider>
        <Image src="/images/logo.png" alt="logo" width={80} height={80} />
        <Navigation activePage={activePage} onPageChange={changePage} />
        <Gift params={{ activePage, onFormSubmit: handleFormSubmit }} />
      </FormProvider>
    </main>
  );
}
