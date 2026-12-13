import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const CONTACT_LOG_ID = "contact_inquiries";

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  createdAt: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const rawPhone = String(body.phone ?? "").trim();
    const topic = String(body.topic ?? "General Inquiry").trim();
    const message = String(body.message ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const phoneDigits = rawPhone.replace(/\D/g, "");
    if (rawPhone && phoneDigits.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    if (message.length < 15) {
      return NextResponse.json(
        { error: "Please provide at least 15 characters in your message." },
        { status: 400 }
      );
    }

    const referenceId = `TRV-INQ-${crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    const inquiry: StoredInquiry = {
      id: referenceId,
      name: name.slice(0, 120),
      email: email.slice(0, 160),
      phone: phoneDigits ? phoneDigits.slice(-10) : "",
      topic: topic.slice(0, 80),
      message: message.slice(0, 2000),
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = await prisma.platformSetting.findUnique({
        where: { id: CONTACT_LOG_ID },
      });
      const currentList: StoredInquiry[] = existing?.data
        ? JSON.parse(existing.data)
        : [];
      const nextList = [inquiry, ...(Array.isArray(currentList) ? currentList : [])].slice(
        0,
        100
      );

      await prisma.platformSetting.upsert({
        where: { id: CONTACT_LOG_ID },
        update: { data: JSON.stringify(nextList) },
        create: { id: CONTACT_LOG_ID, data: JSON.stringify(nextList) },
      });
    } catch (dbErr) {
      console.error("Contact inquiry store warning:", dbErr);
    }

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message: "Thank you! Your inquiry has been recorded by Travago Support.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Unable to submit your message right now. Please email support@travago.in." },
      { status: 500 }
    );
  }
}
