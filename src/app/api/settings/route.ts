import { NextResponse } from "next/server";
import { getPlatformSettings } from "@/lib/platform-settings";

export async function GET() {
  try {
    const settings = await getPlatformSettings();
    return NextResponse.json(
      { settings },
      {
        headers: {
          "Cache-Control": "public, s-maxage=5, stale-while-revalidate=15",
        },
      }
    );
  } catch (error) {
    console.error("Error fetching public settings:", error);
    return NextResponse.json(
      { error: "Failed to fetch platform settings." },
      { status: 500 }
    );
  }
}
