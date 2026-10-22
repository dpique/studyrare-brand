# Fonts

Static TrueType instances of the two brand families, for documents rendered
without a browser, such as a PDF. Web pages load the same families from Google
Fonts and do not use these files.

| File | Family | Weight |
|---|---|---|
| `SchibstedGrotesk-700.ttf` | Schibsted Grotesk (headings) | 700 |
| `NunitoSans-400.ttf` | Nunito Sans (body) | 400 |
| `NunitoSans-600.ttf` | Nunito Sans (body) | 600 |
| `NunitoSans-700.ttf` | Nunito Sans (body) | 700 |

Source: the Google Fonts CSS2 API, which serves TrueType files to a client that
does not accept WOFF2 (fetched 2026-10-22). Both families are licensed under the
SIL Open Font License 1.1; the license texts sit beside the files.

To add a weight, fetch it the same way and add a row here:

```
curl -s -A "Mozilla/4.0" "https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700&family=Schibsted+Grotesk:wght@700"
```
