import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getPlatformSettings, updatePlatformSettings } from "@/lib/platform-settings";

export async function GET() {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const settings = await getPlatformSettings();
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("Error reading platform settings:", error);
    return NextResponse.json({ error: "Failed to load platform settings." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const updated = await updatePlatformSettings(body);
    return NextResponse.json({ 
      success: true, 
      message: "Platform parameters and settings saved successfully.",
      settings: updated 
    });
  } catch (error) {
    console.error("Error updating platform settings:", error);
    return NextResponse.json({ error: "Failed to update platform settings." }, { status: 500 });
  }
}
