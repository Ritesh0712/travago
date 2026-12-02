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

  const nextTrendingItems = Array.isArray(updates.trendingSearchItems)
    ? updates.trendingSearchItems
        .filter((item) => item && item.name && item.href)
        .map((item) => ({
          name: String(item.name).trim(),
          type: String(item.type || "Highlight").trim(),
          href: String(item.href).trim(),
        }))
        .slice(0, 12)
    : current.trendingSearchItems;

  const nextStateOverrides =
    updates.stateOverrides && typeof updates.stateOverrides === "object"
      ? updates.stateOverrides
      : current.stateOverrides;

  const updated: PlatformSettings = {
    ...current,
    ...updates,
    topDestinationsMode: nextMode,
    topDestinations: nextTopDestinations,
    trendingSearchItems: nextTrendingItems,
    stateOverrides: nextStateOverrides,
    tripGstRate:
      updates.tripGstRate !== undefined
        ? Math.max(0, Math.min(28, Number(updates.tripGstRate)))
        : current.tripGstRate,
    creatorGstRate:
      updates.creatorGstRate !== undefined
        ? Math.max(0, Math.min(28, Number(updates.creatorGstRate)))
        : current.creatorGstRate,
    creatorEarningsRate:
      updates.commissionRate !== undefined
        ? Math.max(0, 100 - Number(updates.commissionRate))
        : current.creatorEarningsRate,
    announcementEnabled:
      updates.announcementEnabled !== undefined
        ? Boolean(updates.announcementEnabled)
        : current.announcementEnabled,
    maintenanceMode:
      updates.maintenanceMode !== undefined
        ? Boolean(updates.maintenanceMode)
        : current.maintenanceMode,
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
