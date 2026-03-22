import * as React from "react";
import { LucideProps } from "lucide-react";

export const Mail = React.forwardRef<
    SVGSVGElement,
    LucideProps
>((props, ref) => (
    <svg
        ref={ref}
        role="img"
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
    >
        <title>Mail</title>
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        {/* <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" /> */}
    </svg>
));

Mail.displayName = "Mail";