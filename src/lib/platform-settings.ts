import fs from "fs/promises";
import path from "path";
import {
  PlatformSettings,
  DEFAULT_PLATFORM_SETTINGS,
} from "./platform-settings-types";

export type { PlatformSettings };
export { DEFAULT_PLATFORM_SETTINGS };

const SETTINGS_FILE_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "platform-settings.json"
);

export async function getPlatformSettings(): Promise<PlatformSettings> {
  try {
    const raw = await fs.readFile(SETTINGS_FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PLATFORM_SETTINGS, ...parsed };
  } catch (error) {
    try {
      await fs.mkdir(path.dirname(SETTINGS_FILE_PATH), { recursive: true });
      await fs.writeFile(
        SETTINGS_FILE_PATH,
        JSON.stringify(DEFAULT_PLATFORM_SETTINGS, null, 2),
        "utf-8"
      );
    } catch {
      // ignore write error
    }
    return DEFAULT_PLATFORM_SETTINGS;
  }
}

export async function updatePlatformSettings(
  updates: Partial<PlatformSettings>
): Promise<PlatformSettings> {
  const current = await getPlatformSettings();
  const nextMode =
    updates.topDestinationsMode === "manual" || updates.topDestinationsMode === "auto"
      ? updates.topDestinationsMode
      : current.topDestinationsMode;
  const nextTopDestinations = Array.isArray(updates.topDestinations)
    ? updates.topDestinations
        .map((s) => String(s).trim())
        .filter(Boolean)
        .slice(0, 12)
    : current.topDestinations;

  const updated: PlatformSettings = {
    ...current,
    ...updates,
    topDestinationsMode: nextMode,
    topDestinations: nextTopDestinations,
    creatorEarningsRate:
      updates.commissionRate !== undefined
        ? Math.max(0, 100 - Number(updates.commissionRate))
        : current.creatorEarningsRate,
    updatedAt: new Date().toISOString(),
  };

  await fs.mkdir(path.dirname(SETTINGS_FILE_PATH), { recursive: true });
  await fs.writeFile(
    SETTINGS_FILE_PATH,
    JSON.stringify(updated, null, 2),
    "utf-8"
  );
  return updated;
}
