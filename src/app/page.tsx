"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Gift from "@/app/gift/page";
import Navigation from "@/components/Navigation";
import { FormProvider } from "@/context/FormContext";
import { useSession } from "next-auth/react";
import SignInPage from "./signin/page";

export default function Home() {
  const { data: session } = useSession();

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (session?.user?.email) {
          const response = await fetch(
            `/api/users?email=${session.user.email}`
          );
          const userData = await response.json();
          const { user } = userData;

          localStorage.setItem("loggedInUser", JSON.stringify(user));
        }
      } catch (error: any) {
        console.log(error.message);
        throw new Error(error.message);
      }
    };

    fetchData();
  }, [session?.user?.email]);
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
    <main className="flex min-h-screen flex-col justify-start w-full py-8 px-4 border md:p-24 font-sans bg-white">
      <FormProvider>
        <div className="flex items-center justify-center mb-2">
          <Image
            src="/images/logo_with_text.png"
            alt="logo"
            width={150}
            height={150}
          />
        </div>
        <div className="flex justify-center">
          <Navigation activePage={activePage} onPageChange={changePage} />
        </div>
        <Gift params={{ activePage, onFormSubmit: handleFormSubmit }} />
      </FormProvider>
    </main>
  );
}
