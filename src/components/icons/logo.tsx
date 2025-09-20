export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 30"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <text
        x="0"
        y="22"
        fontFamily="Playfair Display, serif"
        fontSize="24"
        fontWeight="bold"
      >
        Apex
      </text>
      <text
        x="80"
        y="22"
        fontFamily="Playfair Display, serif"
        fontSize="24"
        fontWeight="400"
        fill="hsl(var(--primary))"
      >
        Atelier
      </text>
    </svg>
  );
}
