#!/usr/bin/env node
/**
 * Writes assets/studyrare-logo-160.png, the logo at the size a web page draws it.
 *
 * Why: the website's header drew assets/studyrare-logo.png (2300 x 2300 px,
 * 225 KB) at 40 px. A browser decodes the whole image on every page load, so the
 * mark showed blank for a moment on each refresh (Dan, 2026-12-08). 160 px is four
 * times the largest size the site draws (BrandMark: 32 and 40 px), enough for
 * any screen.
 *
 *   npm run derive-logo      # after any change to assets/studyrare-logo.png
 *
 * Needs ImageMagick (`magick`) and `pngquant` on the PATH. The resize reads the
 * full-depth source; never resize a pngquant output, which re-encodes it larger.
 */
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SIZE = 160;
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "assets", "studyrare-logo.png");
const out = join(root, "assets", `studyrare-logo-${SIZE}.png`);

execFileSync("magick", [source, "-filter", "Lanczos", "-resize", `${SIZE}x${SIZE}`, "-strip", out]);
execFileSync("pngquant", ["--quality=80-95", "--speed", "1", "--force", "--strip", "--ext", ".png", out]);
console.log(`wrote ${out}`);
