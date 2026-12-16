"use client";

interface ViewfinderBracketsProps {
  className?: string;
  alwaysVisible?: boolean;
}

export function ViewfinderBrackets({
  className = "",
  alwaysVisible = false,
}: ViewfinderBracketsProps) {
  const visibility = alwaysVisible
    ? "opacity-75"
    : "opacity-0 group-hover:opacity-100 transition-opacity duration-300";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-3 z-20 ${visibility} ${className}`}
    >
      {/* Top Left */}
      <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#E5A93C]" />
      {/* Top Right */}
      <span className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-[#E5A93C]" />
      {/* Bottom Left */}
      <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[#E5A93C]" />
      {/* Bottom Right */}
      <span className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-[#E5A93C]" />
    </div>
  );
}
