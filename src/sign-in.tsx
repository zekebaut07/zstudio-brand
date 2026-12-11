// The sign-in pieces the studio's tools share. Unstyled on purpose: each
// app passes its own classes (Tailwind in Spaces, tokens in the studio app),
// and its own words where it has a words editor.

import type { ReactNode } from "react";
import { STUDIO_EMAIL, STUDIO_NAME } from "./studio.js";
import { StudioTile } from "./tile.js";

/** The horizontal logo: the tile, then the name. */
export function StudioLogo({
  name = STUDIO_NAME,
  className,
  tileClassName,
  nameClassName,
}: {
  name?: string;
  className?: string;
  tileClassName?: string;
  nameClassName?: string;
}) {
  return (
    <span data-studio-logo="" className={className}>
      <StudioTile {...(tileClassName ? { className: tileClassName } : {})} />
      <span className={nameClassName}>{name}</span>
    </span>
  );
}

/** "Can't sign in? Email zeke@zekestudio.com", one line. */
export function SignInSupport({
  email = STUDIO_EMAIL,
  lead = "Can't sign in? Email",
  className,
  leadClassName,
  linkClassName,
}: {
  email?: string;
  lead?: ReactNode;
  className?: string;
  leadClassName?: string;
  linkClassName?: string;
}) {
  return (
    <p data-sign-in-support="" className={className}>
      <span className={leadClassName}>{lead}</span>{" "}
      <a href={`mailto:${email}`} className={linkClassName}>
        {email}
      </a>
    </p>
  );
}

/** "A Z.STUDIO tool", the quiet line at a tool's foot. */
export function ToolCredit({ name = STUDIO_NAME, className }: { name?: string; className?: string }) {
  return (
    <p data-tool-credit="" className={className}>
      A {name} tool
    </p>
  );
}

export type TopLink = { href: string; label: ReactNode; external?: boolean };

/** The quiet links top right (Studio app, Website). External ones open in a
 *  new tab. */
export function TopLinks({
  links,
  className,
  linkClassName,
  label = "Studio links",
}: {
  links: readonly TopLink[];
  className?: string;
  linkClassName?: string;
  label?: string;
}) {
  return (
    <nav aria-label={label} data-top-links="" className={className}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={linkClassName}
          {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
