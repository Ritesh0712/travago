import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  attachSessionCookie,
  getSessionUser,
  hashPassword,
  signSessionToken,
} from "@/lib/auth";

const ALLOWED_VERIFICATION_TYPES = ["user", "creator", "business", "planner"];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const sessionUser = await getSessionUser();

    const type = String(body.type ?? "user").trim().toLowerCase();
    const name = String(body.name ?? sessionUser?.name ?? "").trim();
    const companyOrBrand = body.companyOrBrand ? String(body.companyOrBrand).trim() : null;
    const email = String(body.email ?? sessionUser?.email ?? "").trim().toLowerCase();
    const phone = String(body.phone ?? sessionUser?.phone ?? "").trim();
    const emergencyContact = body.emergencyContact ? String(body.emergencyContact).trim() : null;
    const address = body.address ? String(body.address).trim() : null;
    const city = String(body.city ?? "").trim();
    const state = String(body.state ?? "").trim();
    const languages = String(body.languages ?? "Hindi, English").trim();
    const operatorType = body.operatorType ? String(body.operatorType).trim() : null;
    const expertise = body.expertise ? String(body.expertise).trim() : null;
    const websiteOrSocial = body.websiteOrSocial ? String(body.websiteOrSocial).trim() : null;
    const rawBio = String(body.bio ?? "").trim();
    const bio = rawBio || (type === "user" ? "Account Identity & KYC Verification Request" : "");
    const documentType = String(body.documentType ?? "Aadhaar Card").trim();
    const documentNumber = String(body.documentNumber ?? "").trim();
    const documentImage = String(
      body.documentImage ??
        "/images/trip-default.svg"
    ).trim();
    const secondaryDocType = body.secondaryDocType ? String(body.secondaryDocType).trim() : null;
    const secondaryDocNumber = body.secondaryDocNumber ? String(body.secondaryDocNumber).trim() : null;
    const secondaryDocImage = body.secondaryDocImage ? String(body.secondaryDocImage).trim() : null;
    const profilePhoto = String(
      body.profilePhoto ??
        sessionUser?.profilePhoto ??
        "/images/avatar-default.svg"
    ).trim();
    const payoutDetails = body.payoutDetails ? String(body.payoutDetails).trim() : null;
    const experienceYears = Math.max(0, Number(body.experienceYears) || 1);
    const password = body.password ? String(body.password) : null;

    if (!ALLOWED_VERIFICATION_TYPES.includes(type)) {
      return NextResponse.json(
        { error: "Invalid verification type. Must be user, creator, business, or planner." },
        { status: 400 }
      );
    }

    if (!name || !email || !phone || !city || !state || !documentNumber || (type === "planner" && !bio)) {
      return NextResponse.json(
        {
          error:
            "Please fill all required fields: Name, Email, Phone, State, City, and Document Number.",
        },
        { status: 400 }
      );
    }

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
        const normalizedPhone = phone.replace(/\D/g, "").length >= 10 ? phone.replace(/\D/g, "").slice(-10) : null;
        user = await prisma.user.create({
          data: {
            name,
            email,
            phone: normalizedPhone,
            passwordHash,
            role: "traveller", // Remains traveller until Admin approves upgrade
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

    // Create the Verification / Partner Application with full details
    const application = await prisma.partnerApplication.create({
      data: {
        userId: targetUserId,
        type,
        name,
        companyOrBrand,
        email,
        phone,
        emergencyContact,
        address,
        city,
        state,
        languages,
        operatorType,
        expertise,
        websiteOrSocial,
        bio,
        profilePhoto,
        documentType,
        documentNumber,
        documentImage,
        secondaryDocType,
        secondaryDocNumber,
        secondaryDocImage,
        experienceYears,
        payoutDetails,
        status: "Pending Review",
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            role: true,
            profilePhoto: true,
            isVerified: true,
          },
        },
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
