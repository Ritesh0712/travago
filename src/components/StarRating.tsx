"use client";

import { Star } from "lucide-react";

/**
 * Renders Tripadvisor-style 5 emerald rating circles alongside numeric score & review count.
 */
export function StarRatingDisplay({
  rating,
  count,
  size = "sm",
}: {
  rating: number;
  count?: number;
  size?: "sm" | "md";
}) {
  const numeric = rating > 0 ? rating : 0;
  const dotClass = size === "md" ? "w-3.5 h-3.5" : "w-3 h-3";

  return (
    <div className="inline-flex items-center gap-1.5 shrink-0">
      <div
        className="inline-flex items-center gap-0.5"
        aria-label={`${numeric > 0 ? numeric.toFixed(1) : "New"} out of 5`}
      >
        {[1, 2, 3, 4, 5].map((n) => {
          const filled = numeric >= n - 0.25;
          const half = !filled && numeric >= n - 0.75;
          return (
            <span
              key={n}
              className={`${dotClass} rounded-full border border-[#00AA6C] inline-block ${
                filled
                  ? "bg-[#00AA6C]"
                  : half
                  ? "bg-gradient-to-r from-[#00AA6C] from-50% to-white to-50%"
                  : "bg-white"
              }`}
            />
          );
        })}
      </div>
      <span className="font-bold text-black text-xs sm:text-sm tabular-nums">
        {numeric > 0 ? numeric.toFixed(1) : "New"}
      </span>
      {typeof count === "number" && (
        <span className="text-xs text-neutral-500 tabular-nums">
          ({count})
        </span>
      )}
    </div>
  );
}

export function StarRatingInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (val: number) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className="p-1 rounded-full hover:scale-110 transition-transform"
          aria-label={`Rate ${star} stars`}
        >
          <Star
            className={`w-7 h-7 ${
              star <= value
                ? "text-[#00AA6C] fill-[#00AA6C]"
                : "text-neutral-300"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
