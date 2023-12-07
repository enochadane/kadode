import { NextResponse } from "next/server";
import { stripe } from "@/utils/stripe";

export async function POST(request: Request) {
  const data = await request.json();
  const { total: amount } = data;

  try {
    const price = await stripe.prices.create({
      product_data: {
        name: "Gift Card",
      },
      unit_amount: amount * 100,
      currency: "usd",
      tax_behavior: "exclusive",
    });

    return NextResponse.json({ priceId: price.id });
  } catch (error) {
    console.error(error);
    return new NextResponse(JSON.stringify({ error: "Error creating price" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
