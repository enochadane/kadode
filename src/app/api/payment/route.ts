import { NextResponse, NextRequest } from "next/server";
import { stripe } from "@/utils/stripe";

export async function POST(request: Request) {
  let data = await request.json();
  let { priceId } = data;
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${process.env.ORIGIN}/payment/success`,
    cancel_url: `${process.env.ORIGIN}/payment/cancel`,
  });

  return NextResponse.json(session.url);
}
