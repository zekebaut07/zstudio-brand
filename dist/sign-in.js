import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { STUDIO_EMAIL, STUDIO_NAME } from "./studio.js";
import { StudioTile } from "./tile.js";
/** The horizontal logo: the tile, then the name. */
export function StudioLogo({ name = STUDIO_NAME, className, tileClassName, nameClassName, }) {
    return (_jsxs("span", { "data-studio-logo": "", className: className, children: [_jsx(StudioTile, { ...(tileClassName ? { className: tileClassName } : {}) }), _jsx("span", { className: nameClassName, children: name })] }));
}
/** "Can't sign in? Email zeke@zekestudio.com", one line. */
export function SignInSupport({ email = STUDIO_EMAIL, lead = "Can't sign in? Email", className, leadClassName, linkClassName, }) {
    return (_jsxs("p", { "data-sign-in-support": "", className: className, children: [_jsx("span", { className: leadClassName, children: lead }), " ", _jsx("a", { href: `mailto:${email}`, className: linkClassName, children: email })] }));
}
/** "A Z.STUDIO tool", the quiet line at a tool's foot. */
export function ToolCredit({ name = STUDIO_NAME, className }) {
    return (_jsxs("p", { "data-tool-credit": "", className: className, children: ["A ", name, " tool"] }));
}
/** The quiet links top right (Studio app, Website). External ones open in a
 *  new tab. */
export function TopLinks({ links, className, linkClassName, label = "Studio links", }) {
    return (_jsx("nav", { "aria-label": label, "data-top-links": "", className: className, children: links.map((link) => (_jsx("a", { href: link.href, className: linkClassName, ...(link.external ? { target: "_blank", rel: "noreferrer" } : {}), children: link.label }, link.href))) }));
}
