import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  brandColors,
  SignInSupport,
  STUDIO_APP,
  STUDIO_EMAIL,
  STUDIO_NAME,
  STUDIO_SITE,
  StudioLogo,
  StudioTile,
  ToolCredit,
  TopLinks,
  tileGeometry,
  zCells,
} from "../dist/index.js";

describe("the tile", () => {
  it("keeps the agreed geometry", () => {
    expect(tileGeometry).toMatchObject({ radius: 2.75, fill: 0.05, hairline: 0.12, gap: 0.25 });
  });
  it("draws the Z: 10 cells, top and bottom rows full", () => {
    expect(zCells).toHaveLength(10);
    expect(zCells.filter(([, y]) => y === 0)).toHaveLength(4);
    expect(zCells.filter(([, y]) => y === 3)).toHaveLength(4);
  });
  it("is decorative and in the text's color", () => {
    const html = renderToStaticMarkup(<StudioTile className="size-6" />);
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('rx="2.75"');
    expect(html).toContain('class="size-6"');
    expect(html).not.toMatch(/#[0-9a-f]{3,6}/i);
    expect(html.match(/<rect/g)).toHaveLength(11);
  });
});

describe("the shared sign-in pieces", () => {
  it("logo: tile then name", () => {
    expect(renderToStaticMarkup(<StudioLogo />)).toMatch(/<svg[\s\S]*Z\.STUDIO/);
  });
  it("support line mails the studio", () => {
    const html = renderToStaticMarkup(<SignInSupport />);
    expect(html).toContain(`href="mailto:${STUDIO_EMAIL}"`);
    expect(html).toContain("Can&#x27;t sign in? Email");
  });
  it("credit and links", () => {
    expect(renderToStaticMarkup(<ToolCredit />)).toContain("A Z.STUDIO tool");
    const html = renderToStaticMarkup(
      <TopLinks
        links={[
          { href: STUDIO_APP, label: "Studio app" },
          { href: STUDIO_SITE, label: "Website", external: true },
        ]}
      />,
    );
    expect(html).toContain('target="_blank" rel="noreferrer"');
    expect(html.match(/target=/g)).toHaveLength(1);
  });
});

describe("studio details and colors", () => {
  it("are Z.STUDIO's", () => {
    expect(STUDIO_NAME).toBe("Z.STUDIO");
    expect(STUDIO_APP).toBe("https://app.zekestudio.com");
    expect(STUDIO_SITE).toBe("https://zekestudio.com");
    expect(brandColors.light.ink).toBe("#18181a");
    expect(brandColors.dark.paper).toBe("#0e0e0f");
  });
});
