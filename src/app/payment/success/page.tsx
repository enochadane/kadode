"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";

const SuccessPage = () => {
  const [giftData, setGiftData] = useState({
    receiverName: "",
    receiverEmail: "",
    occasion: "",
    amount: "",
    message: "",
  });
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

        const data = await response.json();
        console.log(data, "create gift data.");
      } catch (error) {
        console.log("Error creating gift:", error);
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

        createGift(fetchedUser.uuid);
      } catch (error) {
        console.log("Error fetching user data:", error);
      }
    };

    if (user?.email && window.localStorage.getItem("giftData")) {
      fetchUserInfo();
      window.localStorage.clear();
    }
  }, [createGift, giftData, user?.email]);

  return (
    <div className="flex flex-col items-center justify-around h-screen">
      <div className="flex items-end">
        <Image src="/images/logo.png" alt="logo" width={80} height={80} />
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Kadode</h1>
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
        className="bg-blue-800 text-white font-semibold py-2 px-8 rounded-full"
      >
        Send another Gift
      </Link>
    </div>
  );
};

export default SuccessPage;
