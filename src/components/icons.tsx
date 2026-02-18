import type { SVGProps } from 'react';

export function CineViewLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 20"
      fill="currentColor"
      aria-label="CineView"
      {...props}
    >
      <text
        x="0"
        y="15"
        fontFamily="inherit"
        fontSize="18"
        fontWeight="900"
        fill="hsl(var(--primary))"
        className="font-headline"
      >
        CINE
      </text>
      <text
        x="48"
        y="15"
        fontFamily="inherit"
        fontSize="18"
        fontWeight="900"
        fill="hsl(var(--accent))"
        className="font-headline"
      >
        VIEW
      </text>
    </svg>
  );
}
