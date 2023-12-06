"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import SignInPage from "@/app/signin/page";

export default function Home() {
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    if (!session) {
      router.push("/signin");
    }
  }, [router, session]);

  return !session ? <SignInPage /> : <SuccessPage />;
}

const SuccessPage = () => {
  const [giftData, setGiftData] = useState({});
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
