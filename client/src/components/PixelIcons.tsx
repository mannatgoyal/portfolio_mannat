import React from "react";

interface PixelIconProps {
  className?: string;
}

/** Crisp 16x16 pixel-grid monogram mark */
export function PixelMark({ className = "w-5 h-5" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="14" height="14" fill="#16161A" />
      <rect x="2" y="2" width="12" height="12" fill="#F7F4EE" />
      {/* Stylized M + signal dot */}
      <rect x="3" y="4" width="2" height="8" fill="#16161A" />
      <rect x="5" y="6" width="1" height="2" fill="#16161A" />
      <rect x="6" y="7" width="1" height="2" fill="#16161A" />
      <rect x="7" y="6" width="1" height="2" fill="#16161A" />
      <rect x="8" y="4" width="2" height="8" fill="#16161A" />
      <rect x="11" y="4" width="2" height="2" fill="#C2410C" />
      <rect x="11" y="8" width="2" height="4" fill="#0F766E" />
    </svg>
  );
}

/** Pixel microcontroller / hardware glyph */
export function PixelChipIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="8" height="8" fill="#16161A" />
      <rect x="5" y="5" width="6" height="6" fill="#FFFFFF" />
      <rect x="7" y="7" width="2" height="2" fill="#C2410C" />
      <rect x="5" y="1" width="1" height="3" fill="#16161A" />
      <rect x="8" y="1" width="1" height="3" fill="#16161A" />
      <rect x="10" y="1" width="1" height="3" fill="#16161A" />
      <rect x="5" y="12" width="1" height="3" fill="#16161A" />
      <rect x="8" y="12" width="1" height="3" fill="#16161A" />
      <rect x="10" y="12" width="1" height="3" fill="#16161A" />
      <rect x="1" y="5" width="3" height="1" fill="#16161A" />
      <rect x="1" y="10" width="3" height="1" fill="#16161A" />
      <rect x="12" y="5" width="3" height="1" fill="#16161A" />
      <rect x="12" y="10" width="3" height="1" fill="#16161A" />
    </svg>
  );
}

/** Pixel neural / research node glyph */
export function PixelLabIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="3" height="3" fill="#0F766E" />
      <rect x="2" y="11" width="3" height="3" fill="#0F766E" />
      <rect x="11" y="6" width="3" height="4" fill="#C2410C" />
      <rect x="5" y="3" width="3" height="1" fill="#16161A" />
      <rect x="8" y="4" width="1" height="3" fill="#16161A" />
      <rect x="5" y="12" width="3" height="1" fill="#16161A" />
      <rect x="8" y="9" width="1" height="3" fill="#16161A" />
      <rect x="9" y="7" width="2" height="2" fill="#16161A" />
    </svg>
  );
}

/** Pixel race chassis glyph */
export function PixelChassisIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="7" width="12" height="3" fill="#16161A" />
      <rect x="5" y="5" width="5" height="2" fill="#C2410C" />
      <rect x="1" y="6" width="1" height="4" fill="#16161A" />
      <rect x="3" y="10" width="3" height="3" fill="#16161A" />
      <rect x="10" y="10" width="3" height="3" fill="#16161A" />
      <rect x="4" y="11" width="1" height="1" fill="#F7F4EE" />
      <rect x="11" y="11" width="1" height="1" fill="#F7F4EE" />
    </svg>
  );
}
