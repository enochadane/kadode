"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import ErrorMessage from "@/components/ErrorMessage";
import Loading from "@/app/loading";

const SuccessPage = () => {
  const [giftData, setGiftData] = useState({
    receiverName: "",
    receiverEmail: "",
    occasion: "",
    amount: "",
    message: "",
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { data: session } = useSession();
  const { user } = session ?? {};

  const createGift = useCallback(
    async (giverUserUUID: string) => {
      try {
        const response = await fetch("/api/gifts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            giverUserUUID,
            ...giftData,
            senderName: user?.name || user?.email,
          }),
        });

        if (response.ok) {
          setIsLoading(false);
        }

        const data = await response.json();
        console.log(data, "create gift data.");
      } catch (error: any) {
        console.log("Error creating gift:", error);
        setIsLoading(false);
        setErrorMessage(error.message)
        throw new Error("Error sending gift.");
      }
    },
    [giftData, user?.email, user?.name]
  );

  useEffect(() => {
    const storedData = window.localStorage.getItem("giftData");
    if (storedData) {
      setGiftData(JSON.parse(storedData));
    }
    const fetchUserInfo = async () => {
      try {
        const response = await fetch(`/api/users?email=${user?.email}`);
        const userData = await response.json();
        const { user: fetchedUser } = userData;

        await createGift(fetchedUser.uuid);
      } catch (error: any) {
        console.log("Error fetching user data:", error);
        setIsLoading(false);
        setErrorMessage(error.message as string);
        throw new Error("Error fetching user data.");
      }
    };

    if (user?.email && window.localStorage.getItem("giftData")) {
      fetchUserInfo();
      window.localStorage.clear();
    }
  }, [createGift, giftData, user?.email]);

  if (errorMessage) {
    throw new Error(errorMessage);
  }

  return !isLoading ? (
    <div className="flex flex-col items-center justify-around px-4 h-screen font-sans bg-white">
      {errorMessage && <ErrorMessage errorMessage={errorMessage} />}

      <div className="flex items-end">
        <Image
          src="/images/logo_with_text.png"
          alt="logo"
          width={150}
          height={150}
        />
      </div>
      <div className="space-y-5">
        <div className="relative">
          <Image src="/images/gift.png" alt="logo" width={200} height={200} />
          <div className="absolute right-12 bottom-2 flex items-end">
            <div className="flex-grow h-[68px] w-[68px] bg-gradient-to-t from-white to-white rounded-full"></div>
          </div>
          <div className="flex items-center justify-center w-[52px] h-[52px] bg-green-600 rounded-full absolute right-14 bottom-4">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
          </div>
        </div>
        <div className="text-gray-800 font-bold text-2xl">
          <p>Your gift to {giftData.receiverName}</p>
          <p className="">has been sent!</p>
        </div>
        <p>Receiver {giftData.receiverEmail}</p>
      </div>
      <Link
        href="/"
        className="w-9/12 md:w-3/12 text-center px-4 bg-primary text-white text-lg py-2 rounded-full"
      >
        Send another Gift
      </Link>
    </div>
  ) : (
    <Loading />
  );
};

export default SuccessPage;
