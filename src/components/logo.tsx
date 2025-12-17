import * as React from "react";
import { cn } from "@/lib/utils";

export const GKLogo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 100 100"
    className={cn("fill-current text-primary", className)}
    {...props}
    aria-label="GK Industries Logo"
  >
    <rect width="100" height="100" rx="20" fill="hsl(var(--primary))" />
    <text
      x="50%"
      y="50%"
      dominantBaseline="central"
      textAnchor="middle"
      fontSize="48"
      fontWeight="bold"
      fill="hsl(var(--primary-foreground))"
    >
      GK
    </text>
  </svg>
);
