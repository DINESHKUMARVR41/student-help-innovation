import type { SVGProps } from "react";

export function CampusAILogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
      <path d="M16 9.5V14" />
      <path d="M15.5 12h.01" />
      <path d="M8 12.5V17" />
      <path d="M7.5 15h.01" />
      <circle cx="12" cy="12" r="2" fill="hsl(var(--primary))" stroke="none" />
    </svg>
  );
}
