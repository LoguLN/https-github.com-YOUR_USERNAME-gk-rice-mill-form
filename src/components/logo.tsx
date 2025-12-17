import * as React from "react";
import { cn } from "@/lib/utils";

export const GKLogo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 100 100"
    className={cn("fill-current text-primary", className)}
    {...props}
    aria-label="GK Industries Logo"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M50 0L100 50L50 100L0 50L50 0ZM85.35 50L50 14.65L14.65 50L50 85.35L85.35 50Z"
      fill="hsl(var(--primary))"
    />
    <path
      d="M50 25L40 35V45H60V35L50 25Z"
      stroke="hsl(var(--primary-foreground))"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M45 50H55V60H45V50Z"
      stroke="hsl(var(--primary-foreground))"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M40 65H60L55 75H45L40 65Z"
      stroke="hsl(var(--primary-foreground))"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M40 75L35 80"
      stroke="hsl(var(--primary-foreground))"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M60 75L65 80"
      stroke="hsl(var(--primary-foreground))"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M50 75V85"
      stroke="hsl(var(--primary-foreground))"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <text
      x="47"
      y="55"
      dominantBaseline="central"
      textAnchor="middle"
      fontSize="14"
      fontWeight="bold"
      fill="hsl(var(--primary-foreground))"
    >
      G
    </text>
  </svg>
);
