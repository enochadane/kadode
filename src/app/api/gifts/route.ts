import { NextResponse } from "next/server";

import { insertGiftSchema } from "@/db/models/gifts";
import GiftRepository from "@/repositories/gift";

export async function POST(request: Request) {
  const gift = await request.json();

  insertGiftSchema.parse(gift);
  await GiftRepository.create(gift);

  return NextResponse.json({ message: "Gift created successfully." });
}
