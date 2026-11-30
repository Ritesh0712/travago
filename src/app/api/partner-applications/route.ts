import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  attachSessionCookie,
  getSessionUser,
  hashPassword,
  signSessionToken,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const type = "planner";
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const phone = String(body.phone ?? "").trim();
    const city = String(body.city ?? "").trim();
    const state = String(body.state ?? "").trim();
    const languages = String(body.languages ?? "Hindi, English").trim();
    const bio = String(body.bio ?? "").trim();
    const documentType = String(body.documentType ?? "Aadhaar Card").trim();
    const documentNumber = String(body.documentNumber ?? "").trim();
    const documentImage = String(
      body.documentImage ??
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80"
    ).trim();
    const profilePhoto = String(
      body.profilePhoto ??
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
    ).trim();
    const operatorType = body.operatorType ? String(body.operatorType).trim() : null;
    const payoutDetails = body.payoutDetails ? String(body.payoutDetails).trim() : null;
    const experienceYears = Number(body.experienceYears) || 1;
    const password = body.password ? String(body.password) : null;

    if (body.type && String(body.type).toLowerCase() !== "planner") {
      return NextResponse.json(
        { error: "Invalid application type. Must be 'planner'." },
        { status: 400 }
      );
    }

    if (!name || !email || !phone || !city || !state || !bio || !documentNumber) {
      return NextResponse.json(
        {
          error:
            "Please fill all required fields: Name, Email, Phone, State, City, Bio, and Document Number.",
        },
        { status: 400 }
      );
    }

    // Check if user is currently logged in
    const sessionUser = await getSessionUser();
    let targetUserId = sessionUser?.id ?? null;

    let responseToken: string | null = null;

    if (!targetUserId) {
      // Find or create user
      let user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        if (!password || password.length < 6) {
          return NextResponse.json(
            { error: "Please provide a password of at least 6 characters for your account." },
            { status: 400 }
          );
        }
        const passwordHash = await hashPassword(password);
        user = await prisma.user.create({
          data: {
            name,
            email,
            passwordHash,
            role: "traveller", // Remains traveller until Admin approves application
            profilePhoto,
          },
        });
      }
      targetUserId = user.id;
      responseToken = await signSessionToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });
    }

    // Create the Partner Application
    const application = await prisma.partnerApplication.create({
      data: {
        userId: targetUserId,
        type,
        name,
        email,
        phone,
        city,
        state,
        languages,
        operatorType,
        bio,
        profilePhoto,
        documentType,
        documentNumber,
        documentImage,
        experienceYears,
        payoutDetails,
        status: "Pending Review",
      },
    });

    const res = NextResponse.json(
      {
        ok: true,
        application,
        message:
          "Your application and verification documents have been submitted to Travago Admin for review.",
      },
      { status: 201 }
    );

    if (responseToken) {
      attachSessionCookie(res, responseToken);
    }

    return res;
  } catch (error) {
    console.error("POST /api/partner-applications error:", error);
    return NextResponse.json(
      { error: "Failed to submit partner application." },
      { status: 500 }
    );
  }
}
