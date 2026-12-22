import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 960 680"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      <g fill="currentColor" fillRule="evenodd">
        <path d="M 265 115 A 152 152 0 0 1 417 267 L 417 413 A 152 152 0 0 1 265 565 A 152 152 0 0 1 113 413 L 113 267 A 152 152 0 0 1 265 115 Z M 265 165 A 102 102 0 0 0 163 267 L 163 413 A 102 102 0 0 0 265 515 A 102 102 0 0 0 367 413 L 367 267 A 102 102 0 0 0 265 165 Z" />
        <path d="M 432 75.6 A 254 254 0 0 0 11 267 L 11 413 A 254 254 0 0 0 519 413 L 520 67 L 755 67 C 818 67 855 106 855 168 C 855 232 824 282 778 322 C 838 358 880 412 880 488 C 880 558 835 616 770 616 L 520 616 L 520 567 L 470 623 L 470 665 L 775 665 C 868 665 930 582 930 488 C 930 415 892 365 838 322 C 872 292 905 242 905 168 C 905 88 855 18 760 18 L 470 18 L 469 413 A 204 204 0 0 1 61 413 L 61 267 A 204 204 0 0 1 432 149.7 Z" />
        <path d="M 573 120 L 722 120 C 788 120 822 162 822 213 C 822 264 788 305 722 305 L 573 305 Z M 623 170 L 623 255 L 716 255 C 752 255 772 238 772 213 C 772 188 752 170 716 170 Z" />
        <path d="M 573 354 L 732 354 C 804 354 842 398 842 460 C 842 522 804 565 732 565 L 573 565 Z M 623 404 L 623 515 L 726 515 C 768 515 792 494 792 460 C 792 426 768 404 726 404 Z" />
      </g>
    </svg>
  );
};
