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
    const otp = String(body.otp ?? "").trim();
    const isOtpLogin = body.isOtpLogin === true || Boolean(otp);

    if (!identifier) {
      return NextResponse.json(
        { error: "Please enter your Email or 10-digit Mobile Number." },
        { status: 400 }
      );
    }

    // Clean phone number (extract last 10 digits if it contains digits)
    const digitsOnly = identifier.replace(/\D/g, "");
    const cleanPhone = digitsOnly.length >= 10 ? digitsOnly.slice(-10) : "";

    // 1. Phone OTP Login Flow
    if (isOtpLogin) {
      if (!cleanPhone || cleanPhone.length !== 10) {
        return NextResponse.json(
          { error: "Please enter a valid 10-digit Indian mobile number for OTP login." },
          { status: 400 }
        );
      }

      // Allow demo OTP "123456" or any 6-digit code for testing
      if (!otp || (otp !== "123456" && otp.length !== 6)) {
        return NextResponse.json(
          { error: "Invalid OTP. For instant login / demo, enter OTP: 123456" },
          { status: 400 }
        );
      }

      // Check if user exists with this phone or email
      let user = await prisma.user.findFirst({
        where: {
          OR: [
            { phone: cleanPhone },
            { phone: `+91${cleanPhone}` },
            { email: `${cleanPhone}@travago.in` },
          ],
        },
        include: {
          creatorProfile: { select: { id: true, slug: true } },
          businessProfile: { select: { id: true } },
        },
      });

      // If user doesn't exist yet, auto-register as traveller
      if (!user) {
        user = await prisma.user.create({
          data: {
            name: `Traveller ${cleanPhone.slice(-4)}`,
            email: `${cleanPhone}@travago.in`,
            phone: cleanPhone,
            role: "traveller",
            profilePhoto: "/images/avatar-default.svg",
          },
          include: {
            creatorProfile: { select: { id: true, slug: true } },
            businessProfile: { select: { id: true } },
          },
        });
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
    }

    // 2. Password Login Flow (supports Email OR Mobile Number)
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
