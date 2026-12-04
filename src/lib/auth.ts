import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "./prisma";

export const SESSION_COOKIE_NAME = "travago_session";

export interface SessionPayload {
  userId: string;
  email: string;
  role: string;
}

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  profilePhoto: string;
  role: string;
  city: string | null;
  state: string | null;
  address: string | null;
  bio: string | null;
  languages: string | null;
  gender: string | null;
  dateOfBirth: string | null;
  emergencyContact: string | null;
  instagramHandle: string | null;
  website: string | null;
  payoutDetails: string | null;
  isVerified: boolean;
  verificationDocType: string | null;
  verificationDocNumber: string | null;
  creatorProfileId: string | null;
  creatorSlug: string | null;
  businessProfileId: string | null;
}

function getSecretKey(): Uint8Array {
  const secret =
    process.env.AUTH_SECRET ||
    "travago-dev-only-secret-please-set-auth-secret-env";
  return new TextEncoder().encode(secret);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function signSessionToken(
  payload: SessionPayload
): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (
      typeof payload.userId !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.role !== "string"
    ) {
      return null;
    }
    return {
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    return null;
  }
}

export function attachSessionCookie(
  response: NextResponse,
  token: string
): void {
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function getSessionUser(): Promise<SafeUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    const payload = await verifySessionToken(token);
    if (!payload) return null;

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        profilePhoto: true,
        role: true,
        city: true,
        state: true,
        address: true,
        bio: true,
        languages: true,
        gender: true,
        dateOfBirth: true,
        emergencyContact: true,
        instagramHandle: true,
        website: true,
        payoutDetails: true,
        isVerified: true,
        verificationDocType: true,
        verificationDocNumber: true,
        creatorProfile: {
          select: { id: true, slug: true },
        },
        businessProfile: {
          select: { id: true },
        },
      },
    });

    if (!user) return null;

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone ?? null,
      profilePhoto: user.profilePhoto,
      role: user.role,
      city: user.city ?? null,
      state: user.state ?? null,
      address: user.address ?? null,
      bio: user.bio ?? null,
      languages: user.languages ?? null,
      gender: user.gender ?? null,
      dateOfBirth: user.dateOfBirth ?? null,
      emergencyContact: user.emergencyContact ?? null,
      instagramHandle: user.instagramHandle ?? null,
      website: user.website ?? null,
      payoutDetails: user.payoutDetails ?? null,
      isVerified: user.isVerified,
      verificationDocType: user.verificationDocType ?? null,
      verificationDocNumber: user.verificationDocNumber ?? null,
      creatorProfileId: user.creatorProfile?.id ?? null,
      creatorSlug: user.creatorProfile?.slug ?? null,
      businessProfileId: user.businessProfile?.id ?? null,
    };
  } catch {
    return null;
  }
}

export async function requireAuth(): Promise<
  { user: SafeUser } | { errorResponse: NextResponse }
> {
  const user = await getSessionUser();
  if (!user) {
    return {
      errorResponse: NextResponse.json(
        { error: "Authentication required. Please log in." },
        { status: 401 }
      ),
    };
  }
  return { user };
}

export async function requireAdmin(): Promise<
  { user: SafeUser } | { errorResponse: NextResponse }
> {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth;

  if (auth.user.role !== "admin") {
    return {
      errorResponse: NextResponse.json(
        { error: "Forbidden. Admin access required." },
        { status: 403 }
      ),
    };
  }
  return auth;
}
