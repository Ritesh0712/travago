import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  attachSessionCookie,
  hashPassword,
  signSessionToken,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    let email = String(body.email ?? "").trim().toLowerCase();
    const phoneInput = String(body.phone ?? "").trim();
    const password = String(body.password ?? "");
    const requestedRole = String(body.role ?? "traveller").toLowerCase();
    const profilePhoto =
      typeof body.profilePhoto === "string" && body.profilePhoto.trim()
        ? body.profilePhoto.trim()
        : "/images/avatar-default.svg";

    if (!name) {
      return NextResponse.json(
        { error: "Full Name is required." },
        { status: 400 }
      );
    }

    // Clean & enforce mandatory 10-digit phone number
    const digitsOnly = phoneInput.replace(/\D/g, "");
    const phone = digitsOnly.length >= 10 ? digitsOnly.slice(-10) : null;

    if (!phone || phone.length !== 10) {
      return NextResponse.json(
        { error: "A valid 10-digit Mobile Number is mandatory." },
        { status: 400 }
      );
    }

    if (!email) {
      email = `${phone}@travago.in`;
    }

    if (!password || password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    // Check existing email
    const existingEmail = await prisma.user.findUnique({ where: { email } });
    if (existingEmail) {
      return NextResponse.json(
        { error: "An account with this email address already exists. Please sign in." },
        { status: 409 }
      );
    }

    // Check existing phone
    if (phone) {
      const existingPhone = await prisma.user.findFirst({
        where: {
          OR: [{ phone }, { phone: `+91${phone}` }],
        },
      });
      if (existingPhone) {
        return NextResponse.json(
          { error: "An account with this phone number already exists. Please sign in." },
          { status: 409 }
        );
      }
    }

    const role =
      requestedRole === "creator"
        ? "creator"
        : requestedRole === "business"
        ? "business"
        : "traveller";

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        passwordHash,
        role,
        profilePhoto,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        profilePhoto: true,
        role: true,
      },
    });

    const token = await signSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.json(
      {
        user: {
          ...user,
          creatorProfileId: null,
          creatorSlug: null,
          businessProfileId: null,
        },
        redirectTo:
          role === "creator"
            ? "/creator/register"
            : role === "business"
            ? "/business/register"
            : "/dashboard",
      },
      { status: 201 }
    );
    attachSessionCookie(response, token);
    return response;
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Failed to create account." },
      { status: 500 }
    );
  }
}
