interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
}

/**
 * Custom HenceBuilt HB Monogram:
 * - Shared vertical stem between H and B
 * - Solid bold geometric silhouette with two clear counters
 * - Signature clipped corner in the upper B counter
 */
export function BrandLogo({ className = '', showWordmark = true }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <svg
        viewBox="0 0 44 36"
        className="h-6 w-auto shrink-0 sm:h-7"
        fill="none"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2 2H10V15.5H18.5V2H31.5C36.8 2 40 5 40 9.6C40 12.9 38.2 15.4 35.2 16.5C38.8 17.6 41 20.6 41 24.8C41 30.2 37.2 33.8 31.2 33.8H18.5V22.5H10V33.8H2V2ZM26.2 8.2V14.2H31.2C32.8 14.2 33.7 13.2 33.7 11.5L31 8.2H26.2ZM26.2 20.6V27.6H31.5C33.5 27.6 34.8 26.3 34.8 24.1C34.8 21.9 33.5 20.6 31.5 20.6H26.2Z"
          fill="currentColor"
        />
      </svg>
      {showWordmark && (
        <span className="font-sans text-[17px] font-bold tracking-[-0.03em] sm:text-[19px]">
          HenceBuilt
        </span>
      )}
    </span>
  );
}
