"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import CopyToClipboard from "react-copy-to-clipboard";
import { CopyIcon } from "lucide-react";
import Link from "next/link";

const ClaimPage = () => {
  const searchParams = useSearchParams();
  const claimCode = searchParams.get("claimCode");
  const [isCopied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {claimCode ? (
        <>
          <h1 className="text-4xl font-bold mb-4">Congratulations!</h1>
          <p className="text-xl font-sans mb-24 px-10">
            Please copy the code and go to Amazon gift claim page to redeem your
            gfit card.
          </p>
          <div className="relative flex bg-blue-200 py-2 px-20 rounded-lg text-center mb-8">
            <p className="text-blue-900 text-xl font-bold">{claimCode}</p>
            <CopyToClipboard text={claimCode as string} onCopy={handleCopy}>
              <button className="absolute bg-primary shadow-lg text-white px-1 py-1 rounded right-1 top-1">
                {isCopied ? "Copied!" : <CopyIcon size={16} />}
              </button>
            </CopyToClipboard>
          </div>
          <Link
            href="https://www.amazon.com/gc/redeem"
            target="_blank"
            className="bg-primary text-white text-lg py-2 px-12 rounded-lg"
          >
            Go to Amazon
          </Link>
        </>
      ) : (
        <div className="text-3xl text-red-500 font-bold">Ooops...</div>
      )}
    </div>
  );
};

export default ClaimPage;
