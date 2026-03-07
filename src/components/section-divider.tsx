"use client";

/**
 * Organic wave divider between sections. Use the fill color of the *next* section
 * so the wave visually flows into it.
 */
interface SectionDividerProps {
  /** CSS color (hex) of the next section background */
  fill: string;
  /** Optional: flip wave for variety */
  flip?: boolean;
  className?: string;
}

export function SectionDivider({ fill, flip = false, className = "" }: SectionDividerProps) {
  return (
    <div
      className={`relative h-12 w-full md:h-16 overflow-hidden ${className}`}
      aria-hidden
    >
      <svg
        className={`absolute left-0 top-0 h-full w-full ${flip ? "scale-y-[-1]" : ""}`}
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        {/* Wavy top edge: path fills below the wave so next section flows in organically */}
        <path
          d="M0,80 L0,0 Q360,40 720,0 Q1080,40 1440,0 L1440,80 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
