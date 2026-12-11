// Z.STUDIO's own details, for the studio's own tools (Spaces and the next
// ones). The studio app doesn't use these on its screens: it's built for more
// than one studio, so it reads each studio's name, logo, website and email
// from Settings.

/** The studio's name, as it's written everywhere. */
export const STUDIO_NAME = "Z.STUDIO";

/** The studio app, where every tool's sign-in comes from. A tool may
 *  override it (a TEST copy), e.g. with its own environment variable. */
export const STUDIO_APP = "https://app.zekestudio.com";

/** The studio's website. */
export const STUDIO_SITE = "https://zekestudio.com";

/** Where to write when signing in doesn't work. */
export const STUDIO_EMAIL = "zeke@zekestudio.com";
