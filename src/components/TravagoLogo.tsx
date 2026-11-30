import React from "react";

interface TravagoLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

/**
 * Approved Option 3 "Ribbon T Monogram" logo for Travago.
 * - variant="dark": dark wordmark & black badge for white/light headers
 * - variant="light": crisp white wordmark & mint badge for dark banners
 */
export function TravagoLogo({
  variant = "dark",
  showTagline = false,
  className = "",
}: TravagoLogoProps) {
  const isLightOnDark = variant === "light";
  const badgeFill = isLightOnDark ? "#34E0A1" : "#000000";
  const ribbonFill = isLightOnDark ? "#002B11" : "#34E0A1";
  const pinDotFill = isLightOnDark ? "#000000" : "#00AA6C";
  const wordColor = isLightOnDark ? "text-white" : "text-black";
  const periodColor = isLightOnDark ? "text-[#34E0A1]" : "text-[#00AA6C]";
  const tagColor = isLightOnDark ? "text-[#34E0A1]" : "text-[#006B43]";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-10 h-10 shrink-0"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="21" fill={badgeFill} />
        <path
          d="M11.5 15.5H36.5L31.2 21.8H26.6V36.2L21.4 39.2V21.8H16.5L11.5 15.5Z"
          fill={ribbonFill}
        />
        <circle cx="31.2" cy="31.2" r="3.2" fill={pinDotFill} />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[24px] font-extrabold tracking-[-0.04em] lowercase ${wordColor}`}
        >
          travago<span className={periodColor}>.</span>
        </span>
        {showTagline && (
          <span
            className={`text-[10px] font-bold tracking-[0.18em] uppercase mt-0.5 ${tagColor}`}
          >
            India &amp; Beyond
          </span>
        )}
      </span>
    </span>
  );
}
