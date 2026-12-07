# Font credits

## Selawik (the site's one family)

- Files: `selawik/Selawik-Light.woff2`, `Selawik-Semilight.woff2`, `Selawik-Regular.woff2`, `Selawik-Semibold.woff2`, `Selawik-Bold.woff2`.
- Source: Microsoft's official repository, https://github.com/microsoft/Selawik, release 1.01 (`Selawik_Release.zip`, downloaded 7 Dec 2026, SHA-256 `3f62c51e05e3b5a1e6241cf92a371f0be2ea1183aa87b30718bbd40832a8d423`). The release's TTFs (`selawkl`, `selawksl`, `selawk`, `selawksb`, `selawkb`) were converted to WOFF2 with fontTools (brotli), unchanged otherwise.
- Licence: SIL Open Font License 1.1, copied beside the files as `selawik/LICENSE.txt`. "Selawik" is a Reserved Font Name; the files are not modified beyond the format conversion and keep their name.
- Why: RSSB's Ishema portal (ishema.rssb.rw) sets everything in Segoe UI, which is not licensed for websites. Selawik is Microsoft's open-source, metric-compatible stand-in for Segoe UI.
- Loaded by `lib/fonts.ts` (`next/font/local`): Regular 400, Semibold 600 (also served for 500), Bold 700. Light and Semilight are kept for completeness and are not loaded.
- Notes: Selawik has no `tnum` feature, but its Regular, Semibold and Bold digits share one width, so figures line up in columns without it (Light and Semilight digits are proportional).

## JetBrains Mono

Loaded from Google Fonts through `next/font/google` (self-hosted at build), SIL OFL 1.1. Source stamps and dial codes only.
