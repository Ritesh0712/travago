import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Manual payment gateway is disabled. Please complete your booking using Razorpay Checkout.",
    },
    { status: 410 }
  );
}
