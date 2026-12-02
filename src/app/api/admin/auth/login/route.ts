import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  attachSessionCookie,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");
    const expectedKey = process.env.ADMIN_PORTAL_KEY?.trim() || "TRAVAGO-IND-2025";
    const portalKey = String(body.portalKey ?? "").trim();

    if (!email || !password || !portalKey) {
      return NextResponse.json(
        { error: "Admin email, password, and portal passkey are required." },
        { status: 400 }
      );
    }

    if (!safeCompare(portalKey, expectedKey)) {
      return NextResponse.json(
        { error: "Invalid administrator credentials or security passkey." },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user || !user.passwordHash || user.role !== "admin") {
      return NextResponse.json(
        { error: "Invalid administrator credentials or security passkey." },
        { status: 401 }
      );
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid administrator credentials or security passkey." },
        { status: 401 }
      );
    }

    const token = await signSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        profilePhoto: user.profilePhoto,
        role: user.role,
      },
    });
    attachSessionCookie(response, token);
    return response;
  } catch (error) {
    console.error("Admin portal login error:", error);
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}
