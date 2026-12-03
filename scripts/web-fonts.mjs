// The web font list in tokens.json (typography.webFonts), read the same way by
// fetch-web-fonts.mjs, which downloads the files, and generate-brand.mjs, which
// refuses to run while fonts/web.css was built from a different list.
//
// Why the axis check exists: from 2026-06-16 to 2026-12-03 every page asked
// Google Fonts for "Nunito Sans:opsz,wght@6..12,400;600;700". That spec names
// two axes but gives one value in the second and third tuples, so Google
// answered HTTP 400 for the whole stylesheet, and every visitor without the
// fonts installed read the site in system fonts. Nothing failed loudly.

import crypto from "node:crypto";

export const WEB_CSS = "fonts/web.css";
export const WEB_DIR = "fonts/web";

/**
 * Throws unless every tuple names a value for every axis.
 * "opsz,wght@6..12,400;6..12,700" passes; "opsz,wght@6..12,400;600" does not.
 */
export function checkAxes(family, axes) {
  const at = axes.indexOf("@");
  if (at < 1) throw new Error(`${family}: axes "${axes}" needs the form name,name@tuple;tuple`);
  const names = axes.slice(0, at).split(",");
  const tuples = axes.slice(at + 1).split(";");
  for (const t of tuples) {
    const values = t.split(",");
    if (values.length !== names.length || values.some((v) => !/^\d+(\.\.\d+)?$/.test(v))) {
      throw new Error(`${family}: tuple "${t}" in "${axes}" must give ${names.length} value(s), one per axis (${names.join(", ")}), as numbers or ranges like 200..1000`);
    }
  }
}

/** The list as a short hash, stamped into fonts/web.css so a stale file is caught. */
export function fingerprint(webFonts) {
  const { subsets, families } = webFonts;
  return crypto.createHash("sha256").update(JSON.stringify({ subsets, families })).digest("hex").slice(0, 12);
}

/** The fingerprint fonts/web.css says it was built from, or null. */
export function builtFrom(css) {
  const m = /web-fonts fingerprint ([0-9a-f]{12})/.exec(css ?? "");
  return m ? m[1] : null;
}
