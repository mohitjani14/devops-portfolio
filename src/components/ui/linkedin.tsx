import * as React from "react";
import { LucideProps } from "lucide-react";

export const Linkedin = React.forwardRef<
    SVGSVGElement,
    LucideProps
>((props, ref) => (
    <svg
        ref={ref}
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        {...props}
    >
        <title>LinkedIn</title>
        <path d="M20.447 20.452H16.9v-5.569c0-1.328-.025-3.037-1.85-3.037-1.85 0-2.134 1.445-2.134 2.939v5.667H9.369V9h3.414v1.561h.048c.476-.9 1.637-1.85 3.369-1.85 3.602 0 4.268 2.371 4.268 5.455v6.286ZM5.337 7.433a1.988 1.988 0 1 1 0-3.976 1.988 1.988 0 0 1 0 3.976ZM7.119 20.452H3.555V9h3.564v11.452Z" />
    </svg>
));

Linkedin.displayName = "Linkedin";