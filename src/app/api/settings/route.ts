import { NextResponse } from "next/server";
import { getPlatformSettings } from "@/lib/platform-settings";
import { getLiveTopDestinations } from "@/lib/top-destinations";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [settings, destData] = await Promise.all([
      getPlatformSettings(),
      getLiveTopDestinations(8),
    ]);
    return NextResponse.json(
      {
        settings,
        topDestinations: destData.topDestinations,
        allStateStats: destData.allStateStats,
        topDestinationsMode: destData.mode,
      },
      {
        headers: {
          "Cache-Control": "no-store",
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
