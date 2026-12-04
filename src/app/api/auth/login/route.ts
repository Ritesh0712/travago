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
    const emailInput = String(body.email ?? "").trim().toLowerCase();
    const rawPhoneInput = String(body.phone ?? body.mobile ?? "").trim();
    const rawIdentifier = String(body.identifier ?? "").trim();
    const password = String(body.password ?? "");

    // Resolve mandatory 10-digit mobile number
    const phoneSource =
      rawPhoneInput || (!rawIdentifier.includes("@") ? rawIdentifier : "");
    const phoneDigits = phoneSource.replace(/\D/g, "");
    const cleanPhone = phoneDigits.length >= 10 ? phoneDigits.slice(-10) : "";

    if (!cleanPhone || cleanPhone.length !== 10) {
      return NextResponse.json(
        { error: "A valid 10-digit Mobile Number is mandatory to sign in." },
        { status: 400 }
      );
    }

    if (!password) {
      return NextResponse.json(
        { error: "Password is required." },
        { status: 400 }
      );
    }

    const emailCandidate =
      emailInput || (rawIdentifier.includes("@") ? rawIdentifier.toLowerCase() : "");

    let user: any = null;

    if (emailCandidate) {
      user = await prisma.user.findUnique({
        where: { email: emailCandidate },
        include: {
          creatorProfile: { select: { id: true, slug: true } },
          businessProfile: { select: { id: true } },
        },
      });
    }

    if (!user) {
      const candidates = await prisma.user.findMany({
        where: {
          phone: { contains: cleanPhone.slice(-5) },
        },
        include: {
          creatorProfile: { select: { id: true, slug: true } },
          businessProfile: { select: { id: true } },
        },
      });
      user = candidates.find(
        (u) => u.phone && u.phone.replace(/\D/g, "").slice(-10) === cleanPhone
      );
    }

    if (!user || !user.passwordHash) {
      return NextResponse.json(
        { error: "Invalid credentials. Please check your mobile number or password." },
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

    // If user had no phone linked yet, bind the mandatory phone cleanly; otherwise verify match
    if (!user.phone) {
      const conflict = await prisma.user.findFirst({
        where: {
          id: { not: user.id },
          OR: [{ phone: cleanPhone }, { phone: `+91${cleanPhone}` }],
        },
        select: { id: true },
      });
      if (conflict) {
        return NextResponse.json(
          { error: "This mobile number is already linked to another account." },
          { status: 409 }
        );
      }
      await prisma.user.update({
        where: { id: user.id },
        data: { phone: cleanPhone },
      });
      user.phone = cleanPhone;
    } else if (user.phone.replace(/\D/g, "").slice(-10) !== cleanPhone) {
      return NextResponse.json(
        { error: "Entered mobile number does not match the registered number on this account." },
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
          : "/dashboard",
    });
    attachSessionCookie(response, token);
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
