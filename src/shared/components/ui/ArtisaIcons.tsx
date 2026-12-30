import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

/**
 * Custom Artisa Icon: Newly Exhibited / Fresh Gallery Artwork
 * Architectural framed canvas with passe-partout mat and minimalist collector's corner seal.
 */
export function NewArrivalsIcon({ className = "size-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Outer gallery frame */}
      <rect
        x="3.25"
        y="3.25"
        width="17.5"
        height="17.5"
        rx="3.25"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      {/* Subtle duotone inner mat */}
      <rect
        x="6.25"
        y="6.25"
        width="11.5"
        height="11.5"
        rx="1.5"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {/* Minimalist sculpted mountain / horizon stroke inside the artwork */}
      <path
        d="M6.75 15.25L10.1 11.7C10.55 11.22 11.31 11.24 11.73 11.74L13.3 13.55L14.85 12.1C15.26 11.72 15.9 11.74 16.28 12.15L17.25 13.2"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sun / collector's seal dot */}
      <circle cx="14.5" cy="9.25" r="1.25" fill="currentColor" />
      {/* Exhibition corner accent (top-right) */}
      <path
        d="M17.5 1.75V4.25M19.75 3.75H22.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Custom Artisa Icon: Best Sellers / Collector's Choice
 * Gallery curator's ribbon medallion with faceted diamond emblem.
 */
export function BestSellersIcon({ className = "size-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Ribbon tails */}
      <path
        d="M8.5 15.2L7 21.25L10.35 19.65L12 21.45L13.65 19.65L17 21.25L15.5 15.2"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Outer collector medallion */}
      <circle
        cx="12"
        cy="9.75"
        r="6.75"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      {/* Inner faceted diamond crest */}
      <path
        d="M12 5.9L14.85 9.75L12 13.6L9.15 9.75L12 5.9Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Center pinpoint */}
      <circle cx="12" cy="9.75" r="0.95" fill="currentColor" />
    </svg>
  );
}

/**
 * Custom Artisa Icon: Special Offer / Curated Discount Seal
 * Refined gallery price tag with angled percentage slash.
 */
export function SpecialOfferBadgeIcon({
  className = "size-4",
  ...props
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.83 8.83a2 2 0 0 0 2.83 0l7.17-7.17a2 2 0 0 0 0-2.83L12.59 2.59Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="7.25" cy="7.25" r="1.35" fill="currentColor" />
      <path
        d="M10.5 15.5L15.5 10.5"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <circle cx="11" cy="11" r="0.85" fill="currentColor" />
      <circle cx="15" cy="15" r="0.85" fill="currentColor" />
    </svg>
  );
}

/**
 * Custom Artisa Icon: Modern Art Category
 * Abstract modernist geometric composition (arch + orb + architectural line).
 */
export function ModernArtIcon({ className = "size-6", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Modernist arch */}
      <path
        d="M5 20V11.5C5 7.63401 8.13401 4.5 12 4.5C15.866 4.5 19 7.63401 19 11.5V20"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {/* Base line */}
      <path
        d="M3.5 20H20.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {/* Floating geometric sun/orb */}
      <circle
        cx="13.75"
        cy="10.25"
        r="2.35"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      {/* Sculptural inner diagonal */}
      <path
        d="M8.5 20L12.75 14.25L15.75 17.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
