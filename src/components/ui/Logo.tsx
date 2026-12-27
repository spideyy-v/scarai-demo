import React from "react";

export interface ScarLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

/**
 * Theme-adaptive SCAR AI Open-Aperture Slash Lens mark (no squircle)
 * paired with the SCAR wordmark. Automatically adapts across Frost, Carbon, and Dusk.
 */
export function ScarLogo({
  size = 28,
  showWordmark = true,
  className = "",
}: ScarLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Open-aperture lens arc */}
        <path
          d="M366 286C346 344 292 384 228 384C146 384 80 318 80 236C80 154 146 88 228 88C274 88 314 108 342 140"
          stroke="var(--fg, #111315)"
          strokeWidth="24"
          strokeLinecap="round"
        />
        {/* Magnifier handle */}
        <path
          d="M336 344L432 440"
          stroke="var(--fg, #111315)"
          strokeWidth="32"
          strokeLinecap="round"
        />

        {/* 3 dynamic tapered scar slashes slicing through the open aperture */}
        <path
          d="M124 282C176 214 234 156 308 104C256 172 198 230 124 282Z"
          fill="var(--fg, #111315)"
        />
        <path
          d="M148 326C214 242 280 176 368 114C302 198 236 264 148 326Z"
          fill="var(--accent-text, #0F5C4D)"
        />
        <path
          d="M210 342C264 274 322 216 394 170C340 238 282 296 210 342Z"
          fill="var(--semantic-emerald, #10B981)"
        />

        {/* AI node at handle junction + upper-right tip node */}
        <circle
          cx="336"
          cy="344"
          r="18"
          fill="var(--accent, #10B981)"
          stroke="var(--bg, #F4F7FA)"
          strokeWidth="6"
        />
        <circle cx="384" cy="108" r="13" fill="var(--accent, #10B981)" />
      </svg>

      {showWordmark && (
        <span className="font-display text-lg font-extrabold tracking-[-0.04em] text-[var(--fg,#111315)]">
          SCAR
        </span>
      )}
    </span>
  );
}
