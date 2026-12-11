import type { ReactNode } from "react";
/** The horizontal logo: the tile, then the name. */
export declare function StudioLogo({ name, className, tileClassName, nameClassName, }: {
    name?: string;
    className?: string;
    tileClassName?: string;
    nameClassName?: string;
}): import("react").JSX.Element;
/** "Can't sign in? Email zeke@zekestudio.com", one line. */
export declare function SignInSupport({ email, lead, className, leadClassName, linkClassName, }: {
    email?: string;
    lead?: ReactNode;
    className?: string;
    leadClassName?: string;
    linkClassName?: string;
}): import("react").JSX.Element;
/** "A Z.STUDIO tool", the quiet line at a tool's foot. */
export declare function ToolCredit({ name, className }: {
    name?: string;
    className?: string;
}): import("react").JSX.Element;
export type TopLink = {
    href: string;
    label: ReactNode;
    external?: boolean;
};
/** The quiet links top right (Studio app, Website). External ones open in a
 *  new tab. */
export declare function TopLinks({ links, className, linkClassName, label, }: {
    links: readonly TopLink[];
    className?: string;
    linkClassName?: string;
    label?: string;
}): import("react").JSX.Element;
