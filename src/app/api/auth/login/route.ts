import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  attachSessionCookie,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const identifier = String(
      body.identifier || body.email || body.phone || ""
    ).trim();
    const password = String(body.password ?? "");

    if (!identifier) {
      return NextResponse.json(
        { error: "Please enter your Email or 10-digit Mobile Number." },
        { status: 400 }
      );
    }

    // Clean phone number (extract last 10 digits if it contains digits)
    const digitsOnly = identifier.replace(/\D/g, "");
    const cleanPhone = digitsOnly.length >= 10 ? digitsOnly.slice(-10) : "";

    // Password Login Flow (supports Email OR Mobile Number; OTP login disabled for production)
    if (!password) {
      return NextResponse.json(
        { error: "Password is required." },
        { status: 400 }
      );
    }

    const whereConditions: any[] = [{ email: identifier.toLowerCase() }];
    if (cleanPhone) {
      whereConditions.push({ phone: cleanPhone });
      whereConditions.push({ phone: `+91${cleanPhone}` });
    }

    const user = await prisma.user.findFirst({
      where: { OR: whereConditions },
      include: {
        creatorProfile: { select: { id: true, slug: true } },
        businessProfile: { select: { id: true } },
      },
    });

    if (!user || !user.passwordHash) {
      return NextResponse.json(
        { error: "Invalid credentials. Please check your email/mobile or password." },
        { status: 401 }
      );
    }

    // Enforce separate admin login portal — never allow admin login on public form
    if (user.role === "admin") {
      return NextResponse.json(
        { error: "Please use the dedicated internal administrator portal." },
        { status: 403 }
      );
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid credentials. Please check your password." },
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
        phone: user.phone,
        profilePhoto: user.profilePhoto,
        role: user.role,
        creatorProfileId: user.creatorProfile?.id ?? null,
        creatorSlug: user.creatorProfile?.slug ?? null,
        businessProfileId: user.businessProfile?.id ?? null,
      },
      redirectTo:
        user.role === "creator" || user.creatorProfile?.id
          ? "/creator/dashboard"
          : user.role === "business" || user.businessProfile?.id
          ? "/business/dashboard"
          : user.role === "planner"
          ? "/planner/dashboard"
          : "/marketplace/bookings",
    });
    attachSessionCookie(response, token);
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
