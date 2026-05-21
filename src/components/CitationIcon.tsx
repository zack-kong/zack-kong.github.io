interface CitationIconProps {
  className?: string;
}

export function CitationIcon({ className = "w-4 h-4" }: CitationIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 3h5v5" />
      <path d="M8 3H3v5" />
      <path d="M3 16v5h5" />
      <path d="M21 16v5h-5" />
      <path d="M12 7v10" />
      <path d="M7 12h10" />
    </svg>
  );
}
