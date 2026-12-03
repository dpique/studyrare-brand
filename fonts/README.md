# Fonts

Two sets, one per kind of reader.

## Web pages: `web.css` and `web/`

`web.css` declares every font a browser loads, under the families' real names,
and points at the WOFF2 files in `web/`. A site loads that one file and serves
the fonts from its own origin: the website imports
`studyrare-brand/fonts/web.css`, and `style-guide.html` carries the same files
inlined so it opens from a double-click with no network.

| Family | Files | Weights |
|---|---|---|
| Schibsted Grotesk (headings) | `schibsted-grotesk-var-*.woff2` | 400 to 900, one variable file |
| Nunito Sans (body) | `nunito-sans-var-*.woff2`, `nunito-sans-var-italic-*.woff2` | 200 to 1000 with optical size 6 to 12, upright and italic, one variable file each (the italic carries gene symbols) |
| IBM Plex Mono (data, sequences) | `ibm-plex-mono-{400,500}-*.woff2` | 400, 500 |

Each family comes in a `latin` and a `latin-ext` file; the browser fetches the
second only for a page that uses a character from it.

The list lives in `tokens.json` (`typography.webFonts`). To change it, edit the
list, then:

```
npm run fetch-fonts   # downloads the files from Google Fonts, writes web.css
npm run generate      # refuses to run while web.css was built from another list
```

`fetch-fonts` is the only step that reaches the network, and it checks every
axis spec first: a tuple must name a value for every axis
(`opsz,wght@6..12,400;6..12,700`, never `opsz,wght@6..12,400;700`). The second
form is what the website asked Google for from 2026-06-16 to 2026-12-03;
Google answered HTTP 400 and every visitor without the fonts installed read the
site in system fonts.

## Documents drawn without a browser: the `.ttf` files

Static TrueType instances for a PDF (the website's receipt).

| File | Family | Weight |
|---|---|---|
| `SchibstedGrotesk-700.ttf` | Schibsted Grotesk (headings) | 700 |
| `NunitoSans-400.ttf` | Nunito Sans (body) | 400 |
| `NunitoSans-600.ttf` | Nunito Sans (body) | 600 |
| `NunitoSans-700.ttf` | Nunito Sans (body) | 700 |

Source: the Google Fonts CSS2 API, which serves TrueType files to a client that
does not accept WOFF2 (fetched 2026-10-22). To add a weight, fetch it the same
way and add a row here:

```
curl -s -A "Mozilla/4.0" "https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700&family=Schibsted+Grotesk:wght@700"
```

## Licenses

All three families are licensed under the SIL Open Font License 1.1; the
license texts sit beside the files (`OFL-*.txt`).
