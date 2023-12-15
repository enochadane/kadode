import { NextResponse } from "next/server";

import { insertGiftSchema } from "@/db/models/gifts";
import GiftRepository from "@/repositories/gift";
import { Gift } from "@/types/gift";

export async function POST(request: Request) {
  const gifts = await request.json();
  gifts.map((gift: Gift) => {
    insertGiftSchema.parse(gift);
  });
  await GiftRepository.create(gifts);

  return NextResponse.json({ message: "Gift created successfully." });
}
