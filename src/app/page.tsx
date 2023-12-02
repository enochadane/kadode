"use client";

import Image from "next/image";
import Gift from "./gift/page";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-24">
      <Image src="/images/logo.png" alt="logo" width={80} height={80} />
      <Gift />
    </main>
  );
}
