"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { v4 as uuidv4 } from "uuid";
import aws4 from "aws4";
import CryptoJS from "crypto-js";

import ErrorMessage from "@/components/ErrorMessage";
import Loading from "@/app/loading";
import { fetchUserByEmail } from "@/utils/fetchUserByEmail";
import { transformGiftData } from "@/utils/transformData";
import { formattedCurrentTime } from "@/utils/formatDateTime";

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
      claimCode: "",
    },
  ]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUserFetched, setIsUserFetched] = useState(false);
  const [giftCards, setGiftCards] = useState([
    {
      giverUserUUID: "",
      receiverName: "",
      receiverEmail: "",
      occasion: "",
      amount: "",
      message: "",
      senderName: "",
      claimCode: "",
    },
  ]);
  const [giftCardsCreated, setGiftCardsCreated] = useState(false);

  const { data: session } = useSession();
  const { user } = session ?? {};

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const fetchedUser = await fetchUserByEmail(user?.email as string);

        const storedData = window.localStorage.getItem("giftData");
        if (storedData && fetchedUser) {
          const parsedData = JSON.parse(storedData);

          const transformedGiftData = transformGiftData(
            user?.name,
            fetchedUser,
            parsedData
          );

          setIsUserFetched(true);
          setGiftData(transformedGiftData);
        }
      } catch (error: any) {
        console.log("Error fetching user data:", error);
        setIsLoading(false);
        setErrorMessage(error.message as string);
        throw new Error("Error fetching user data.");
      }
    };

    fetchUserInfo();
  }, [user?.email]);

  useEffect(() => {
    const createGiftCards = async () => {
      try {
        const giftCards = await Promise.all(
          giftData.map(async (gift) => {
            const createGiftCardData = {
              creationRequestId: `Wo68c${uuidv4().substring(0, 20)}`,
              partnerId: "Wo68c",
              value: {
                currencyCode: "CAD",
                amount: 1,
              },
            };

            const payloadHash = CryptoJS.SHA256(
              JSON.stringify(createGiftCardData)
            ).toString(CryptoJS.enc.Hex);

            const signRes = aws4.sign(
              {
                service: "AGCODService",
                region: "us-east-1",
                host: "agcod-v2-gamma.amazon.com",
                path: "/CreateGiftCard",
                method: "POST",
                headers: {
                  Accept: "application/json",
                  "Content-Type": "application/json",
                  Host: "agcod-v2-gamma.amazon.com",
                  "X-Amz-Date": formattedCurrentTime(),
                  "X-Amz-Target":
                    "com.amazonaws.agcod.AGCODService.CreateGiftCard",
                  "x-amz-content-sha256": payloadHash,
                },
                body: JSON.stringify(createGiftCardData),
              },
              {
                accessKeyId: "AGCOD_ID_2_PLACEHOLDER",
                secretAccessKey: "AGCOD_SECRET_2_PLACEHOLDER",
              }
            );

            const giftCardResponse = await fetch(
              "https://agcod-v2-gamma.amazon.com/CreateGiftCard",
              {
                method: "POST",
                headers: {
                  Authorization: signRes.headers?.Authorization as string,
                  Accept: "application/json",
                  "Content-Type": "application/json",
                  Host: "agcod-v2-gamma.amazon.com",
                  "X-Amz-Date": formattedCurrentTime(),
                  "X-Amz-Target":
                    "com.amazonaws.agcod.AGCODService.CreateGiftCard",
                  "x-amz-content-sha256": payloadHash,
                },
                body: JSON.stringify(createGiftCardData),
              }
            );

            if (!giftCardResponse.ok) {
              throw new Error("Error creating gift card");
            }

            const giftCardData = await giftCardResponse.json();

            console.log(giftCardResponse, giftCardData, "gift card response");
            return { ...gift, claimCode: giftCardData.gcClaimCode };
          })
        );
        setGiftCardsCreated(true);
        setGiftCards(giftCards);
      } catch (error: any) {
        console.log("Error creating gift:", error);
        setIsLoading(false);
        setErrorMessage(error.message);
        throw new Error("Error sending gift.");
      }
    };
    if (isUserFetched) {
      createGiftCards();
    }
  }, [isUserFetched]);

  useEffect(() => {
    const createGift = async () => {
      try {
        const response = await fetch("/api/gifts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(giftCards),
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
    };

    if (isUserFetched && giftCardsCreated) {
      createGift();
    }
  }, [isUserFetched, giftCardsCreated]);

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
            Your gift to{" "}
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
