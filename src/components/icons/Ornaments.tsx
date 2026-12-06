import type { SVGProps } from "react";

/** Gold cloche used in the logo */
export const Cloche = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 40" fill="none" aria-hidden {...p}>
    <circle cx="32" cy="5" r="3.2" fill="currentColor" />
    <path d="M8 31C8 18.3 18.7 8.5 32 8.5S56 18.3 56 31H8Z" fill="currentColor" />
    <path d="M15 27c1.2-6.6 6.6-11.9 13.4-13.2" stroke="#fffdf8" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
    <rect x="3" y="32.5" width="58" height="4" rx="2" fill="currentColor" />
  </svg>
);

/** Olive branch used as decorative accent */
export const OliveBranch = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" aria-hidden {...p}>
    <path d="M14 108C40 82 62 58 104 14" />
    {[
      [30, 90, -40],
      [44, 76, -50],
      [58, 61, -40],
      [72, 46, -50],
      [86, 31, -40],
    ].map(([x, y, r], i) => (
      <g key={i}>
        <ellipse cx={x - 6} cy={y - 8} rx="10" ry="4" transform={`rotate(${r} ${x - 6} ${y - 8})`} />
        <ellipse cx={x + 8} cy={y + 6} rx="10" ry="4" transform={`rotate(${r + 10} ${x + 8} ${y + 6})`} />
      </g>
    ))}
  </svg>
);

/** Thin gold divider with a central diamond */
export const Divider = ({ className = "" }: { className?: string }) => (
  <span className={`inline-flex items-center gap-2 text-gold ${className}`} aria-hidden>
    <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold sm:w-16" />
    <svg viewBox="0 0 10 10" className="size-2.5" fill="currentColor">
      <path d="M5 0 10 5 5 10 0 5Z" />
    </svg>
    <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold sm:w-16" />
  </span>
);
