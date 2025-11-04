import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/db";
import User from "../../../../models/User";

export async function POST(req) {
  await connectDB();

  const { email, password } = await req.json();

  const existing = await User.findOne({ email });
  if (existing) {
    return NextResponse.json(
      { message: "User already exists" },
      { status: 400 }
    );
  }

  const newUser = await User.create({ email, password });
  return NextResponse.json(
    { message: "User registered", user: newUser },
    { status: 201 }
  );
}
