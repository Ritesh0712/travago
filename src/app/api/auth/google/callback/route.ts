import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { attachSessionCookie, signSessionToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL?.trim() || req.nextUrl.origin;
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const storedState = req.cookies.get("travago_oauth_state")?.value;

  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(
      new URL("/login?error=google_not_configured", appUrl)
    );
  }

  if (!code || !state || !storedState || state !== storedState) {
    return NextResponse.redirect(
      new URL("/login?error=oauth_state_invalid", appUrl)
    );
  }

  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${appUrl}/api/auth/google/callback`,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(
        new URL("/login?error=oauth_token_failed", appUrl)
      );
    }

    const tokenData = await tokenRes.json();
    const userRes = await fetch(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      }
    );

    if (!userRes.ok) {
      return NextResponse.redirect(
        new URL("/login?error=oauth_userinfo_failed", appUrl)
      );
    }

    const profile = await userRes.json();
    const email = String(profile.email ?? "").toLowerCase();
    const googleId = String(profile.id ?? "");
    const name = String(profile.name ?? email.split("@")[0] ?? "Traveller");
    const picture =
      typeof profile.picture === "string" && profile.picture
        ? profile.picture
        : "/images/avatar-default.svg";

    if (!email || !googleId) {
      return NextResponse.redirect(
        new URL("/login?error=oauth_missing_email", appUrl)
      );
    }

    let user = await prisma.user.findFirst({
      where: { OR: [{ googleId }, { email }] },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name,
          email,
          googleId,
          profilePhoto: picture,
          role: "traveller",
        },
      });
    } else if (!user.googleId) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: {
          googleId,
          profilePhoto:
            user.profilePhoto === "/images/avatar-default.svg"
              ? picture
              : user.profilePhoto,
        },
      });
    }

    const sessionToken = await signSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.redirect(new URL("/dashboard", appUrl));
    attachSessionCookie(response, sessionToken);
    response.cookies.delete("travago_oauth_state");
    return response;
  } catch (error) {
    console.error("Google OAuth callback error:", error);
    return NextResponse.redirect(new URL("/login?error=oauth_error", appUrl));
  }
}
