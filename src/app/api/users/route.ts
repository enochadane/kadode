import { NextResponse } from "next/server";

import { insertUserSchema } from "@/db/models/users";
import UserRepository from "@/repositories/user";
import { User } from "@/types/user";

export async function POST(request: Request) {
  const user = await request.json();

  insertUserSchema.parse(user);
  await UserRepository.create(user as User);

  return NextResponse.json({ message: "User created successfully." });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email");
  const user = await UserRepository.getByEmail(email as string);

  return NextResponse.json({ user });
}
