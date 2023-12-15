"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import ErrorMessage from "@/components/ErrorMessage";
import Loading from "@/app/loading";
import { fetchUserByEmail } from "@/utils/fetchUserByEmail";
import { useFormContext } from "@/context/FormContext";

const SuccessPage = () => {
  const [giftData, setGiftData] = useState([
    {
      giverUserUUID: "",
      receiverName: "",
      receiverEmail: "",
      occasion: "",
      amount: "",
      message: "",
      senderName: "",
    },
  ]);
  const { receiverInfo, budget, personalMessage } = useFormContext();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  console.log(receiverInfo, budget, personalMessage, "data from context");

  const { data: session } = useSession();
  const { user } = session ?? {};

  const createGift = useCallback(async () => {
    try {
      const response = await fetch("/api/gifts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(giftData),
      });

      if (response.ok) {
        setIsLoading(false);
      }

      const data = await response.json();
      console.log(data, "create gift data.");
    } catch (error: any) {
      console.log("Error creating gift:", error);
      setIsLoading(false);
      setErrorMessage(error.message);
      throw new Error("Error sending gift.");
    }
  }, [giftData]);

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const fetchedUser = await fetchUserByEmail(user?.email as string);
        
        const storedData = window.localStorage.getItem("giftData");

        console.log(storedData, "data from localstorage");

        if (storedData) {
          const parsedData = JSON.parse(storedData);

          const transformedGiftData = parsedData.receiverInfo.map(
            (receiver: any) => ({
              giverUserUUID: fetchedUser.uuid,
              receiverName: receiver.name,
              receiverEmail: receiver.email,
              occasion: receiver.occasion,
              amount: parsedData.amount,
              message: parsedData.message,
              senderName: user?.name || user?.email,
            })
          );

          setGiftData(transformedGiftData);
        }
        // await createGift();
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
  }, [createGift, giftData, user?.email, user?.name]);

  if (errorMessage) {
    throw new Error(errorMessage);
  }

  return !isLoading ? (
    <div className="flex flex-col items-center justify-around px-4 h-screen font-sans bg-white border">
      {errorMessage && <ErrorMessage errorMessage={errorMessage} />}

      <div className="flex">
        <Image
          src="/images/logo_with_text.png"
          alt="logo"
          width={150}
          height={150}
        />
      </div>
      <div className="relative w-[180px]">
        <Image src="/images/gift.png" alt="logo" width={180} height={180} />
        <div className="absolute -right-1 bottom-2 flex items-end">
          <div className="flex-grow h-[68px] w-[68px] bg-gradient-to-t from-white to-white rounded-full"></div>
        </div>
        <div className="flex items-center justify-center w-[52px] h-[52px] bg-green-600 rounded-full absolute right-1 bottom-4">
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
      <div className="space-y-5 text-center">
        <div className="text-gray-800 font-bold text-2xl">
          <p>
            Your gift to
            {giftData.length > 1
              ? `${giftData.length} contacts`
              : giftData[0].receiverName}
          </p>
          <p className="">has been sent!</p>
        </div>
        <p>
          Receiver{" "}
          {giftData.length > 1
            ? `${giftData.length} contacts`
            : giftData[0].receiverEmail}
        </p>
      </div>
      <div className="w-9/12 md:w-3/12 text-center px-4 bg-primary text-white text-lg py-2 rounded-full">
        <Link href="/" className="">
          Send another Gift
        </Link>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default SuccessPage;
